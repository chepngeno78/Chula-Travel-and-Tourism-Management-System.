
import base64
from datetime import datetime
from zoneinfo import ZoneInfo

import requests
from django.conf import settings


def get_mpesa_base_url():
    if settings.MPESA_ENVIRONMENT == 'sandbox':
        return 'https://sandbox.safaricom.co.ke'

    return 'https://api.safaricom.co.ke'


def get_access_token():
    """Get an OAuth access token from Safaricom."""

    if not settings.MPESA_CONSUMER_KEY or not settings.MPESA_CONSUMER_SECRET:
        raise ValueError('M-Pesa API credentials are missing.')

    url = (
        f'{get_mpesa_base_url()}'
        '/oauth/v1/generate?grant_type=client_credentials'
    )

    response = requests.get(
        url,
        auth=(
            settings.MPESA_CONSUMER_KEY,
            settings.MPESA_CONSUMER_SECRET
        ),
        timeout=30
    )

    response.raise_for_status()

    return response.json()['access_token']


def normalize_phone_number(phone):
    """Convert Kenyan phone numbers to 254XXXXXXXXX format."""

    phone = ''.join(char for char in str(phone) if char.isdigit())

    if phone.startswith('0') and len(phone) == 10:
        phone = '254' + phone[1:]

    elif len(phone) == 9 and phone.startswith(('7', '1')):
        phone = '254' + phone

    if len(phone) != 12 or not phone.startswith('254'):
        raise ValueError(
            'Enter a valid Kenyan M-Pesa phone number.'
        )

    return phone


def initiate_stk_push(phone, amount, booking_id):
    """Send an M-Pesa STK Push request."""

    if not settings.MPESA_SHORTCODE or not settings.MPESA_PASSKEY:
        raise ValueError('M-Pesa shortcode or passkey is missing.')

    if not settings.MPESA_CALLBACK_URL.startswith('https://'):
        raise ValueError(
            'A public HTTPS M-Pesa callback URL is required.'
        )

    phone = normalize_phone_number(phone)
    amount = int(amount)

    if amount < 1:
        raise ValueError('Payment amount must be at least KSh 1.')

    shortcode = str(settings.MPESA_SHORTCODE)

    timestamp = datetime.now(
        ZoneInfo('Africa/Nairobi')
    ).strftime('%Y%m%d%H%M%S')

    password_string = f'{shortcode}{settings.MPESA_PASSKEY}{timestamp}'

    password = base64.b64encode(
        password_string.encode('utf-8')
    ).decode('utf-8')

    access_token = get_access_token()

    url = (
        f'{get_mpesa_base_url()}'
        '/mpesa/stkpush/v1/processrequest'
    )

    headers = {
        'Authorization': f'Bearer {access_token}',
        'Content-Type': 'application/json'
    }

    payload = {
        'BusinessShortCode': shortcode,
        'Password': password,
        'Timestamp': timestamp,
        'TransactionType': 'CustomerPayBillOnline',
        'Amount': amount,
        'PartyA': phone,
        'PartyB': shortcode,
        'PhoneNumber': phone,
        'CallBackURL': settings.MPESA_CALLBACK_URL,
        'AccountReference': f'CHULA{booking_id}',
        'TransactionDesc': 'Safari Payment'
    }

    response = requests.post(
        url,
        json=payload,
        headers=headers,
        timeout=30
    )

    response.raise_for_status()

    return response.json()
