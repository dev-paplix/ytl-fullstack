from rest_framework import status
from rest_framework.decorators import api_view, permission_classes
from rest_framework.response import Response
from rest_framework.permissions import IsAuthenticated
from predictorapi.ML.knn_predictor import CementKNNPredictor
import os
from django.conf import settings
from predictorapi.models import predictor_model

# Initialize predictor globally to avoid reloading on every request (optional optimization)
# However, for simplicity and ensuring fresh state, we can load it per request or lazily.
# Let's verify paths first.
BASE_DIR = settings.BASE_DIR
MODEL_PATH = os.path.join(BASE_DIR, 'predictorapi', 'ML', 'knn_cement_model.pkl')

@api_view(['POST'])
@permission_classes([IsAuthenticated])
def predict_strength(request):
    """
    Predicts the compressive strength (EN 28D) based on input features.
    """
    try:
        data = request.data
        
        # Initialize predictor
        predictor = CementKNNPredictor(model_path=MODEL_PATH)
        
        # Perform prediction
        # The predict method expects a dictionary or dataframe.
        # It also handles feature validation.
        prediction = predictor.predict(data)
        
        # Handle single value vs list return from predict
        if isinstance(prediction, (list, tuple)):
             prediction_value = prediction[0]
        else:
             prediction_value = prediction

        # Save to database
        predictor_model.objects.create(
            features=data,
            target=float(prediction_value)
        )
        
        return Response({
            "status": "success",
            "EN 28D": prediction
        }, status=status.HTTP_200_OK)

    except ValueError as e:
        return Response({"error": str(e)}, status=status.HTTP_400_BAD_REQUEST)
    except Exception as e:
        return Response({"error": f"An error occurred: {str(e)}"}, status=status.HTTP_500_INTERNAL_SERVER_ERROR)
