from django.contrib import admin
from .models import Port


@admin.register(Port)
class PortAdmin(admin.ModelAdmin):
    """Admin configuration for Port model"""
    
    list_display = ['name', 'code', 'country', 'coordinates', 'capacity', 'created_at']
    list_filter = ['country']
    search_fields = ['name', 'code', 'country']
    ordering = ['name']
    
    fieldsets = (
        ('Basic Information', {
            'fields': ('name', 'code', 'country')
        }),
        ('Location', {
            'fields': ('latitude', 'longitude')
        }),
        ('Specifications', {
            'fields': ('capacity',)
        }),
        ('Timestamps', {
            'fields': ('created_at', 'updated_at'),
            'classes': ('collapse',)
        }),
    )
    
    readonly_fields = ['created_at', 'updated_at']
