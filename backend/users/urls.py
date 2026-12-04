
from django.urls import path
from rest_framework.routers import DefaultRouter

from .views import (
    UserProfileViewSet,
    UserRegistrationView,
    UserLoginView
)

router = DefaultRouter()

router.register(
    r'profiles',
    UserProfileViewSet,
    basename='profile'
)

urlpatterns = [
    path('login/', UserLoginView.as_view(), name='api_login'),
    path('register/', UserRegistrationView.as_view(), name='api_register'),
]

urlpatterns += router.urls
