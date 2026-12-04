
from rest_framework import serializers
from django.contrib.auth.models import User
from django.db import transaction

from .models import UserProfile


class UserProfileSerializer(serializers.ModelSerializer):

    username = serializers.CharField(
        source='user.username',
        read_only=True
    )

    first_name = serializers.CharField(
        source='user.first_name',
        required=False,
        allow_blank=True
    )

    last_name = serializers.CharField(
        source='user.last_name',
        required=False,
        allow_blank=True
    )

    email = serializers.EmailField(
        source='user.email',
        required=False
    )

    class Meta:
        model = UserProfile
        fields = [
            'id',
            'username',
            'first_name',
            'last_name',
            'email',
            'phone',
            'address',
            'profile_image'
        ]
        read_only_fields = ['id', 'username']

    def validate_email(self, value):
        user = self.instance.user

        if User.objects.filter(
            email__iexact=value
        ).exclude(id=user.id).exists():
            raise serializers.ValidationError(
                'This email address is already in use.'
            )

        return value

    @transaction.atomic
    def update(self, instance, validated_data):

        user_data = validated_data.pop('user', {})

        for field, value in user_data.items():
            setattr(instance.user, field, value)

        if user_data:
            instance.user.save()

        return super().update(instance, validated_data)


class UserRegistrationSerializer(serializers.Serializer):

    full_name = serializers.CharField(max_length=150)
    username = serializers.CharField(max_length=150)
    email = serializers.EmailField()
    phone = serializers.CharField(max_length=20)
    password = serializers.CharField(write_only=True)
    confirm_password = serializers.CharField(write_only=True)

    def validate_username(self, value):
        if User.objects.filter(username__iexact=value).exists():
            raise serializers.ValidationError(
                "This username is already taken."
            )
        return value

    def validate_email(self, value):
        if User.objects.filter(email__iexact=value).exists():
            raise serializers.ValidationError(
                "This email is already registered."
            )
        return value

    def validate(self, data):
        if data['password'] != data['confirm_password']:
            raise serializers.ValidationError({
                'confirm_password': 'Passwords do not match.'
            })
        return data

    @transaction.atomic
    def create(self, validated_data):
        full_name = validated_data.pop('full_name')
        validated_data.pop('confirm_password')

        name_parts = full_name.strip().split(maxsplit=1)

        first_name = name_parts[0]
        last_name = name_parts[1] if len(name_parts) > 1 else ''

        user = User.objects.create_user(
            username=validated_data['username'],
            email=validated_data['email'],
            password=validated_data['password'],
            first_name=first_name,
            last_name=last_name
        )

        UserProfile.objects.create(
            user=user,
            phone=validated_data['phone']
        )

        return user
