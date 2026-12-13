# Building a Real-Time Rideau Canal Sensor Dashboard

I want to show off a bit of fun design work I did for my my final project in real-time remode data class. I built a system to simulate sensor readings for monitoring the Reideay Canal Ice conditions and  process the data in the cloud to be used by a responsive web dashboard.

The dashboard I built shows the following information for each 3 locations along the Rideau Canal:
- Ice thickness
- Surface temperature
- External temperature
- Snow accumulation
- Reading counts
- Overall safety status: **Safe**, **Caution**, or **Unsafe**

The dashboard refreshes every 30 seconds to check for update from the data stream. It presents aggregated data and safety conditions on dynamic event cards and shows the latest hour of data trends through dynamic Chart.js charts. This gives users both a current snapshot and a quick view of how conditions are changing at all three locations.

The data flow begins with a Python script that generates sensor data and sends it to Azure IoT Hub. An Azure Stream Analytics (ASA) job processes those incoming readings, performs the required aggregation, and stores the results in Azure Cosmos DB. 

The dashboard is built with Node.js and Express and reads both current summaries and historical aggregation records from Cosmos DB through API endpoints.

As an addtional exercise I decided to focus on accessibility functionality for the dashboard. The project only required the location cards and charts, but I wasnted to create a opprotunity to show off some of the accesible design principles covered in my other classes, so after the project was complete I implemented several enhancements to improve the overall accessibility of the dashboard.

- Meaningful semantic headings, landmarks, and page structure
- Descriptive labels for the historical charts
- Native `<details>` and `<summary>` disclosures for the historical data
- Accessible historical data tables with captions, column headers, row headers, and units
- Table containers that can scroll horizontally only at narrow widths to avoid reflow issues
- Distinct chart line patterns and point styles so series are not distinguished by color alone
- Text-based safety statuses such as **Safe**, **Caution**, and **Unsafe**
- A dedicated, visually hidden live region for concise status announcements
- Live announcements that occur only when meaningful status information changes

Building the dashboard and system gave me experience across cloud ingestion, data processing, database querying, backend APIs, responsive frontend development, chart visualization, and deployment. It was also a reminder that accessibility is not just a final checklist item—it should shape design decisions throughout a project.



