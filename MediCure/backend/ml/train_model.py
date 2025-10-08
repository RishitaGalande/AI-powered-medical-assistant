import pandas as pd
import numpy as np
from sklearn.model_selection import train_test_split
from sklearn.ensemble import RandomForestClassifier
from sklearn.preprocessing import LabelEncoder
from sklearn.metrics import classification_report, accuracy_score
import joblib
import json
import os

# Create synthetic medical dataset for demonstration
def create_synthetic_dataset():
    """Create a synthetic medical dataset for training"""
    
    # Define common diseases and their associated symptoms
    diseases_data = {
        'Common Cold': {
            'symptoms': ['Runny nose', 'Congestion', 'Sore throat', 'Cough', 'Sneezing'],
            'severity': 'mild',
            'age_range': (0, 100),
            'gender_bias': None
        },
        'Influenza': {
            'symptoms': ['Fever', 'Headache', 'Muscle pain', 'Fatigue', 'Cough'],
            'severity': 'moderate',
            'age_range': (0, 100),
            'gender_bias': None
        },
        'Migraine': {
            'symptoms': ['Headache', 'Nausea', 'Vision problems', 'Dizziness'],
            'severity': 'moderate',
            'age_range': (15, 65),
            'gender_bias': 'female'
        },
        'Hypertension': {
            'symptoms': ['Headache', 'Dizziness', 'Chest pain'],
            'severity': 'moderate',
            'age_range': (30, 80),
            'gender_bias': None
        },
        'Diabetes': {
            'symptoms': ['Fatigue', 'Weight loss', 'Increased thirst', 'Frequent urination'],
            'severity': 'moderate',
            'age_range': (20, 80),
            'gender_bias': None
        },
        'Anxiety': {
            'symptoms': ['Anxiety', 'Insomnia', 'Fatigue', 'Dizziness'],
            'severity': 'mild',
            'age_range': (15, 65),
            'gender_bias': 'female'
        },
        'Depression': {
            'symptoms': ['Depression', 'Fatigue', 'Insomnia', 'Loss of appetite'],
            'severity': 'moderate',
            'age_range': (15, 80),
            'gender_bias': 'female'
        },
        'Asthma': {
            'symptoms': ['Shortness of breath', 'Cough', 'Chest pain'],
            'severity': 'moderate',
            'age_range': (5, 80),
            'gender_bias': None
        },
        'Gastroenteritis': {
            'symptoms': ['Nausea', 'Vomiting', 'Diarrhea', 'Abdominal pain'],
            'severity': 'moderate',
            'age_range': (0, 100),
            'gender_bias': None
        },
        'Pneumonia': {
            'symptoms': ['Fever', 'Cough', 'Shortness of breath', 'Chest pain', 'Fatigue'],
            'severity': 'severe',
            'age_range': (0, 100),
            'gender_bias': None
        }
    }
    
    # All possible symptoms
    all_symptoms = [
        'Fever', 'Headache', 'Cough', 'Shortness of breath', 'Chest pain',
        'Nausea', 'Vomiting', 'Diarrhea', 'Abdominal pain', 'Fatigue',
        'Dizziness', 'Joint pain', 'Muscle pain', 'Skin rash', 'Sore throat',
        'Runny nose', 'Congestion', 'Loss of appetite', 'Weight loss', 'Insomnia',
        'Anxiety', 'Depression', 'Memory problems', 'Vision problems', 'Hearing problems',
        'Sneezing', 'Increased thirst', 'Frequent urination'
    ]
    
    # Generate synthetic data
    data = []
    np.random.seed(42)  # For reproducibility
    
    for disease, info in diseases_data.items():
        for _ in range(200):  # 200 samples per disease
            # Generate age based on disease age range
            age = np.random.randint(info['age_range'][0], info['age_range'][1] + 1)
            
            # Generate gender with bias if specified
            if info['gender_bias'] == 'female':
                gender = np.random.choice(['male', 'female'], p=[0.3, 0.7])
            elif info['gender_bias'] == 'male':
                gender = np.random.choice(['male', 'female'], p=[0.7, 0.3])
            else:
                gender = np.random.choice(['male', 'female'])
            
            # Generate symptoms (primary + some random additional)
            primary_symptoms = info['symptoms']
            num_additional = np.random.randint(0, 3)  # 0-2 additional symptoms
            additional_symptoms = np.random.choice(
                [s for s in all_symptoms if s not in primary_symptoms],
                size=num_additional,
                replace=False
            )
            symptoms = primary_symptoms + list(additional_symptoms)
            
            # Generate duration (1-30 days)
            duration = np.random.randint(1, 31)
            
            # Generate pre-existing conditions (0-3 conditions)
            pre_existing = np.random.choice([
                'Diabetes', 'Hypertension', 'Heart disease', 'Asthma', 'COPD',
                'Arthritis', 'Depression', 'Anxiety', 'Cancer', 'Kidney disease'
            ], size=np.random.randint(0, 4), replace=False).tolist()
            
            # Generate lifestyle factors (2-5 factors)
            lifestyle = np.random.choice([
                'Smoking', 'Alcohol consumption', 'Sedentary lifestyle', 'Poor diet',
                'Stress', 'Lack of sleep', 'Regular exercise', 'Meditation/Yoga',
                'Regular medical checkups', 'Vaccination up to date'
            ], size=np.random.randint(2, 6), replace=False).tolist()
            
            # Create binary feature vector for symptoms
            symptom_vector = [1 if symptom in symptoms else 0 for symptom in all_symptoms]
            
            data.append({
                'disease': disease,
                'age': age,
                'gender': gender,
                'duration': duration,
                'symptoms': symptoms,
                'pre_existing_conditions': pre_existing,
                'lifestyle_factors': lifestyle,
                'severity': info['severity']
            })
    
    return pd.DataFrame(data), all_symptoms

