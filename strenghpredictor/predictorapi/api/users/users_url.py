from django.urls import path
from .login import login

urlpatterns = [
    path('login/', login, name='login'),
]
