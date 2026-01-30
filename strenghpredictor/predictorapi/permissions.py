from rest_framework import permissions
from .models import users_model

class IsAdmin(permissions.BasePermission):
    """
    Custom permission to only allow Admins to access the view.
    """
    def has_permission(self, request, view):
        return bool(request.user and request.user.is_authenticated and request.user.userType == users_model.UserTypes.ADMIN)
