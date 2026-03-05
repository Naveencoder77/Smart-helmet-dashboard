import React from "react";

function Alerts({ fall, gas, temperature }) {
  return (
    <div className="alerts">

      {fall && <p className="alert">⚠ FALL DETECTED</p>}

      {gas > 350 && (
        <p className="alert">⚠ TOXIC GAS LEVEL HIGH</p>
      )}

      {temperature > 40 && (
        <p className="alert">⚠ HIGH TEMPERATURE</p>
      )}

    </div>
  );
}

export default Alerts;