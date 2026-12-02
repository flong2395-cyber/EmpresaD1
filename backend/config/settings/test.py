"""Automated test settings."""

from .base import *  # noqa: F403

DEBUG = False

SECRET_KEY = "django-insecure-test-only-empresad1"

ALLOWED_HOSTS = ["testserver"]

EMAIL_BACKEND = "django.core.mail.backends.locmem.EmailBackend"
