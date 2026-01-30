from rest_framework import status
from rest_framework.response import Response
from rest_framework.decorators import api_view, permission_classes
from rest_framework.permissions import IsAuthenticated
from predictorapi.permissions import IsAdmin
from predictorapi.models import users_model

@api_view(['POST'])
@permission_classes([IsAuthenticated, IsAdmin])
def create_user(request):
    data = request.data
    
    # Extract fields
    name = data.get('name')
    email = data.get('email')
    password = data.get('password')
    userType = data.get('userType')

    # Basic Validation
    if not all([name, email, password]):
        return Response({'error': 'Name, email and password are required'}, status=status.HTTP_400_BAD_REQUEST)

    # Validate User Type if provided
    if userType and userType not in users_model.UserTypes.values:
        return Response({'error': f'Invalid userType. Choices are: {users_model.UserTypes.values}'}, status=status.HTTP_400_BAD_REQUEST)

    try:
        # Create user
        user = users_model.objects.create_user(
            email=email,
            password=password,
            name=name,
            userType=userType if userType else users_model.UserTypes.USER
        )
        
        return Response({
            'message': 'User created successfully',
            'user_id': user.id,
            'email': user.email,
            'userType': user.userType
        }, status=status.HTTP_201_CREATED)

    except ValueError as e:
        return Response({'error': str(e)}, status=status.HTTP_400_BAD_REQUEST)
    except Exception as e:
        # Using specific exception for duplicate key usually works better, but broad catch for now
        if 'unique constraint' in str(e).lower(): 
             return Response({'error': 'User with this email already exists'}, status=status.HTTP_400_BAD_REQUEST)
        return Response({'error': str(e)}, status=status.HTTP_500_INTERNAL_SERVER_ERROR)
