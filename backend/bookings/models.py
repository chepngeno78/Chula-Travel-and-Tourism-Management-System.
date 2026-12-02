
from django.db import models
from django.conf import settings
from destinations.models import Destination


class Booking(models.Model):

    STATUS_CHOICES = [
        ('Pending', 'Pending'),
        ('Confirmed', 'Confirmed'),
        ('Cancelled', 'Cancelled'),
    ]

    user = models.ForeignKey(
        settings.AUTH_USER_MODEL,
        on_delete=models.CASCADE,
        related_name='bookings'
    )

    destination = models.ForeignKey(
        Destination,
        on_delete=models.CASCADE,
        related_name='bookings'
    )

    travel_date = models.DateField()
    number_of_people = models.PositiveIntegerField(default=1)
    contact_phone = models.CharField(max_length=20)

    status = models.CharField(
        max_length=20,
        choices=STATUS_CHOICES,
        default='Pending'
    )

    created_at = models.DateTimeField(auto_now_add=True)

    def __str__(self):
        return f"{self.user.username} - {self.destination.name}"

