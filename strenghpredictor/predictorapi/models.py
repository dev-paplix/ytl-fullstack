from django.db import models
from django.contrib.auth.models import BaseUserManager, AbstractBaseUser, PermissionsMixin


class predictor_model(models.Model):

    id = models.AutoField(primary_key=True)
    target = models.FloatField()
    features = models.JSONField()
    created_at = models.DateTimeField(auto_now_add=True)
    updated_at = models.DateTimeField(auto_now=True)

    def __str__(self):
        return f"Prediction {self.id} - Predicted: {self.target:.2f} MPa (Created: {self.created_at.strftime('%Y-%m-%d %H:%M')})"


class CustomUserManager(BaseUserManager):
    def create_user(self, email, password=None, **extra_fields):
        if not email:
            raise ValueError('The Email field must be set')
        email = self.normalize_email(email)
        user = self.model(email=email, **extra_fields)
        user.set_password(password)
        user.save(using=self._db)
        return user

    def create_superuser(self, email, password=None, **extra_fields):
        extra_fields.setdefault('is_staff', True)
        extra_fields.setdefault('is_superuser', True)
        extra_fields.setdefault('userType', 'Admin')

        return self.create_user(email, password, **extra_fields)

class users_model(AbstractBaseUser, PermissionsMixin):
    class UserTypes(models.TextChoices):
        ADMIN = 'Admin', 'Admin'
        USER = 'User', 'User'
        DATA_ANALYST = 'Data_Analyst', 'Data_Analyst'

    id = models.AutoField(primary_key=True)
    name = models.CharField(max_length=100)
    userType = models.CharField(max_length=20, choices=UserTypes.choices, default=UserTypes.USER)
    email = models.EmailField(unique=True)
    is_active = models.BooleanField(default=True)
    is_staff = models.BooleanField(default=False)
    created_at = models.DateTimeField(auto_now_add=True)
    updated_at = models.DateTimeField(auto_now=True)

    objects = CustomUserManager()

    USERNAME_FIELD = 'email'
    REQUIRED_FIELDS = ['name']

    def __str__(self):
        return f"User {self.id} - {self.name}"

    