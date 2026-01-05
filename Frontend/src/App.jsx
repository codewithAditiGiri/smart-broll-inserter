import { useState } from "react";

function App() {
  const [plan, setPlan] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const generatePlan = async () => {
    setLoading(true);
    setError(null);

    try {
      const response = await fetch("http://localhost:5000/generate-plan", {
        method: "POST",
      });

      if (!response.ok) {
        throw new Error("Failed to generate plan");
      }

      const data = await response.json();
      setPlan(data);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={{ padding: "24px", fontFamily: "sans-serif" }}>
      <h2>Smart B-Roll Inserter</h2>

      <button onClick={generatePlan} disabled={loading}>
        {loading ? "Generating..." : "Generate B-Roll Plan"}
      </button>

      {error && (
        <p style={{ color: "red", marginTop: "12px" }}>
          Error: {error}
        </p>
      )}

      {plan && (
        <pre style={{ marginTop: "20px", background: "#f4f4f4", padding: "16px" }}>
          {JSON.stringify(plan, null, 2)}
        </pre>
      )}
    </div>
  );
}

export default App;
