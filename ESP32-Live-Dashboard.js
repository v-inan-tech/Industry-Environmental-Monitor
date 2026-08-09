/*
ESP32 Environmental Monitoring Dashboard
----------------------------------------

This version uses DEMO data.

Later we will replace the demo section
with real ESP32 + MQTT data.
*/

const temperatureElement = document.getElementById("temperature");
const humidityElement = document.getElementById("humidity");
const mq7Element = document.getElementById("mq7");
const mq135Element = document.getElementById("mq135");

const connectionStatus =
document.getElementById("connectionStatus");

const lastUpdate =
document.getElementById("lastUpdate");

// Chart data
const timeLabels = [];
const temperatureData = [];
const humidityData = [];

// Create chart
const ctx = document
.getElementById("sensorChart")
.getContext("2d");

const sensorChart = new Chart(ctx, {

```
type: "line",

data: {

    labels: timeLabels,

    datasets: [

        {
            label: "Temperature (°C)",
            data: temperatureData,
            borderWidth: 2,
            tension: 0.3
        },

        {
            label: "Humidity (%)",
            data: humidityData,
            borderWidth: 2,
            tension: 0.3
        }

    ]

},

options: {

    responsive: true,

    maintainAspectRatio: false,

    scales: {

        y: {
            beginAtZero: false
        }

    }

}
```

});

// Generate demo sensor values
function updateDemoData() {

```
const temperature =
    (27 + Math.random() * 4).toFixed(1);

const humidity =
    (55 + Math.random() * 15).toFixed(1);

const mq7 =
    Math.floor(100 + Math.random() * 100);

const mq135 =
    Math.floor(300 + Math.random() * 200);


// Display values

temperatureElement.textContent = temperature;

humidityElement.textContent = humidity;

mq7Element.textContent = mq7;

mq135Element.textContent = mq135;


// Device online

connectionStatus.textContent =
    "🟢 Device Online";

connectionStatus.className =
    "status online";


// Current time

const now = new Date();

lastUpdate.textContent =
    now.toLocaleTimeString();


// Add chart data

timeLabels.push(
    now.toLocaleTimeString()
);

temperatureData.push(
    Number(temperature)
);

humidityData.push(
    Number(humidity)
);


// Keep only last 20 values

if (timeLabels.length > 20) {

    timeLabels.shift();
    temperatureData.shift();
    humidityData.shift();

}


sensorChart.update();
```

}

// Update every 2 seconds

setInterval(updateDemoData, 2000);

// Start immediately

updateDemoData();
