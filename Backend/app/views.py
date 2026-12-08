
from django.contrib.auth.models import User
from django.contrib.auth import authenticate
from django.db import transaction

from rest_framework import generics, status
from rest_framework.permissions import AllowAny
from rest_framework.views import APIView
from rest_framework.response import Response
from rest_framework.authtoken.models import Token

from .models import Category, Product, CustomerProfile
from .serializers import CategorySerializer, ProductSerializer


# CATEGORY API
class CategoryListAPI(generics.ListAPIView):
    queryset = Category.objects.filter(is_active=True)
    serializer_class = CategorySerializer
    permission_classes = [AllowAny]
    authentication_classes = []


# PRODUCT API
class ProductListAPI(generics.ListAPIView):
    queryset = Product.objects.filter(
        is_active=True,
        category__is_active=True
    ).select_related("category")

    serializer_class = ProductSerializer
    permission_classes = [AllowAny]
    authentication_classes = []


# REGISTER API
class RegisterAPI(APIView):
    permission_classes = [AllowAny]
    authentication_classes = []

    @transaction.atomic
    def post(self, request):
        name = request.data.get("name", "").strip()
        email = request.data.get("email", "").strip().lower()
        phone = request.data.get("phone", "").strip()
        password = request.data.get("password", "")

        if not name or not email or not password:
            return Response(
                {"error": "Name, email and password are required."},
                status=status.HTTP_400_BAD_REQUEST
            )

        if len(password) < 6:
            return Response(
                {"error": "Password must contain at least 6 characters."},
                status=status.HTTP_400_BAD_REQUEST
            )

        if User.objects.filter(email__iexact=email).exists():
            return Response(
                {"error": "This email is already registered."},
                status=status.HTTP_400_BAD_REQUEST
            )

        first_name = name.split(" ", 1)[0]
        last_name = name.split(" ", 1)[1] if " " in name else ""

        user = User.objects.create_user(
            username=email,
            email=email,
            password=password,
            first_name=first_name,
            last_name=last_name
        )

        CustomerProfile.objects.create(
            user=user,
            phone=phone
        )

        token, created = Token.objects.get_or_create(user=user)

        return Response(
            {
                "message": "Account created successfully.",
                "token": token.key,
                "user": {
                    "id": user.id,
                    "name": name,
                    "email": user.email,
                    "phone": phone
                }
            },
            status=status.HTTP_201_CREATED
        )


# LOGIN API
class LoginAPI(APIView):
    permission_classes = [AllowAny]
    authentication_classes = []

    def post(self, request):
        email = request.data.get("email", "").strip().lower()
        password = request.data.get("password", "")

        if not email or not password:
            return Response(
                {"error": "Email and password are required."},
                status=status.HTTP_400_BAD_REQUEST
            )

        user = authenticate(
            request,
            username=email,
            password=password
        )

        if user is None:
            return Response(
                {"error": "Incorrect email or password."},
                status=status.HTTP_400_BAD_REQUEST
            )

        token, created = Token.objects.get_or_create(user=user)

        try:
            phone = user.customer_profile.phone
        except CustomerProfile.DoesNotExist:
            phone = ""

        return Response(
            {
                "message": "Login successful.",
                "token": token.key,
                "user": {
                    "id": user.id,
                    "name": user.get_full_name() or user.username,
                    "email": user.email,
                    "phone": phone
                }
            },
            status=status.HTTP_200_OK
        )
