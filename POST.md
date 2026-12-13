# Building a Real-Time Rideau Canal Sensor Dashboard

I recently built a dashboard that makes changing Rideau Canal conditions easier to understand for Dow's Lake, Fifth Avenue, and the National Arts Centre (NAC).

The goal of the project was to turn simulated sensor readings into actionable information. The dashboard displays:

- Ice thickness
- Surface temperature
- External temperature
- Snow accumulation
- Reading counts
- Overall safety status: **Safe**, **Caution**, or **Unsafe**

It also refreshes every 30 seconds and presents the latest hour of historical trends through interactive Chart.js charts. This gives users both a current snapshot and a quick view of how conditions are changing at all three locations.

The data flow begins with a Python script that generates sensor data and sends it to Azure IoT Hub. An Azure Stream Analytics (ASA) job processes those incoming readings, performs the required aggregation, and stores the resulting records in Azure Cosmos DB. The dashboard is built with Node.js and Express and reads both current summaries and historical aggregation records from Cosmos DB through API endpoints.

The main cloud services in the solution are:

- **Azure IoT Hub** for receiving sensor telemetry
- **Azure Stream Analytics** for processing and aggregating incoming data
- **Azure Cosmos DB** for storing the processed readings
- **Azure App Service** for hosting the Node.js and Express dashboard

Together, these services create a complete pipeline from generated sensor data to an accessible, responsive web dashboard.

The project did not require me to implement every accessibility feature as part of the original assignment, but making the dashboard accessible became an interesting personal challenge. My positive experience in an accessibility class motivated me to go beyond the basic requirements and consider how people using screen readers, keyboard navigation, low-vision displays, and narrow screens would interact with the site.

I added the following improvements:

- Meaningful semantic headings, landmarks, and page structure
- Descriptive labels for the historical charts
- Native `<details>` and `<summary>` disclosures for the historical data
- Accessible historical data tables with captions, column headers, row headers, and units
- Table containers that can scroll horizontally only at narrow widths
- Distinct chart line patterns and point styles so series are not distinguished by color alone
- Text-based safety statuses such as **Safe**, **Caution**, and **Unsafe**
- Improved badge text contrast
- A dedicated, visually hidden live region for concise status announcements
- Live announcements that occur only when meaningful status information changes
- Suppression of repeated connection announcements and repeated card announcements

Building the dashboard gave me experience across cloud ingestion, data processing, database querying, backend APIs, responsive frontend development, chart visualization, and deployment. It was also a reminder that accessibility is not just a final checklist item—it should shape design decisions throughout a project.

I am proud of the complete end-to-end solution and of the opportunity to turn an assignment into a challenge that addresses real users and real usage contexts.