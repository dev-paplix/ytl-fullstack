from rest_framework import status
from rest_framework.response import Response
from rest_framework.decorators import api_view, permission_classes
from rest_framework.permissions import IsAuthenticated
from predictorapi.permissions import IsAdmin
from predictorapi.models import users_model
from django.shortcuts import get_object_or_404

@api_view(['PUT', 'PATCH'])
@permission_classes([IsAuthenticated, IsAdmin])
def modify_user(request, pk):
    user = get_object_or_404(users_model, pk=pk)
    data = request.data

    # Update allowed fields
    if 'name' in data:
        user.name = data['name']
    
    if 'email' in data:
        # Check uniqueness if email is being changed
        if users_model.objects.filter(email=data['email']).exclude(pk=pk).exists():
            return Response({'error': 'Email already exists'}, status=status.HTTP_400_BAD_REQUEST)
        user.email = data['email']

    if 'userType' in data:
        if data['userType'] not in users_model.UserTypes.values:
             return Response({'error': f'Invalid userType. Choices are: {users_model.UserTypes.values}'}, status=status.HTTP_400_BAD_REQUEST)
        user.userType = data['userType']
    
    if 'is_active' in data:
        user.is_active = data['is_active']
        
    # NOTE: Password updates are usually handled via a specific endpoint (e.g., reset-password) 
    # for security and complexity reasons (hashing), but if required here:
    if 'password' in data:
        user.set_password(data['password'])

    user.save()

    return Response({
        'message': 'User updated successfully',
        'user_id': user.id,
        'email': user.email,
        'name': user.name,
        'userType': user.userType,
        'is_active': user.is_active
    })
