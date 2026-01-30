from django.urls import path
from .data_prediction import predict_strength

urlpatterns = [
    path('predict/', predict_strength, name='predict_strength'),
]
