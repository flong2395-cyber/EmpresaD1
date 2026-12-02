"""Technical endpoints for EmpresaD1."""

from rest_framework.decorators import (
    api_view,
    authentication_classes,
    permission_classes,
)
from rest_framework.permissions import AllowAny
from rest_framework.response import Response


@api_view(["GET"])
@authentication_classes([])
@permission_classes([AllowAny])
def health_check(request):
    """Report application liveness."""
    return Response(
        {
            "status": "ok",
            "service": "empresad1",
            "version": "0.1.0.dev0",
        }
    )
