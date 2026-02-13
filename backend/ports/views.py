from rest_framework import viewsets, permissions
from .models import Port
from .serializers import PortSerializer


class PortViewSet(viewsets.ModelViewSet):
    """API endpoint for managing ports"""
    
    queryset = Port.objects.all()
    serializer_class = PortSerializer
    permission_classes = [permissions.IsAuthenticated]
    
    def get_queryset(self):
        queryset = Port.objects.all()
        
        # Filter by country if provided
        country = self.request.query_params.get('country', None)
        if country:
            queryset = queryset.filter(country__icontains=country)
        
        return queryset
