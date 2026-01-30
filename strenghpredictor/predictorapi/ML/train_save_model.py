# Import libraries

import sys
from knn_predictor import CementKNNPredictor

def main():
    print("=" * 60)
    print("KNN Cement Strengh Predictor -Training Script")
    print("=" * 60)

    # Initialize predictor
    predictor = CementKNNPredictor()

    #Train Model
    print("\n [1/3] Traning KNN Model")
    print("loading data from Cement_QC_data_main.csv")

    try:
        metrics = predictor.train("Cement_QC_data_main.csv")
    except FileNotFoundError:
        print("\nError could not fine Cement_QC_data_main.csv")
        print("Please make sure the file is in the same directory as the script")
        sys.exit(1)
    except Exception as e:
        print(f"\nError: {e}")
        sys.exit(1)
    
    # Print metrics
    print("\n [2/3] Model Training Completed")
    print("\nEvaluation Metrics:")
    print(f"MSE: {metrics['mse']:.4f}")
    print(f"R2: {metrics['r2']:.4f}")
    print(f"MAE: {metrics['mae']:.4f}")
    print(f"Number of test samples: {metrics['n_samples']}")

    # Save Model
    print("\n [3/3] Saving Model.....")
    model_path = "knn_cement_model.pkl"

    try:
        predictor.save_model(model_path)
        print(f"\nModel saved successfully to {model_path}")
    except Exception as e:
        print(f"\nError: {e}")
        sys.exit(1)
    
    print("\n" + "=" * 60)
    print("Training process completed successfully!")
    print("=" * 60)

if __name__ == "__main__":
    main()