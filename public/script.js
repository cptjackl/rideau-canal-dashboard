const statusElement = document.querySelector("#connection-status");
const updateElement = document.querySelector("#latest-update");
const announcementElement = document.querySelector("#dashboard-announcement");
let lastDashboardAnnouncement = "";
let lastConnectionStatus = "Ready";

function updateConnectionStatus(status) {
    if (status === lastConnectionStatus) {
        return null;
    }

    statusElement.textContent = status;

    let connectionAnnouncement;
    if (status === "Unavailable") {
        connectionAnnouncement = "Dashboard connection unavailable.";
    } else if (lastConnectionStatus === "Unavailable") {
        connectionAnnouncement = "Dashboard connection restored.";
    } else {
        connectionAnnouncement = "Dashboard connection established.";
    }

    lastConnectionStatus = status;
    return connectionAnnouncement;
}

const $locations = {
    "dows-lake": document.querySelector("#dows-lake"),
    "fifth-avenue": document.querySelector("#fifth-avenue"),
    "nac": document.querySelector("#nac")
};

const $charts = {
    "dows-lake": new Chart(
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
                        borderDash: [],             // Solid
                        pointStyle: "circle",
                    },
                    {
                        label: "Average Surface Temperature",
                        data: [],
                        borderColor: "#dc3545",
                        backgroundColor: "rgba(220, 53, 69, 0.15)",
                        yAxisID: "temperature",
                        tension: 0.2,
                        borderDash: [6, 4],         // Dashed
                        pointStyle: "rect",
                    },
                    {
                        label: "Average External Temperature",
                        data: [],
                        borderColor: "#A84900",
                        backgroundColor: "rgba(253, 126, 20, 0.15)",
                        yAxisID: "temperature",
                        tension: 0.2,
                        borderDash: [2, 4],         // Dotted
                        pointStyle: "triangle",
                    },
                    {
                        label: "Maximum Snow Accumulation",
                        data: [],
                        borderColor: "#198754",
                        backgroundColor: "rgba(25, 135, 84, 0.15)",
                        yAxisID: "thickness",
                        tension: 0.2,
                        borderDash: [10, 4, 2, 4],  // Dash-dot
                        pointStyle: "rectRounded",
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
                plugins: {
                    legend: {
                        labels: {
                            usePointStyle: true,
                        },
                    },
                },
                elements: {
                    point: {
                        radius: 7,
                    },
                },
            },
        },
    ),
    "fifth-avenue": new Chart(
        document.querySelector("#fifth-avenue-chart"),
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
                        borderDash: [],             // Solid
                        pointStyle: "circle",
                    },
                    {
                        label: "Average Surface Temperature",
                        data: [],
                        borderColor: "#dc3545",
                        backgroundColor: "rgba(220, 53, 69, 0.15)",
                        yAxisID: "temperature",
                        tension: 0.2,
                        borderDash: [6, 4],         // Dashed
                        pointStyle: "rect",
                    },
                    {
                        label: "Average External Temperature",
                        data: [],
                        borderColor: "#A84900",
                        backgroundColor: "rgba(253, 126, 20, 0.15)",
                        yAxisID: "temperature",
                        tension: 0.2,
                        borderDash: [2, 4],         // Dotted
                        pointStyle: "triangle",
                    },
                    {
                        label: "Maximum Snow Accumulation",
                        data: [],
                        borderColor: "#198754",
                        backgroundColor: "rgba(25, 135, 84, 0.15)",
                        yAxisID: "thickness",
                        tension: 0.2,
                        borderDash: [10, 4, 2, 4],  // Dash-dot
                        pointStyle: "rectRounded",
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
                plugins: {
                    legend: {
                        labels: {
                            usePointStyle: true,
                        },
                    },
                },
                elements: {
                    point: {
                        radius: 7,
                    },
                },
            },
        },
    ),
    "nac": new Chart(
        document.querySelector("#nac-chart"),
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
                        borderDash: [],             // Solid
                        pointStyle: "circle"
                    },
                    {
                        label: "Average Surface Temperature",
                        data: [],
                        borderColor: "#dc3545",
                        backgroundColor: "rgba(220, 53, 69, 0.15)",
                        yAxisID: "temperature",
                        tension: 0.2,
                        borderDash: [6, 4],         // Dashed
                        pointStyle: "rect"

                    },
                    {
                        label: "Average External Temperature",
                        data: [],
                        borderColor: "#A84900",
                        backgroundColor: "rgba(253, 126, 20, 0.15)",
                        yAxisID: "temperature",
                        tension: 0.2,
                        borderDash: [2, 4],         // Dotted
                        pointStyle: "triangle"
                    },
                    {
                        label: "Maximum Snow Accumulation",
                        data: [],
                        borderColor: "#198754",
                        backgroundColor: "rgba(25, 135, 84, 0.15)",
                        yAxisID: "thickness",
                        tension: 0.2,
                        borderDash: [10, 4, 2, 4],  // Dash-dot
                        pointStyle: "rectRounded",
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
                plugins: {
                    legend: {
                        labels: {
                            usePointStyle: true,
                        },
                    },
                },
                elements: {
                    point: {
                        radius: 7,
                    },
                },
            },
        },
    )
};

