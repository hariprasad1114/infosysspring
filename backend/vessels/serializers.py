from rest_framework import serializers
from .models import Vessel


class VesselSerializer(serializers.ModelSerializer):
    """Serializer for Vessel model"""
    
    class Meta:
        model = Vessel
        fields = '__all__'
        read_only_fields = ['id', 'created_at', 'updated_at']
