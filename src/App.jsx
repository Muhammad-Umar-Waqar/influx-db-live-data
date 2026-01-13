import { useLatestInfluxData } from "./useLatestInfluxData";
import "./index.css";

function App() {
  const { data, loading, error } = useLatestInfluxData();

  // if (loading) return <div className="status loading">Loading data...</div>;
 if (loading)
  return (
    <div className="status loading">
      <div className="loader-card">
        <div className="spinner"></div>
        <p>Fetching latest data...</p>
      </div>
    </div>
  );

  if (error) return <div className="status error">Error: {error}</div>;

  return (
    <div className="app-container">
      <div className="card">
        <h1 className="title">InfluxDB Live Data</h1>

        <div className="data-row">
          <span className="label">Pressure</span>
          <span className="value">
            {data?.pressure ?? "N/A"}
          </span>
        </div>

        <div className="data-row">
          <span className="label">Altitude</span>
          <span className="value">
            {data?.altitude ?? "N/A"}
          </span>
        </div>

        <div className="divider" />

        <div className="timestamp">
          Last Update:{" "}
          {data?.time
            ? new Date(data.time).toLocaleString()
            : "N/A"}
        </div>
      </div>
    </div>
  );
}

export default App;
