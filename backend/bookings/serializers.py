
from rest_framework import serializers
from .models import Booking


class BookingSerializer(serializers.ModelSerializer):

    destination_name = serializers.CharField(
        source='destination.name',
        read_only=True
    )

    username = serializers.CharField(
        source='user.username',
        read_only=True
    )

    class Meta:
        model = Booking
        fields = '__all__'
        read_only_fields = [
            'user',
            'status',
            'created_at',
            'username'
        ]
