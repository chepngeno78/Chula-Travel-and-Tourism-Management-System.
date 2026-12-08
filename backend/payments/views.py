
from decimal import Decimal, ROUND_HALF_UP

from django.db import transaction
from django.views.decorators.csrf import csrf_exempt
from django.utils.decorators import method_decorator

from rest_framework.views import APIView
from rest_framework.permissions import IsAuthenticated, AllowAny
from rest_framework.response import Response
from rest_framework import status

from bookings.models import Booking
from .models import MpesaPayment
from .services import initiate_stk_push, normalize_phone_number


class STKPushView(APIView):
    permission_classes = [IsAuthenticated]

    def post(self, request):

        booking_id = request.data.get('booking_id')
        phone = request.data.get('phone_number')

        if not booking_id or not phone:
            return Response(
                {'error': 'Booking ID and phone number are required.'},
                status=status.HTTP_400_BAD_REQUEST
            )

        try:
            booking = Booking.objects.select_related(
                'destination'
            ).get(
                id=booking_id,
                user=request.user
            )

        except Booking.DoesNotExist:
            return Response(
                {'error': 'Booking not found.'},
                status=status.HTTP_404_NOT_FOUND
            )

        if booking.status != 'Pending':
            return Response(
                {'error': 'Only pending bookings can be paid for.'},
                status=status.HTTP_400_BAD_REQUEST
            )

        if MpesaPayment.objects.filter(
            booking=booking,
            status='SUCCESS'
        ).exists():

            return Response(
                {'error': 'This booking has already been paid for.'},
                status=status.HTTP_400_BAD_REQUEST
            )

        try:
            phone = normalize_phone_number(phone)

            total = (
                booking.destination.price *
                booking.number_of_people
            )

            amount = int(
                total.quantize(
                    Decimal('1'),
                    rounding=ROUND_HALF_UP
                )
            )

            if amount < 1:
                raise ValueError(
                    'Payment amount must be at least KSh 1.'
                )

        except (ValueError, TypeError) as error:
            return Response(
                {'error': str(error)},
                status=status.HTTP_400_BAD_REQUEST
            )

        payment = MpesaPayment.objects.create(
            booking=booking,
            phone_number=phone,
            amount=amount,
            status='PENDING',
            account_reference=f'CHULA-{booking.id}'
        )

        try:
            mpesa_response = initiate_stk_push(
                phone=phone,
                amount=amount,
                booking_id=booking.id
            )

            if mpesa_response.get('ResponseCode') != '0':

                payment.status = 'FAILED'
                payment.result_description = mpesa_response.get(
                    'ResponseDescription',
                    'Safaricom did not accept the payment request.'
                )
                payment.save()

                return Response(
                    {'error': payment.result_description},
                    status=status.HTTP_502_BAD_GATEWAY
                )

            payment.merchant_request_id = mpesa_response.get(
                'MerchantRequestID'
            )

            payment.checkout_request_id = mpesa_response.get(
                'CheckoutRequestID'
            )

            payment.result_description = mpesa_response.get(
                'CustomerMessage',
                'M-Pesa payment prompt sent.'
            )

            payment.save()

            return Response({
                'message': (
                    'M-Pesa payment prompt sent. '
                    'Check your phone and enter your PIN.'
                ),
                'payment_id': payment.id,
                'amount': str(payment.amount),
                'status': payment.status
            }, status=status.HTTP_200_OK)

        except Exception as error:

            payment.status = 'FAILED'
            payment.result_description = (
                'Unable to initiate M-Pesa payment. Please try again.'
            )
            payment.save()

            print('M-Pesa STK Push error:', str(error))

            return Response(
                {'error': payment.result_description},
                status=status.HTTP_502_BAD_GATEWAY
            )


@method_decorator(csrf_exempt, name='dispatch')
class MpesaCallbackView(APIView):

    permission_classes = [AllowAny]
    authentication_classes = []

    def post(self, request):

        try:
            callback = request.data['Body']['stkCallback']

            checkout_id = callback.get('CheckoutRequestID')
            result_code = callback.get('ResultCode')
            result_description = callback.get('ResultDesc', '')

            with transaction.atomic():

                payment = MpesaPayment.objects.select_for_update().select_related(
                    'booking'
                ).get(
                    checkout_request_id=checkout_id
                )

                # Prevent duplicate callback processing.
                if payment.status in ['SUCCESS', 'FAILED']:
                    return Response({
                        'ResultCode': 0,
                        'ResultDesc': 'Accepted'
                    })

                payment.result_code = str(result_code)
                payment.result_description = result_description

                if result_code == 0:

                    items = callback.get(
                        'CallbackMetadata', {}
                    ).get('Item', [])

                    metadata = {
                        item['Name']: item.get('Value')
                        for item in items
                    }

                    receipt = metadata.get('MpesaReceiptNumber')
                    callback_amount = metadata.get('Amount')
                    callback_phone = metadata.get('PhoneNumber')

                    try:
                        valid_amount = (
                            Decimal(str(callback_amount)) == payment.amount
                        )

                        valid_phone = (
                            normalize_phone_number(callback_phone)
                            == payment.phone_number
                        )

                    except (ValueError, TypeError):
                        valid_amount = False
                        valid_phone = False

                    if not receipt or not valid_amount or not valid_phone:

                        payment.status = 'FAILED'

                        payment.result_description = (
                            'Payment details could not be verified. '
                            'Please contact CHULA SAFARIS.'
                        )

                    else:
                        payment.status = 'SUCCESS'
                        payment.mpesa_receipt_number = receipt

                        booking = payment.booking

                        if booking.status == 'Pending':
                            booking.status = 'Confirmed'
                            booking.save(update_fields=['status'])

                else:
                    payment.status = 'FAILED'

                payment.save()

        except MpesaPayment.DoesNotExist:
            print(
                'M-Pesa callback received for an unknown payment.'
            )

        except Exception as error:
            print('M-Pesa callback error:', str(error))

            return Response(
                {'ResultCode': 1, 'ResultDesc': 'Processing failed'},
                status=status.HTTP_500_INTERNAL_SERVER_ERROR
            )

        return Response({
            'ResultCode': 0,
            'ResultDesc': 'Accepted'
        })