def prepare_features(df, all_symptoms):
    """Prepare features for machine learning"""
    
    # Create binary features for symptoms
    for symptom in all_symptoms:
        df[f'symptom_{symptom.replace(" ", "_").lower()}'] = df['symptoms'].apply(
            lambda x: 1 if symptom in x else 0
        )
    
    # Encode categorical variables
    le_gender = LabelEncoder()
    df['gender_encoded'] = le_gender.fit_transform(df['gender'])
    
    le_disease = LabelEncoder()
    df['disease_encoded'] = le_disease.fit_transform(df['disease'])
    
    # Create feature matrix
    feature_columns = ['age', 'duration', 'gender_encoded'] + [
        f'symptom_{symptom.replace(" ", "_").lower()}' for symptom in all_symptoms
    ]
    
    X = df[feature_columns]
    y = df['disease_encoded']
    
    return X, y, le_disease, le_gender, feature_columns

def train_model():
    """Train the medical diagnosis model"""
    
    print("Creating synthetic medical dataset...")
    df, all_symptoms = create_synthetic_dataset()
    
    print("Preparing features...")
    X, y, le_disease, le_gender, feature_columns = prepare_features(df, all_symptoms)
    
    print("Splitting data...")
    X_train, X_test, y_train, y_test = train_test_split(
        X, y, test_size=0.2, random_state=42, stratify=y
    )
    
    print("Training Random Forest model...")
    model = RandomForestClassifier(
        n_estimators=100,
        random_state=42,
        max_depth=10,
        min_samples_split=5,
        min_samples_leaf=2
    )
    
    model.fit(X_train, y_train)
    
    print("Evaluating model...")
    y_pred = model.predict(X_test)
    accuracy = accuracy_score(y_test, y_pred)
    print(f"Model accuracy: {accuracy:.3f}")
    
    print("\nClassification Report:")
    print(classification_report(y_test, y_pred, target_names=le_disease.classes_))
    
    # Save model and encoders
    os.makedirs('models', exist_ok=True)
    
    joblib.dump(model, 'models/model.pkl')
    joblib.dump(le_disease, 'models/disease_encoder.pkl')
    joblib.dump(le_gender, 'models/gender_encoder.pkl')
    
    # Save metadata
    metadata = {
        'all_symptoms': all_symptoms,
        'feature_columns': feature_columns,
        'disease_classes': le_disease.classes_.tolist(),
        'gender_classes': le_gender.classes_.tolist(),
        'accuracy': accuracy
    }
    
    with open('models/metadata.json', 'w') as f:
        json.dump(metadata, f, indent=2)
    
    print(f"\nModel saved to models/model.pkl")
    print(f"Metadata saved to models/metadata.json")
    print(f"Model accuracy: {accuracy:.3f}")
    
    return model, le_disease, le_gender, metadata

if __name__ == "__main__":
    train_model()
