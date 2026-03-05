import React from "react";
import "./App.css";

import SensorCard from "./components/SensorCard";
import Alerts from "./components/Alerts";
import MapView from "./components/MapView";
import EventLog from "./components/EventLog";

import { helmetData, eventLogs } from "./data/dummyData";

function App() {

  return (
    <div className="container">

      <h1>Smart Helmet Monitoring Dashboard</h1>

      <Alerts
        fall={helmetData.fall}
        gas={helmetData.gas}
        temperature={helmetData.temperature}
      />
      <div className="workerStatus">
        <h3>Worker ID: {helmetData.worker_id}</h3>
        <p>Status: SAFE</p>
        <p>Last Update: 14:21</p>
      </div>

      <div className="sensorGrid">

        <SensorCard
          title="Temperature"
          value={helmetData.temperature}
          unit="°C"
        />

        <SensorCard
          title="Gas Level"
          value={helmetData.gas}
          unit="ppm"
        />

        <SensorCard
          title="Heart Rate"
          value={helmetData.heartRate}
          unit="bpm"
        />

      </div>

      <MapView location={helmetData.location} />

      <EventLog logs={eventLogs} />

    </div>
  );
}

export default App;
