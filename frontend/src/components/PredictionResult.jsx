function PredictionResult({ result, error }) {
  if (error) {
    return <p className="error">{error}</p>;
  }

  if (!result) {
    return null;
  }

  return (
    <section className="result">
      <h2>{result.prediction}</h2>
      <p>
        <strong>Diet:</strong> {result.advice?.diet || "Not available"}
      </p>
      <p>
        <strong>Exercise:</strong> {result.advice?.exercise || "Not available"}
      </p>
      <p>
        <strong>Lifestyle:</strong>{" "}
        {result.advice?.lifestyle || "Not available"}
      </p>
    </section>
  );
}

export default PredictionResult;
