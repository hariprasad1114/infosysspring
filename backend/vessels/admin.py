from django.contrib import admin
from .models import Vessel


@admin.register(Vessel)
class VesselAdmin(admin.ModelAdmin):
    """Admin configuration for Vessel model"""
    
    list_display = ['name', 'imo_number', 'vessel_type', 'flag', 'capacity', 'status', 'created_at']
    list_filter = ['vessel_type', 'status', 'flag']
    search_fields = ['name', 'imo_number', 'flag']
    ordering = ['-created_at']
    
    fieldsets = (
        ('Basic Information', {
            'fields': ('name', 'imo_number', 'vessel_type', 'flag')
        }),
        ('Specifications', {
            'fields': ('capacity', 'status')
        }),
        ('Timestamps', {
            'fields': ('created_at', 'updated_at'),
            'classes': ('collapse',)
        }),
    )
    
    readonly_fields = ['created_at', 'updated_at']
