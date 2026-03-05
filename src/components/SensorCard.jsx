function SensorCard({ title, value, unit }) {

let danger = false;

if(title === "Gas Level" && value > 350) danger = true;
if(title === "Temperature" && value > 40) danger = true;
if(title === "Heart Rate" && value > 120) danger = true;

return (
<div className={`card ${danger ? "danger" : ""}`}>
<h3>{title}</h3>
<p>{value} {unit}</p>
</div>
);
}

export default SensorCard;