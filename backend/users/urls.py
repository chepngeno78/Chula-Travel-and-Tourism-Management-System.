from django.urls import path
from rest_framework.routers import DefaultRouter
from rest_framework.authtoken.views import obtain_auth_token
from .views import UserProfileViewSet, UserRegistrationView
router = DefaultRouter()

router.register(
    r'profiles',
    UserProfileViewSet,
    basename='profile'
)

urlpatterns = [
    path('login/', obtain_auth_token, name='api_login'),
    path('register/', UserRegistrationView.as_view(), name='api_register'),
]

urlpatterns += router.urls