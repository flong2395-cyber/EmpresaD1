"""Production settings."""

import os

from django.core.exceptions import ImproperlyConfigured

from .base import *  # noqa: F403

DEBUG = False

SECRET_KEY = os.environ.get("DJANGO_SECRET_KEY", "")

if (
    len(SECRET_KEY) < 50
    or SECRET_KEY.startswith("django-insecure-")
):
    raise ImproperlyConfigured(
        "A valid production secret key is required."
    )

ALLOWED_HOSTS = [
    host.strip()
    for host in os.environ.get(
        "DJANGO_ALLOWED_HOSTS", ""
    ).split(",")
    if host.strip()
]

if not ALLOWED_HOSTS or "*" in ALLOWED_HOSTS:
    raise ImproperlyConfigured(
        "Explicit production hosts are required."
    )

SESSION_COOKIE_SECURE = True
CSRF_COOKIE_SECURE = True

SECURE_SSL_REDIRECT = True

# Production remains disabled until F4-C07.
raise ImproperlyConfigured(
    "Production persistence is not configured."
)
