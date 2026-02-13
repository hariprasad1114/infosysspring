from django.db import models
from django.utils import timezone


class Port(models.Model):
    """Model for storing port/harbor information"""
    
    name = models.CharField(max_length=200)
    code = models.CharField(max_length=10, unique=True, help_text='UN/LOCODE (e.g., SGSIN, USNYC)')
    country = models.CharField(max_length=100)
    latitude = models.DecimalField(max_digits=9, decimal_places=6, null=True, blank=True)
    longitude = models.DecimalField(max_digits=9, decimal_places=6, null=True, blank=True)
    capacity = models.IntegerField(help_text='Maximum handling capacity', null=True, blank=True)
    created_at = models.DateTimeField(default=timezone.now)
    updated_at = models.DateTimeField(auto_now=True)
    
    class Meta:
        db_table = 'ports'
        verbose_name = 'Port'
        verbose_name_plural = 'Ports'
        ordering = ['name']
    
    def __str__(self):
        return f"{self.name} ({self.code})"
    
    @property
    def coordinates(self):
        if self.latitude and self.longitude:
            return f"{self.latitude}, {self.longitude}"
        return "N/A"
