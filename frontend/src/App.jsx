import { useState } from "react";
import PredictionForm from "./components/PredictionForm";
import PredictionResult from "./components/PredictionResult";
import "./App.css";

const API_URL = "/predict";

const FIELD_RULES = {
  age: { min: 10, max: 60, label: "Age" },
  bmi: { min: 10, max: 80, label: "BMI" },
};

const OPTIONAL_FIELD_RULES = {
  testosterone: { min: 0, max: 300, label: "Testosterone" },
  follicle: { min: 0, max: 60, label: "Follicle count" },
};

const validateFormValues = (formValues) => {
  for (const [field, rule] of Object.entries(FIELD_RULES)) {
    const value = Number(formValues[field]);

    if (!Number.isFinite(value)) {
      return `${rule.label} must be a valid number.`;
    }

    if (value < rule.min || value > rule.max) {
      return `${rule.label} must be between ${rule.min} and ${rule.max}.`;
    }
  }

  for (const [field, rule] of Object.entries(OPTIONAL_FIELD_RULES)) {
    if (formValues[field] === "") {
      continue;
    }

    const value = Number(formValues[field]);

    if (!Number.isFinite(value)) {
      return `${rule.label} must be a valid number.`;
    }

    if (value < rule.min || value > rule.max) {
      return `${rule.label} must be between ${rule.min} and ${rule.max}.`;
    }
  }

  const irregularValue = Number(formValues.irregular);
  if (!Number.isInteger(irregularValue) || ![0, 1].includes(irregularValue)) {
    return "Irregular period value must be 0 or 1.";
  }

  return null;
};

function App() {
  const [result, setResult] = useState(null);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handlePredict = async (formValues) => {
    setError("");
    setResult(null);

    const validationError = validateFormValues(formValues);
    if (validationError) {
      setError(validationError);
      return;
    }

    setLoading(true);

    try {
      const payload = {
        age: Number(formValues.age),
        bmi: Number(formValues.bmi),
        irregular: Number(formValues.irregular),
        acne: Number(formValues.acne),
        hairGrowth: Number(formValues.hairGrowth),
        weightGain: Number(formValues.weightGain),
      };

      if (formValues.testosterone !== "") {
        payload.testosterone = Number(formValues.testosterone);
      }

      if (formValues.follicle !== "") {
        payload.follicle = Number(formValues.follicle);
      }

      const response = await fetch(API_URL, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });

      if (!response.ok) {
        const errorData = await response.json().catch(() => null);
        throw new Error(errorData?.error || "Prediction request failed");
      }

      const data = await response.json();
      setResult(data);
    } catch (err) {
      if (err?.message === "Failed to fetch") {
        setError("Could not get prediction. Make sure Flask app is running.");
      } else {
        setError(
          err?.message ||
            "Could not get prediction. Please check your input and try again.",
        );
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="app">
      <div className="card">
        <header className="title-block">
          <h1>PCOS Prediction System</h1>
          <p className="subtitle">
            Enter your health details to get a quick risk prediction and basic
            lifestyle guidance.
          </p>
        </header>
        <PredictionForm onSubmit={handlePredict} loading={loading} />
        <PredictionResult result={result} error={error} />
      </div>
    </main>
  );
}

export default App;
