
from django.db import models
from bookings.models import Booking


class MpesaPayment(models.Model):
    STATUS_CHOICES = [
        ('PENDING', 'Pending'),
        ('SUCCESS', 'Success'),
        ('FAILED', 'Failed'),
    ]

    booking = models.ForeignKey(
        Booking,
        on_delete=models.PROTECT,
        related_name='mpesa_payments',
        null=True,
        blank=True
    )

    phone_number = models.CharField(max_length=15)
    amount = models.PositiveIntegerField()

    account_reference = models.CharField(
        max_length=50,
        default='CHULA'
    )

    checkout_request_id = models.CharField(
        max_length=100,
        unique=True,
        null=True,
        blank=True
    )

    merchant_request_id = models.CharField(
        max_length=100,
        blank=True
    )

    mpesa_receipt_number = models.CharField(
        max_length=50,
        blank=True
    )

    status = models.CharField(
        max_length=10,
        choices=STATUS_CHOICES,
        default='PENDING'
    )

    result_code = models.CharField(max_length=10, blank=True)
    result_description = models.TextField(blank=True)

    created_at = models.DateTimeField(auto_now_add=True)

    def __str__(self):
        return f"{self.phone_number} - KSh {self.amount} - {self.status}"
