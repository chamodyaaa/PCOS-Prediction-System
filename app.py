from flask import Flask, request, jsonify
import csv
import joblib
import numpy as np
from statistics import median

app = Flask(__name__)

model = joblib.load("pcos_model.pkl")


def load_advanced_defaults(dataset_path="pcos_dataset.csv"):
    testosterone_values = []
    follicle_values = []

    try:
        with open(dataset_path, newline="", encoding="utf-8") as csv_file:
            reader = csv.DictReader(csv_file)
            for row in reader:
                testosterone_raw = row.get("Testosterone_Level(ng/dL)")
                follicle_raw = row.get("Antral_Follicle_Count")

                try:
                    if testosterone_raw is not None:
                        testosterone_values.append(float(testosterone_raw))
                except (TypeError, ValueError):
                    pass

                try:
                    if follicle_raw is not None:
                        follicle_values.append(float(follicle_raw))
                except (TypeError, ValueError):
                    pass
    except OSError:
        return {"testosterone": 60.0, "follicle": 20.0}

    if not testosterone_values or not follicle_values:
        return {"testosterone": 60.0, "follicle": 20.0}

    return {
        "testosterone": float(median(testosterone_values)),
        "follicle": float(median(follicle_values)),
    }


ADVANCED_DEFAULTS = load_advanced_defaults()


def validate_input(data):
    if not isinstance(data, dict):
        return None, "Invalid payload. Please send JSON input."

    required_fields = {
        "age": (10, 60),
        "bmi": (10, 80),
    }
    optional_fields = {
        "testosterone": (0, 300),
        "follicle": (0, 60),
    }
    binary_fields = {
        "acne": "Acne",
        "hairGrowth": "Hair growth",
        "weightGain": "Weight gain",
    }

    parsed = {}
    for field, (minimum, maximum) in required_fields.items():
        raw_value = data.get(field)
        if raw_value is None:
            return None, f"Missing required field: {field}."

        try:
            numeric_value = float(raw_value)
        except (TypeError, ValueError):
            return None, f"{field.capitalize()} must be a number."

        if not np.isfinite(numeric_value):
            return None, f"{field.capitalize()} must be a finite number."

        if numeric_value < minimum or numeric_value > maximum:
            return None, f"{field.capitalize()} must be between {minimum} and {maximum}."

        parsed[field] = numeric_value

    for field, (minimum, maximum) in optional_fields.items():
        raw_value = data.get(field)

        if raw_value in (None, ""):
            parsed[field] = ADVANCED_DEFAULTS[field]
            continue

        try:
            numeric_value = float(raw_value)
        except (TypeError, ValueError):
            return None, f"{field.capitalize()} must be a number."

        if not np.isfinite(numeric_value):
            return None, f"{field.capitalize()} must be a finite number."

        if numeric_value < minimum or numeric_value > maximum:
            return None, f"{field.capitalize()} must be between {minimum} and {maximum}."

        parsed[field] = numeric_value

    irregular_value = data.get("irregular")
    if irregular_value is None:
        return None, "Missing required field: irregular."

    try:
        irregular_int = int(irregular_value)
    except (TypeError, ValueError):
        return None, "Irregular period value must be 0 or 1."

    if irregular_int not in (0, 1):
        return None, "Irregular period value must be 0 or 1."

    parsed["irregular"] = irregular_int

    for field, label in binary_fields.items():
        value = data.get(field)
        if value is None:
            return None, f"Missing required field: {field}."

        try:
            binary_int = int(value)
        except (TypeError, ValueError):
            return None, f"{label} must be 0 or 1."

        if binary_int not in (0, 1):
            return None, f"{label} must be 0 or 1."

        parsed[field] = binary_int

    return parsed, None

@app.route('/predict', methods=['POST'])
def predict():
    data = request.get_json(silent=True)
    parsed_data, validation_error = validate_input(data)

    if validation_error:
        return jsonify({"error": validation_error}), 400

    features = np.array([[
        parsed_data['age'],
        parsed_data['bmi'],
        parsed_data['irregular'],
        parsed_data['testosterone'],
        parsed_data['follicle'],
        parsed_data['acne'],
        parsed_data['hairGrowth'],
        parsed_data['weightGain']
    ]])

    prediction = model.predict(features)[0]

    if prediction == 1:
        result = "PCOS Detected"
        advice = {
            "diet": "Low sugar, high fiber diet",
            "exercise": "30 mins walking + yoga",
            "lifestyle": "Reduce stress, sleep well"
        }
    else:
        result = "No PCOS"
        advice = {
            "diet": "Maintain balanced diet",
            "exercise": "Regular physical activity",
            "lifestyle": "Healthy routine"
        }

    return jsonify({
        "prediction": result,
        "advice": advice
    })

if __name__ == "__main__":
    app.run(debug=True)