
from django.contrib import admin
from .models import Payment


@admin.register(Payment)
class PaymentAdmin(admin.ModelAdmin):

    list_display = (
        'id',
        'booking',
        'phone_number',
        'amount',
        'status',
        'mpesa_receipt_number',
        'created_at',
    )

    list_filter = ('status', 'created_at')

    search_fields = (
        'phone_number',
        'mpesa_receipt_number',
        'booking__user__username',
    )

    readonly_fields = (
        'merchant_request_id',
        'checkout_request_id',
        'mpesa_receipt_number',
        'result_code',
        'result_description',
        'created_at',
        'updated_at',
    )
