const statusElement = document.querySelector("#connection-status");
const updateElement = document.querySelector("#latest-update");

const $locations = {
  "dows-lake": document.querySelector("#dows-lake"),
  "fifth-avenue": document.querySelector("#fifth-avenue"),
  "nac": document.querySelector("#nac"),
};

const dowslakechart = new Chart(
  document.querySelector("#dows-lake-chart"),
  {
    type: "line",
    data: {
      labels: [],
      datasets: [
        {
          label: "Average Ice Thickness",
          data: [],
          borderColor: "#0d6efd",
          backgroundColor: "rgba(13, 110, 253, 0.15)",
          yAxisID: "thickness",
          tension: 0.2,
        },
        {
          label: "Average Surface Temperature",
          data: [],
          borderColor: "#dc3545",
          backgroundColor: "rgba(220, 53, 69, 0.15)",
          yAxisID: "temperature",
          tension: 0.2,
        },
        {
          label: "Average External Temperature",
          data: [],
          borderColor: "#fd7e14",
          backgroundColor: "rgba(253, 126, 20, 0.15)",
          yAxisID: "temperature",
          tension: 0.2,
        },
        {
          label: "Maximum Snow Accumulation",
          data: [],
          borderColor: "#198754",
          backgroundColor: "rgba(25, 135, 84, 0.15)",
          yAxisID: "thickness",
          tension: 0.2,
        },
      ],
    },
    options: {
      responsive: true,
      maintainAspectRatio: false,
      interaction: {
        mode: "index",
        intersect: false,
      },
      scales: {
        x: {
          title: {
            display: true,
            text: "Time",
          },
        },
        temperature: {
          type: "linear",
          position: "left",
          title: {
            display: true,
            text: "Temperature (\u00b0C)",
          },
        },
        thickness: {
          type: "linear",
          position: "right",
          beginAtZero: true,
          title: {
            display: true,
            text: "Thickness / Snow",
          },
          grid: {
            drawOnChartArea: false,
          },
        },
      },
    },
  },
);

function updateLocationSummary(location, summary) {
    $locations[location].setAttribute("aria-busy", "true");
    const $badge = $locations[location].querySelector(".badge");
    const $summary = $locations[location].querySelector(".summary");

    switch (summary.safety_status) {
        case "Safe":
            $badge.classList.remove("bg-danger", "bg-warning");
            $badge.classList.add("bg-success");
            break;
        case "Caution":
            $badge.classList.remove("bg-success", "bg-danger");
            $badge.classList.add("bg-warning");
            break;
        case "Unsafe":
            $badge.classList.remove("bg-success", "bg-warning");
            $badge.classList.add("bg-danger");
            break;
        default:
            $badge.classList.remove("bg-success", "bg-danger", "bg-warning");
    }
    $badge.textContent = summary.safety_status ?? "Waiting";
  
    $summary.innerHTML = `
        <p class="value" id="${location}-thickness"> Ice Thickness: ${summary.avg_ice_thickness ?? "Waiting"}</p>
        <p class="value" id="${location}-surface"> Surface Temperature: ${summary.avg_surface_temperature ?? "Waiting"}</p>
        <p class="value" id="${location}-temperature"> External Temperature: ${summary.avg_external_temperature ?? "Waiting"}</p>
        <p class="value" id="${location}-snow"> Snow Accumulation: ${summary.max_snow_accumulation ?? "Waiting"}</p>
        <p class="value" id="${location}-count"> Reading Count: ${summary.reading_count ?? "Waiting"}</p>
    `;
    $locations[location].setAttribute("aria-busy", "false");
}

async function getHistoricalData() {
  const response = await fetch("/api/historical-data");

  if (!response.ok) {
    throw new Error(`Request failed: ${response.status}`);
  }

  const readings = await response.json();

  const dowLakeReadings = readings
    .filter((reading) => reading.location === "Dow's Lake")
    .sort((a, b) =>
      new Date(a.window_end) - new Date(b.window_end),
    );
  
    dowslakechart.data.labels = dowLakeReadings.map((reading) =>
        new Date(reading.window_end).toLocaleTimeString([], {
            hour: "2-digit",
            minute: "2-digit",
        }),
        );

        dowslakechart.data.datasets[0].data = dowLakeReadings.map(
        (reading) => reading.avg_ice_thickness,
        );

        dowslakechart.data.datasets[1].data = dowLakeReadings.map(
        (reading) => reading.avg_surface_temperature,
        );

        dowslakechart.data.datasets[2].data = dowLakeReadings.map(
        (reading) => reading.avg_external_temperature,
        );

        dowslakechart.data.datasets[3].data = dowLakeReadings.map(
        (reading) => reading.max_snow_accumulation,
        );

        dowslakechart.update();
}


async function refreshDashboard() {
    const chartData = await getHistoricalData();
    try {
        const response = await fetch("/api/readings", {
        headers: { Accept: "application/json" },
        });

        if (!response.ok) {
        throw new Error(`Request failed: ${response.status}`);
        }

        const readings = await response.json();
        const [firstReading, secondReading, thirdReading] = readings;

        statusElement.textContent = "Connected";
        updateElement.textContent = new Date(firstReading._ts * 1000).toLocaleTimeString();

        updateLocationSummary("dows-lake", firstReading);
        updateLocationSummary("fifth-avenue", secondReading);
        updateLocationSummary("nac", thirdReading);

        dowslakechart.data.datasets[0].data = [
            firstReading.avg_ice_thickness,
            secondReading.avg_ice_thickness,
            thirdReading.avg_ice_thickness,
        ];
        dowslakechart.update();

    } catch (error) {
        console.error(error);
        statusElement.textContent = "Unavailable";
    }
}

refreshDashboard();
setInterval(refreshDashboard, 30000);