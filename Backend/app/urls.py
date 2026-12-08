
from django.urls import path
from .views import (
    CategoryListAPI,
    ProductListAPI,
    RegisterAPI,
    LoginAPI,
)

urlpatterns = [
    path("categories/", CategoryListAPI.as_view()),
    path("products/", ProductListAPI.as_view()),
    path("auth/register/", RegisterAPI.as_view()),
    path("auth/login/", LoginAPI.as_view()),
]
