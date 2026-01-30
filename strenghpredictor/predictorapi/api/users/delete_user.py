from rest_framework import status
from rest_framework.response import Response
from rest_framework.decorators import api_view, permission_classes
from rest_framework.permissions import IsAuthenticated
from predictorapi.permissions import IsAdmin
from predictorapi.models import users_model
from django.shortcuts import get_object_or_404

@api_view(['DELETE'])
@permission_classes([IsAuthenticated, IsAdmin])
def delete_user(request, pk):
    user = get_object_or_404(users_model, pk=pk)
    
    # Prevent Admin from deleting themselves? Optional but good practice.
    if user.id == request.user.id:
        return Response({'error': 'You cannot delete yourself'}, status=status.HTTP_400_BAD_REQUEST)

    user.delete()
    return Response({'message': 'User deleted successfully'}, status=status.HTTP_204_NO_CONTENT)
