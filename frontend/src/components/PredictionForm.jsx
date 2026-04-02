import { useState } from "react";

const initialValues = {
  age: "",
  bmi: "",
  irregular: "",
  testosterone: "",
  follicle: "",
  acne: 0,
  hairGrowth: 0,
  weightGain: 0,
};

const symptoms = [
  { id: "acne", label: "Do you have Acne?" },
  { id: "hairGrowth", label: "Do you have excessive Hair Growth?" },
  { id: "weightGain", label: "Have you experienced Weight Gain?" },
];

function PredictionForm({ onSubmit, loading }) {
  const [formValues, setFormValues] = useState(initialValues);
  const [advancedMode, setAdvancedMode] = useState(false);

  const handleChange = (event) => {
    const { name, value } = event.target;
    setFormValues((prev) => ({ ...prev, [name]: value }));
  };

  const handleSymptomChange = (symptomId) => {
    setFormValues((prev) => ({
      ...prev,
      [symptomId]: prev[symptomId] === 1 ? 0 : 1,
    }));
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    onSubmit(formValues);
  };

  const handleAdvancedModeChange = (event) => {
    const isEnabled = event.target.checked;
    setAdvancedMode(isEnabled);

    if (!isEnabled) {
      setFormValues((prev) => ({
        ...prev,
        testosterone: "",
        follicle: "",
      }));
    }
  };

  return (
    <form className="form" onSubmit={handleSubmit}>
      <div className="field">
        <label htmlFor="age">Age</label>
        <input
          id="age"
          type="number"
          name="age"
          value={formValues.age}
          onChange={handleChange}
          placeholder="e.g. 26"
          min="10"
          max="60"
          required
        />
      </div>

      <div className="field">
        <label htmlFor="bmi">BMI</label>
        <input
          id="bmi"
          type="number"
          name="bmi"
          value={formValues.bmi}
          onChange={handleChange}
          placeholder="e.g. 23.5"
          min="10"
          max="80"
          step="0.1"
          required
        />
      </div>

      <div className="field">
        <label htmlFor="irregular">Irregular Period (0 = No, 1 = Yes)</label>
        <input
          id="irregular"
          type="number"
          name="irregular"
          value={formValues.irregular}
          onChange={handleChange}
          placeholder="0 or 1"
          min="0"
          max="1"
          step="1"
          required
        />
      </div>

      <div className="symptoms-group">
        <p className="symptoms-label">Any of these symptoms?</p>
        {symptoms.map((symptom) => (
          <label key={symptom.id} className="symptom-checkbox">
            <input
              type="checkbox"
              name={symptom.id}
              checked={formValues[symptom.id] === 1}
              onChange={() => handleSymptomChange(symptom.id)}
            />
            {symptom.label}
          </label>
        ))}
      </div>

      <label className="advanced-toggle">
        <input
          type="checkbox"
          checked={advancedMode}
          onChange={handleAdvancedModeChange}
        />
        I have lab/scan values (advanced mode)
      </label>

      {advancedMode && (
        <>
          <div className="field">
            <label htmlFor="testosterone">Testosterone (optional)</label>
            <input
              id="testosterone"
              type="number"
              name="testosterone"
              value={formValues.testosterone}
              onChange={handleChange}
              placeholder="e.g. 58"
              min="0"
              max="300"
              step="0.1"
            />
          </div>

          <div className="field">
            <label htmlFor="follicle">Follicle Count (optional)</label>
            <input
              id="follicle"
              type="number"
              name="follicle"
              value={formValues.follicle}
              onChange={handleChange}
              placeholder="e.g. 12"
              min="0"
              max="60"
              step="1"
            />
          </div>

          <p className="field-hint">
            Leave advanced fields empty if you do not have test reports.
          </p>
        </>
      )}

      <button type="submit" disabled={loading}>
        {loading ? "Predicting..." : "Predict"}
      </button>
    </form>
  );
}

export default PredictionForm;
