import joblib
import pandas as pd
import numpy as np
import warnings
import sys
import json
import os  # <-- 1. IMPORT THE 'os' MODULE

# --- 2. DEFINE THE BASE DIRECTORY ---
# This makes the script find files relative to its OWN location, which is much more reliable.
# It finds the directory where predict.py is located. e.g., 'backend/ml/'
BASE_DIR = os.path.dirname(os.path.abspath(__file__))

# Suppress warnings from scikit-learn about feature names
warnings.filterwarnings("ignore", category=UserWarning, module='sklearn')

class DiseasePredictor:
    """
    A class to load the pre-trained medical diagnosis model and make predictions.
    """
    # --- 3. USE THE BASE_DIR TO CREATE RELIABLE DEFAULT PATHS ---
    def __init__(self, 
                 model_path=os.path.join(BASE_DIR, 'best_model.joblib'), 
                 encoder_path=os.path.join(BASE_DIR, 'label_encoder.joblib')):
        """
        Loads the model, label encoder, and feature list upon initialization.
        """
        try:
            # Load the pre-trained model and the label encoder
            self.model = joblib.load(model_path)
            self.label_encoder = joblib.load(encoder_path)
            
            # Get the list of symptom features the model was trained on
            self.symptom_features = self.model.feature_names_in_
            
            print("Model and encoder loaded successfully!", file=sys.stderr)
            print(f"Total symptoms the model knows: {len(self.symptom_features)}", file=sys.stderr)

        except FileNotFoundError:
            print(f" ERROR: Model file not found at '{model_path}' or '{encoder_path}'. Please check the paths.", file=sys.stderr)
            self.model = None
        except Exception as e:
            print(f"An error occurred while loading the files: {e}", file=sys.stderr)
            self.model = None

    def predict_disease(self, input_symptoms):
        """
        Predicts the disease based on a list of input symptoms.
        """
        if self.model is None:
            print("Model is not loaded. Cannot make a prediction.", file=sys.stderr)
            return []

        feature_vector = {symptom: 0 for symptom in self.symptom_features}
        
        symptoms_found = 0
        for symptom in input_symptoms:
            normalized_symptom = symptom.strip().lower()
            if normalized_symptom in feature_vector:
                feature_vector[normalized_symptom] = 1
                symptoms_found += 1
        
        if symptoms_found == 0:
            print("⚠️ Warning: None of the provided symptoms are recognized by the model.", file=sys.stderr)
            return []
            
        input_df = pd.DataFrame([feature_vector], columns=self.symptom_features)
        probabilities = self.model.predict_proba(input_df)[0]
        
        results = []
        for i, probability in enumerate(probabilities):
            disease_name = self.label_encoder.classes_[i]
            results.append({
                'disease': disease_name,
                'probability': round(probability, 4)
            })
            
        sorted_results = sorted(results, key=lambda x: x['probability'], reverse=True)
        
        return sorted_results

# --- Main execution block ---
if __name__ == "__main__":
    if len(sys.argv) > 1:
        try:
            input_data = json.loads(sys.argv[1])
            symptoms = input_data.get('symptoms', [])
            
            # --- 4. USE THE DEFAULT PATHS ---
            # By not passing any arguments, the class will use the reliable default paths we defined above.
            predictor = DiseasePredictor()
            
            if predictor.model:
                predictions = predictor.predict_disease(symptoms)
                result = {
                    "predictions": predictions,
                    "recommendations": []
                }
                print(json.dumps(result))
            else:
                print(json.dumps({"predictions": [], "recommendations": [], "error": "Model not loaded"}))
        except Exception as e:
            print(json.dumps({"predictions": [], "recommendations": [], "error": str(e)}))
    else:
        # Manual test code is also updated to use the default paths
        print("Running in manual test mode...", file=sys.stderr)
        predictor = DiseasePredictor()
        if predictor.model:
            patient_symptoms = ['cough', 'fever', 'chills']
            print(f"Testing with symptoms: {patient_symptoms}", file=sys.stderr)
            predictions = predictor.predict_disease(patient_symptoms)
            print(json.dumps({"predictions": predictions}, indent=2))