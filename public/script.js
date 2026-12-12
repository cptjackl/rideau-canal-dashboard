const statusElement = document.querySelector("#connection-status");
const updateElement = document.querySelector("#latest-update");

const $locations = {
  "dows-lake": document.querySelector("#dows-lake"),
  "fifth-avenue": document.querySelector("#fifth-avenue"),
  "nac": document.querySelector("#nac"),
};

function updateLocationSummary(location, summary) {
    const $badge = $locations[location].querySelector(".badge");
    const $summary = $locations[location].querySelector(".summary");
  
    if (!$locations[location]) return;
  
  switch (summary.safety_status) {
    case "safe":
      $locations[location].classList.remove("bg-danger");
      $locations[location].classList.add("bg-success");
      break;
    case "unsafe":
      $locations[location].classList.remove("bg-success");
      $locations[location].classList.add("bg-danger");
      break;
    default:
      $locations[location].classList.remove("bg-success", "bg-danger");
  }
  
  $summary.innerHTML = `
    <p class="value" id="${location}-safety"> Safety Status: ${summary.safety_status ?? "Waiting"}</p>
    <p class="value" id="${location}-thickness"> Ice Thickness: ${summary.avg_ice_thickness ?? "Waiting"}</p>
    <p class="value" id="${location}-surface"> Surface Temperature: ${summary.avg_surface_temperature ?? "Waiting"}</p>
    <p class="value" id="${location}-temperature"> External Temperature: ${summary.avg_external_temperature ?? "Waiting"}</p>
    <p class="value" id="${location}-snow"> Snow Accumulation: ${summary.max_snow_accumulation ?? "Waiting"}</p>
    <p class="value" id="${location}-count"> Reading Count: ${summary.reading_count ?? "Waiting"}</p>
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

    statusElement.textContent = "Connected";
    updateElement.textContent = new Date(firstReading._ts * 1000).toLocaleTimeString();

    console.log(firstReading, secondReading, thirdReading);

    updateLocationSummary("dows-lake", firstReading);
    updateLocationSummary("fifth-avenue", secondReading);
    updateLocationSummary("nac", thirdReading);

  } catch (error) {
    console.error(error);
    statusElement.textContent = "Unavailable";
  }
}

refreshDashboard();
setInterval(refreshDashboard, 30000);