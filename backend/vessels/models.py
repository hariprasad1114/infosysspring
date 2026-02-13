from django.db import models
from django.utils import timezone


class Vessel(models.Model):
    """Model for storing vessel/ship information"""
    
    VESSEL_TYPE_CHOICES = [
        ('Container', 'Container Ship'),
        ('Tanker', 'Oil Tanker'),
        ('Bulk', 'Bulk Carrier'),
        ('Passenger', 'Passenger Ship'),
        ('Cargo', 'General Cargo'),
        ('Other', 'Other'),
    ]
    
    STATUS_CHOICES = [
        ('Active', 'Active'),
        ('Inactive', 'Inactive'),
        ('Maintenance', 'Under Maintenance'),
    ]
    
    name = models.CharField(max_length=200)
    imo_number = models.CharField(max_length=7, unique=True, help_text='7-digit IMO number')
    vessel_type = models.CharField(max_length=50, choices=VESSEL_TYPE_CHOICES)
    flag = models.CharField(max_length=100, help_text='Country of registration')
    capacity = models.IntegerField(help_text='Capacity in tons or TEU')
    status = models.CharField(max_length=20, choices=STATUS_CHOICES, default='Active')
    created_at = models.DateTimeField(default=timezone.now)
    updated_at = models.DateTimeField(auto_now=True)
    
    class Meta:
        db_table = 'vessels'
        verbose_name = 'Vessel'
        verbose_name_plural = 'Vessels'
        ordering = ['-created_at']
    
    def __str__(self):
        return f"{self.name} (IMO: {self.imo_number})"
