import pandas as pd
from sklearn.model_selection import train_test_split
from sklearn.ensemble import RandomForestClassifier
import joblib

# Load dataset
data = pd.read_csv("pcos_dataset.csv")

# Features and target
feature_columns = [
	'Age',
	'BMI',
	'Menstrual_Irregularity',
	'Testosterone_Level(ng/dL)',
	'Antral_Follicle_Count',
	'Acne',
	'Hair_Growth',
	'Weight_Gain'
]
target_column = 'PCOS_Diagnosis'

required_columns = feature_columns + [target_column]
missing_columns = [col for col in required_columns if col not in data.columns]
if missing_columns:
	raise KeyError(f"Missing columns in dataset: {missing_columns}")

X = data[feature_columns]
y = data[target_column]

# Split data
X_train, X_test, y_train, y_test = train_test_split(X, y, test_size=0.2)

# Train model
model = RandomForestClassifier()
model.fit(X_train, y_train)

# Save model
joblib.dump(model, "pcos_model.pkl")

print("Model trained and saved!")