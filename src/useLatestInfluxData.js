import { InfluxDB } from "@influxdata/influxdb-client";
import { useEffect, useState } from "react";

export function useLatestInfluxData() {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchLatest = async () => {
      try {
        const client = new InfluxDB({
          url: import.meta.env.VITE_INFLUX_URL,
          token: import.meta.env.VITE_INFLUX_TOKEN,
        });

        const queryApi = client.getQueryApi(
          import.meta.env.VITE_INFLUX_ORG
        );

        // Checking the last data from previous 24hours 
//         const flux = `
// from(bucket: "${import.meta.env.VITE_INFLUX_BUCKET}")
//   |> range(start: -1d)
//   |> filter(fn: (r) => r._measurement == "user1")
//   |> filter(fn: (r) => r._field == "pressure" or r._field == "altitude")
//   |> last()
//   |> pivot(rowKey:["_time"], columnKey:["_field"], valueColumn:"_value")
// `;

// Checking the last data from previous 30days
//         const flux = `
// from(bucket: "${import.meta.env.VITE_INFLUX_BUCKET}")
//   |> range(start: -30d)
//   |> filter(fn: (r) => r._measurement == "user1")
//   |> filter(fn: (r) => r._field == "pressure" or r._field == "altitude")
//   |> sort(columns: ["_time"], desc: true)
//   |> limit(n: 1)
//   |> pivot(
//     rowKey: ["_time"],
//     columnKey: ["_field"],
//     valueColumn: "_value"
//   )
// `;
// 

// Will fetch the last data even it was uploaded 5 years ago or even when you werenot borned -_- 

const flux = `
    from(bucket: "${import.meta.env.VITE_INFLUX_BUCKET}")
    |> range(start: -30d)
    |> filter(fn: (r) => r._measurement == "user1")
    |> filter(fn: (r) => r._field == "pressure" or r._field == "altitude")
    |> sort(columns: ["_time"], desc: true)
    |> limit(n: 1)
    |> pivot(
        rowKey: ["_time"],
        columnKey: ["_field"],
        valueColumn: "_value"
  )
`;

        const rows = await queryApi.collectRows(flux);

        if (rows?.length) {
          setData({
            pressure: rows[0].pressure ?? null,
            altitude: rows[0].altitude ?? null,
            time: rows[0]._time ?? null,
          });
        } else {
          setData(null);
        }
      } catch (err) {
        console.error("Influx error:", err);
        setError(err.message || "Influx error");
      } finally {
        setLoading(false);
      }
    };

    fetchLatest();
  }, []);

  return { data, loading, error };
}