$tables = {
    "dows-lake": document.getElementById("dows-lake-historical-table"),
    "fifth-avenue": document.getElementById("fifth-avenue-historical-table"),
    "nac": document.getElementById("nac-historical-table"),
};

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

    const locationReadings = {
        "dows-lake": readings
            .filter((reading) => reading.location === "Dow's Lake")
            .sort((a, b) =>
                new Date(a.window_end) - new Date(b.window_end),
            ),
        "fifth-avenue": readings
            .filter((reading) => reading.location === "Fifth Avenue")
            .sort((a, b) =>
                new Date(a.window_end) - new Date(b.window_end),
            ),
        "nac": readings
            .filter((reading) => reading.location === "NAC")
            .sort((a, b) =>
                new Date(a.window_end) - new Date(b.window_end),
            ),
    };
    return locationReadings;
}

function updateHistoricalData(chart, table, readings) {
    chart.data.labels = readings.map((reading) =>
        new Date(reading.window_end).toLocaleTimeString([], {
            hour: "2-digit",
            minute: "2-digit",
        }),
    );

    chart.data.datasets[0].data = readings.map(
        (reading) => reading.avg_ice_thickness,
    );

    chart.data.datasets[1].data = readings.map(
        (reading) => reading.avg_surface_temperature,
    );

    chart.data.datasets[2].data = readings.map(
        (reading) => reading.avg_external_temperature,
    );

    chart.data.datasets[3].data = readings.map(
        (reading) => reading.max_snow_accumulation,
    );

    chart.update();

    table.innerHTML = `
        <table class="table">
        <caption>
            ${readings[0]?.location ?? "Location"} historical readings for the past hour
        </caption>
            <thead>
                <tr>
                    <th scope="col">Time</th>
                    <th scope="col">Ice Thickness (cm)</th>
                    <th scope="col">Surface Temperature (°C)</th>
                    <th scope="col">External Temperature (°C)</th>
                    <th scope="col">Snow Accumulation (cm)</th>
                </tr>
            </thead>
            <tbody>
            
                ${readings.length === 0 ? `
                    <tr>
                        <td colspan="5">No historical readings are available.</td>
                    </tr>
                ` : readings.map(reading => `
                    <tr>
                        <th scope="row">${new Date(reading.window_end).toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" })}</th>
                        <td>${reading.avg_ice_thickness ?? "Not Available"}</td>
                        <td>${reading.avg_surface_temperature ?? "Not Available"}</td>
                        <td>${reading.avg_external_temperature ?? "Not Available"}</td>
                        <td>${reading.max_snow_accumulation ?? "Not Available"}</td>
                    </tr>
                `).join("")}
            </tbody >
        </table >
        `;
}


async function refreshDashboard() {
    try {
        const response = await fetch("/api/readings", {
            headers: { Accept: "application/json" },
        });

        if (!response.ok) {
            throw new Error(`Request failed: ${response.status}`);
        }

        const readings = await response.json();
        const [firstReading, secondReading, thirdReading] = readings;

        const connectionAnnouncement = updateConnectionStatus("Connected");
        updateElement.textContent = new Date(firstReading._ts * 1000).toLocaleTimeString();

        updateLocationSummary("dows-lake", firstReading);
        updateLocationSummary("fifth-avenue", secondReading);
        updateLocationSummary("nac", thirdReading);

        const dashboardAnnouncement =
            `${connectionAnnouncement ? `${connectionAnnouncement} ` : ""}` +
            `Dashboard updated. Dow's Lake: ${firstReading.safety_status ?? "Waiting"}; ` +
            `Fifth Avenue: ${secondReading.safety_status ?? "Waiting"}; ` +
            `NAC: ${thirdReading.safety_status ?? "Waiting"}.`;
        if (dashboardAnnouncement !== lastDashboardAnnouncement) {
            announcementElement.textContent = dashboardAnnouncement;
            lastDashboardAnnouncement = dashboardAnnouncement;
        }

        const historicalData = await getHistoricalData();
        for (const [location, chart] of Object.entries($charts)) {
            const locationReadings = historicalData[location];
            if (locationReadings) {
                updateHistoricalData(chart, $tables[location], locationReadings);
            }
        }

    } catch (error) {
        console.error(error);
        updateConnectionStatus("Unavailable");
        const dashboardAnnouncement = "Dashboard data is unavailable.";
        if (dashboardAnnouncement !== lastDashboardAnnouncement) {
            announcementElement.textContent = dashboardAnnouncement;
            lastDashboardAnnouncement = dashboardAnnouncement;
        }
    }
}

refreshDashboard();
setInterval(refreshDashboard, 30000);