from rest_framework import viewsets, permissions
from .models import Vessel
from .serializers import VesselSerializer


class VesselViewSet(viewsets.ModelViewSet):
    """API endpoint for managing vessels"""
    
    queryset = Vessel.objects.all()
    serializer_class = VesselSerializer
    permission_classes = [permissions.IsAuthenticated]
    
    def get_queryset(self):
        queryset = Vessel.objects.all()
        
        # Filter by status if provided
        status = self.request.query_params.get('status', None)
        if status:
            queryset = queryset.filter(status=status)
        
        # Filter by vessel type if provided
        vessel_type = self.request.query_params.get('type', None)
        if vessel_type:
            queryset = queryset.filter(vessel_type=vessel_type)
        
        return queryset
