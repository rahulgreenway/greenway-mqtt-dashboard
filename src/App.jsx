
import { useState } from "react";
import { connectMQTT, disconnectMQTT } from "./mqttService";

export default function App() {
  const [deviceId, setDeviceId] = useState("");
  const [status, setStatus] = useState("disconnected");
  const [data, setData] = useState(null);

  const handleConnect = () => {
    connectMQTT({
      deviceId,
      onMessage: setData,
      onStatus: setStatus,
    });
  };

  const handleDisconnect = () => {
    disconnectMQTT();
    setStatus("disconnected");
  };

  return (
    <div className="container">
      <h1>⚡ Greenway Energy Monitor</h1>

      <div className="card">
        <input
          placeholder="Enter Device ID (optional)"
          value={deviceId}
          onChange={(e) => setDeviceId(e.target.value)}
        />

        <div className="btn-row">
          <button className="connect" onClick={handleConnect}>Connect</button>
          <button className="disconnect" onClick={handleDisconnect}>Disconnect</button>
        </div>

        <div className={`status ${status}`}>Status: {status.toUpperCase()}</div>
      </div>

      {data && (
        <div className="table-card">
          <table>
            <tbody>
              <tr><td>Device ID</td><td>{data.deviceId}</td></tr>
              <tr><td>Voltage (V)</td><td>{data.voltage}</td></tr>
              <tr><td>Current (A)</td><td>{data.current}</td></tr>
              <tr><td>Power (W)</td><td>{data.active_power}</td></tr>
              <tr><td>Energy (kWh)</td><td>{data.energy_kwh}</td></tr>
              <tr><td>Frequency (Hz)</td><td>{data.frequency}</td></tr>
              <tr><td>Power Factor</td><td>{data.power_factor}</td></tr>
              <tr><td>Timestamp</td><td>{data.timestamp}</td></tr>
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}
