import os
import django

os.environ.setdefault('DJANGO_SETTINGS_MODULE', 'ytlcement.settings')
django.setup()

from predictorapi.models import users_model

def update_superusers():
    superusers = users_model.objects.filter(is_superuser=True)
    count = 0
    for user in superusers:
        if user.userType != 'Admin':
            user.userType = 'Admin'
            user.save()
            count += 1
            print(f"Updated user {user.email} to Admin")
    
    if count == 0:
        print("No superusers needed updating.")

if __name__ == "__main__":
    update_superusers()
