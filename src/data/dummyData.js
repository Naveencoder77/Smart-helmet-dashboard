export const helmetData = {
  worker_id: "W101",
  fall: false,
  gas: 220,
  temperature: 36,
  heartRate: 82,
  voltage: false,
  location: {
    lat: 13.0827,
    lng: 80.2707
  }
};

export const eventLogs = [
  { time: "14:20", event: "Gas Alert", value: "400 ppm" },
  { time: "14:18", event: "Fall Detected", value: "3.1 g" },
  { time: "14:10", event: "Temperature Warning", value: "41°C" }
];