from rest_framework import serializers
from .models import Port


class PortSerializer(serializers.ModelSerializer):
    """Serializer for Port model"""
    
    coordinates = serializers.ReadOnlyField()
    
    class Meta:
        model = Port
        fields = '__all__'
        read_only_fields = ['id', 'created_at', 'updated_at', 'coordinates']
