
from rest_framework import viewsets, status
from rest_framework.decorators import action
from rest_framework.permissions import IsAuthenticated
from rest_framework.response import Response

from .models import Booking
from .serializers import BookingSerializer


class BookingViewSet(viewsets.ModelViewSet):

    serializer_class = BookingSerializer
    permission_classes = [IsAuthenticated]

    def get_queryset(self):
        if self.request.user.is_staff:
            return Booking.objects.all()

        return Booking.objects.filter(user=self.request.user)

    def perform_create(self, serializer):
        serializer.save(user=self.request.user)

    @action(detail=True, methods=['post'])
    def cancel(self, request, pk=None):
        booking = self.get_object()

        if booking.status == 'Cancelled':
            return Response(
                {'message': 'This booking has already been cancelled.'},
                status=status.HTTP_400_BAD_REQUEST
            )

        if booking.status != 'Pending':
            return Response(
                {'message': 'Only pending bookings can be cancelled.'},
                status=status.HTTP_400_BAD_REQUEST
            )

        booking.status = 'Cancelled'
        booking.save(update_fields=['status'])

        return Response({
            'message': 'Booking cancelled successfully.',
            'status': booking.status
        })

    @action(detail=True, methods=['post'])
    def confirm(self, request, pk=None):

        if not request.user.is_staff:
            return Response(
                {'message': 'Only administrators can confirm bookings.'},
                status=status.HTTP_403_FORBIDDEN
            )

        booking = self.get_object()

        if booking.status != 'Pending':
            return Response(
                {'message': 'Only pending bookings can be confirmed.'},
                status=status.HTTP_400_BAD_REQUEST
            )

        booking.status = 'Confirmed'
        booking.save(update_fields=['status'])

        return Response({
            'message': 'Booking confirmed successfully.',
            'status': booking.status
        })
