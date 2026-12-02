"""Foundation tests for EmpresaD1."""

from django.test import SimpleTestCase
from django.urls import reverse


class HealthCheckTests(SimpleTestCase):

    def test_health_returns_http_200(self):
        response = self.client.get(reverse("health-check"))

        self.assertEqual(response.status_code, 200)

    def test_health_returns_expected_json(self):
        response = self.client.get(reverse("health-check"))

        self.assertEqual(
            response.json(),
            {
                "status": "ok",
                "service": "empresad1",
                "version": "0.1.0.dev0",
            },
        )

    def test_health_allows_anonymous_access(self):
        response = self.client.get(reverse("health-check"))

        self.assertEqual(response.status_code, 200)

    def test_health_rejects_post(self):
        response = self.client.post(reverse("health-check"))

        self.assertEqual(response.status_code, 405)

    def test_unknown_endpoint_returns_404(self):
        response = self.client.get("/api/v1/nonexistent/")

        self.assertEqual(response.status_code, 404)
