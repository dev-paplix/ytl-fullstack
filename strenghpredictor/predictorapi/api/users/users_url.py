from django.urls import path
from .login import login
from .create_user import create_user
from .modify_user import modify_user
from .delete_user import delete_user

urlpatterns = [
    path('login/', login, name='login'),
    path('create/', create_user, name='create_user'),
    path('update/<int:pk>/', modify_user, name='modify_user'),
    path('delete/<int:pk>/', delete_user, name='delete_user'),
]
