
import base64
from datetime import datetime
import requests

from django.conf import settings


def get_access_token():
    """Generate an OAuth access token from Safaricom."""

    if not settings.DARAJA_CONSUMER_KEY or not settings.DARAJA_CONSUMER_SECRET:
        raise ValueError("Daraja Consumer Key or Secret is missing.")

    base_url = (
        "https://sandbox.safaricom.co.ke"
        if settings.DARAJA_ENVIRONMENT == "sandbox"
        else "https://api.safaricom.co.ke"
    )

    url = f"{base_url}/oauth/v1/generate?grant_type=client_credentials"

    response = requests.get(
        url,
        auth=(
            settings.DARAJA_CONSUMER_KEY,
            settings.DARAJA_CONSUMER_SECRET
        ),
        timeout=30
    )

    response.raise_for_status()

    return response.json()["access_token"]


def generate_password():
    """Generate the password required by the STK Push API."""

    timestamp = datetime.now().strftime("%Y%m%d%H%M%S")

    shortcode = settings.DARAJA_SHORTCODE
    passkey = settings.DARAJA_PASSKEY

    if not shortcode or not passkey:
        raise ValueError("Daraja Shortcode or Passkey is missing.")

    password_string = f"{shortcode}{passkey}{timestamp}"

    password = base64.b64encode(
        password_string.encode("utf-8")
    ).decode("utf-8")

    return password, timestamp


def stk_push(phone_number, amount, account_reference="CHULA"):
    """Send an M-Pesa STK Push request."""

    if not isinstance(amount, int) or amount < 1:
        raise ValueError("Amount must be a positive whole number.")

    phone_number = str(phone_number).strip().replace("+", "")

    if phone_number.startswith("0"):
        phone_number = "254" + phone_number[1:]
    elif phone_number.startswith("7") or phone_number.startswith("1"):
        phone_number = "254" + phone_number

    if len(phone_number) != 12 or not phone_number.isdigit():
        raise ValueError("Enter a valid Kenyan phone number.")

    callback_url = getattr(settings, "MPESA_CALLBACK_URL", None)

    if not callback_url or not callback_url.startswith("https://"):
        raise ValueError("A public HTTPS M-Pesa callback URL is required.")

    access_token = get_access_token()

    password, timestamp = generate_password()

    base_url = (
        "https://sandbox.safaricom.co.ke"
        if settings.DARAJA_ENVIRONMENT == "sandbox"
        else "https://api.safaricom.co.ke"
    )

    url = f"{base_url}/mpesa/stkpush/v1/processrequest"

    headers = {
        "Authorization": f"Bearer {access_token}",
        "Content-Type": "application/json"
    }

    payload = {
        "BusinessShortCode": settings.DARAJA_SHORTCODE,
        "Password": password,
        "Timestamp": timestamp,
        "TransactionType": "CustomerPayBillOnline",
        "Amount": amount,
        "PartyA": phone_number,
        "PartyB": settings.DARAJA_SHORTCODE,
        "PhoneNumber": phone_number,
        "CallBackURL": callback_url,
        "AccountReference": account_reference[:12],
        "TransactionDesc": "CHULA SAFARIS"
    }

    response = requests.post(
        url,
        json=payload,
        headers=headers,
        timeout=30
    )

    response.raise_for_status()

    return response.json()
