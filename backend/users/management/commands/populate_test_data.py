from django.core.management.base import BaseCommand
from django.contrib.auth import get_user_model
from vessels.models import Vessel
from ports.models import Port
from datetime import timedelta
from django.utils import timezone

User = get_user_model()


class Command(BaseCommand):
    help = 'Populates the database with test data'

    def handle(self, *args, **kwargs):
        self.stdout.write('Creating test data...')
        
        # Create Users
        self.stdout.write('Creating users...')
        
        # Admin
        if not User.objects.filter(email='admin@maritime.com').exists():
            User.objects.create_superuser(
                email='admin@maritime.com',
                password='password123',
                first_name='Admin',
                last_name='User',
                role='Admin'
            )
            self.stdout.write(self.style.SUCCESS('- Created Admin User (admin@maritime.com)'))
        
        # Operator
        if not User.objects.filter(email='operator@maritime.com').exists():
            User.objects.create_user(
                email='operator@maritime.com',
                password='password123',
                first_name='John',
                last_name='Operator',
                role='Operator'
            )
            self.stdout.write(self.style.SUCCESS('- Created Operator User (operator@maritime.com)'))
            
        # Analyst
        if not User.objects.filter(email='analyst@maritime.com').exists():
            User.objects.create_user(
                email='analyst@maritime.com',
                password='password123',
                first_name='Sarah',
                last_name='Analyst',
                role='Analyst'
            )
            self.stdout.write(self.style.SUCCESS('- Created Analyst User (analyst@maritime.com)'))
            
        # Create Vessels
        self.stdout.write('Creating vessels...')
        vessels_data = [
            {
                'name': 'MV Ocean Trader',
                'imo_number': '9876543',
                'vessel_type': 'Container',
                'flag': 'Panama',
                'capacity': 150000,
                'status': 'Active'
            },
            {
                'name': 'SS Pacific Star',
                'imo_number': '9876544',
                'vessel_type': 'Tanker',
                'flag': 'Liberia',
                'capacity': 200000,
                'status': 'Active'
            },
            {
                'name': 'MV Cargo Express',
                'imo_number': '9876545',
                'vessel_type': 'Bulk',
                'flag': 'Marshall Islands',
                'capacity': 85000,
                'status': 'Maintenance'
            }
        ]
        
        for data in vessels_data:
            vessel, created = Vessel.objects.get_or_create(
                imo_number=data['imo_number'],
                defaults=data
            )
            if created:
                self.stdout.write(self.style.SUCCESS(f'- Created Vessel: {vessel.name}'))
                
        # Create Ports
        self.stdout.write('Creating ports...')
        ports_data = [
            {
                'name': 'Singapore Port',
                'code': 'SGSIN',
                'country': 'Singapore',
                'latitude': 1.290270,
                'longitude': 103.851959,
                'capacity': 5000000
            },
            {
                'name': 'Rotterdam Port',
                'code': 'NLRTM',
                'country': 'Netherlands',
                'latitude': 51.924420,
                'longitude': 4.477733,
                'capacity': 4000000
            },
            {
                'name': 'Los Angeles Port',
                'code': 'USLAX',
                'country': 'USA',
                'latitude': 33.7288,
                'longitude': -118.2620,
                'capacity': 3500000
            }
        ]
        
        for data in ports_data:
            port, created = Port.objects.get_or_create(
                code=data['code'],
                defaults=data
            )
            if created:
                self.stdout.write(self.style.SUCCESS(f'- Created Port: {port.name}'))
                
        self.stdout.write(self.style.SUCCESS('Successfully populated database with test data!'))
