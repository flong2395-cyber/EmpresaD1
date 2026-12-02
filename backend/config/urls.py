"""Root URL configuration for EmpresaD1."""

from django.urls import path

from config.views import health_check

urlpatterns = [
    path(
        "api/v1/health/",
        health_check,
        name="health-check",
    ),
]
