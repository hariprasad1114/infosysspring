from django.urls import path, include
from rest_framework.routers import DefaultRouter
from .views import PortViewSet

router = DefaultRouter()
router.register(r'', PortViewSet, basename='port')

app_name = 'ports'

urlpatterns = [
    path('', include(router.urls)),
]
