import React from "react";

function EventLog({ logs }) {
    
  return (
    <div className="logTable">
      <h3>Event Log</h3>

      <table>
        <thead>
          <tr>
            <th>Time</th>
            <th>Event</th>
            <th>Value</th>
          </tr>
        </thead>

        <tbody>
          {logs.map((log, index) => (
            <tr key={index}>
              <td>{log.time}</td>
              <td>{log.event}</td>
              <td>{log.value}</td>
            </tr>
          ))}
        </tbody>

      </table>
    </div>
  );
}

export default EventLog;