1. # Rideau Canal Sensor Dashboard

A Node.js and Express dashboard for monitoring ice and weather conditions at Dow's Lake, Fifth Avenue, and the NAC along the Rideau Canal.

## Overview

The dashboard combines the latest sensor summaries stored in Azure Cosmos DB with hourly historical aggregations stored in Azure Blob Storage. It presents each location's current safety status and readings, then displays trends for the previous hour in Chart.js charts.

### Technologies

- Node.js and Express
- Azure Cosmos DB
- Azure Blob Storage
- HTML, CSS, Bootstrap 5, and JavaScript
- Chart.js
- `dotenv`

## Prerequisites

- Node.js 18 or later
- npm
- An Azure Cosmos DB account and database/container
- An Azure Storage account and blob container
- An Azure subscription for portal deployment

## Installation

1. Clone the repository and open it in a terminal:

   ```bash
   git clone <repository-url>
   cd rideau-canal-dashboard
   ```

2. Install dependencies:

   ```bash
   npm install
   ```

3. Create a `.env` file in the project root:

   ```env
   PORT=3001
   COSMOS_CONNECTION_STRING=<cosmos-db-primary-or-secondary-connection-string>
   COSMOS_DATABASE=<cosmos-database-name>
   COSMOS_CONTAINER=<cosmos-container-name>
   AZURE_STORAGE_CONNECTION_STRING=<storage-account-connection-string>
   AZURE_STORAGE_CONTAINER_NAME=<blob-container-name>
   ```

4. Start the server:

   ```bash
   npm start
   ```

5. Open `http://localhost:3001` in a browser.

For automatic restarts while developing:

```bash
npm run dev
```

## Configuration

| Variable | Purpose |
| --- | --- |
| `PORT` | Local HTTP port. Defaults to `3001`. Azure App Service supplies this value automatically. |
| `COSMOS_CONNECTION_STRING` | Connection string for the Azure Cosmos DB account. |
| `COSMOS_DATABASE` | Database containing the sensor readings. |
| `COSMOS_CONTAINER` | Container containing the latest sensor readings. |
| `AZURE_STORAGE_CONNECTION_STRING` | Azure Storage account connection string. |
| `AZURE_STORAGE_CONTAINER_NAME` | Blob container containing the `aggregations/YYYY-MM-DD/HH-MM/` output files. |

The Cosmos container is queried for the latest three readings. The dashboard assigns these results in descending `_ts` order to Dow's Lake, Fifth Avenue, and the NAC. Historical aggregation blobs are scanned for the most recent hour.

## API Endpoints

### `GET /api/readings`

Returns the three latest sensor summaries from Cosmos DB. Results are ordered by descending Cosmos `_ts`.

Example request:

```bash
curl http://localhost:3001/api/readings
```

Example response:

```json
[
  {
    "location": "Dow's Lake",
    "safety_status": "Safe",
    "avg_ice_thickness": 28.5,
    "avg_surface_temperature": -4.2,
    "avg_external_temperature": -7.1,
    "max_snow_accumulation": 4,
    "reading_count": 12,
    "_ts": 1765575720
  }
]
```

Possible safety status values are `Safe`, `Caution`, and `Unsafe`.

If Cosmos DB cannot be queried, the endpoint responds with HTTP `500`:

```json
{
  "error": "Unable to read dashboard data"
}
```

### `GET /api/historical-data`

Reads newline-delimited JSON aggregation records from Azure Blob Storage for the previous hour. The response is sorted by `window_end` ascending.

Example request:

```bash
curl http://localhost:3001/api/historical-data
```

Example response:

```json
[
  {
    "location": "Dow's Lake",
    "window_end": "2026-12-12T18:30:00Z",
    "avg_ice_thickness": 27.8,
    "avg_surface_temperature": -3.9,
    "avg_external_temperature": -6.8,
    "max_snow_accumulation": 5,
    "reading_count": 12,
    "safety_status": "Safe"
  }
]
```

If Blob Storage cannot be read or an aggregation file cannot be processed, the endpoint responds with HTTP `500`:

```json
{
  "error": "Unable to load storage aggregations"
}
```

## Dashboard Features

- **Real-time refresh:** The dashboard requests new sensor and historical data every 30 seconds.
- **Current location summaries:** Displays average ice thickness, surface temperature, external temperature, snow accumulation, and reading count for each location.
- **Safety indicators:** Green indicates `Safe`, yellow indicates `Caution`, and red indicates `Unsafe`.
- **Connection status:** Shows `Connected` after a successful refresh or `Unavailable` after an API failure.
- **Historical charts:** Chart.js line charts show ice thickness and snow accumulation on one axis and temperatures on another.
- **Accessible updates:** Status and summary regions are updated with live-region and busy-state attributes.
- **Responsive layout:** Bootstrap and CSS grid keep location cards and charts usable on desktop and mobile screens.

## Deployment to Azure App Service

Deploy and configure the dashboard in the Azure portal.

1. **Create a resource group**

   - Open the [Azure portal](https://portal.azure.com).
   - Search for **Resource groups** and select **Create**.
   - Enter a resource group name, such as `rideau-dashboard-rg`.
   - Select a region close to your users, such as `Canada Central`.
   - Select **Review + create**, then **Create**.

2. **Create the Cosmos DB account**

   - In the resource group, select **Create**.
   - Search for **Azure Cosmos DB** and select **Create** under **Azure Cosmos DB for NoSQL**.
   - Choose the subscription and resource group.
   - Enter a globally unique account name.
   - Select an appropriate location and capacity mode.
   - Select **Review + create**, then **Create**.
   - When deployment finishes, open **Data Explorer** and create a database and container for the sensor readings.
   - Open **Keys** and copy the **Primary or Secondary Connection String** for use as `COSMOS_CONNECTION_STRING`.

3. **Create the Storage account**

   - In the resource group, select **Create**.
   - Search for **Storage account** and select **Create**.
   - Choose the subscription and resource group.
   - Enter a globally unique storage account name.
   - Select a region and keep the default performance and redundancy settings unless your requirements differ.
   - Select **Review + create**, then **Create**.
   - Open the new storage account, select **Containers** under **Data storage**, and create the blob container used for aggregation files.
   - Open **Access keys** and copy the storage account connection string for use as `AZURE_STORAGE_CONNECTION_STRING`.

4. **Create the App Service app**

   - In the resource group, select **Create**.
   - Search for **Web App** and select **Create**.
   - Choose the subscription and resource group.
   - Enter a globally unique app name.
   - Set **Publish** to **Code** and **Runtime stack** to a supported Node.js LTS release.
   - Select an operating system and region.
   - Choose or create a Linux App Service plan.
   - Select **Review + create**, then **Create**.

5. **Configure application settings**

   - Open the web app.
   - Under **Settings**, select **Environment variables**.
   - Add the following application settings:

   | Name | Value |
   | --- | --- |
   | `COSMOS_CONNECTION_STRING` | Cosmos DB account connection string |
   | `COSMOS_DATABASE` | Cosmos DB database name |
   | `COSMOS_CONTAINER` | Cosmos DB container name |
   | `AZURE_STORAGE_CONNECTION_STRING` | Storage account connection string |
   | `AZURE_STORAGE_CONTAINER_NAME` | Storage blob container name |

   - Apply the settings and allow the app to restart.

6. **Configure the startup command**

   - In the web app, open **Settings** > **Configuration**.
   - Open the **General settings** tab.
   - Set **Startup Command** to:

     ```bash
     npm start
     ```

   - Select **Save**.

7. **Deploy the source code**

   - In the web app, open **Deployment** > **Deployment Center**.
   - Set the source to **GitHub**.
   - Select **Authorize** and sign in to GitHub if prompted.
   - Select the repository containing the dashboard.
   - Select the organization, repository, and production branch.
   - Select **GitHub Actions** as the build provider if prompted.
   - Keep the workflow option enabled so Azure creates a deployment workflow in the repository.
   - Select **Save**.
   - Open the repository on GitHub and select **Actions**.
   - Open the most recent workflow run and confirm that the build and deployment jobs complete successfully.
   - Subsequent pushes to the selected branch automatically trigger a new deployment.

8. **Open the dashboard**

   - In the web app **Overview** page, select **Browse**.
   - The app is typically available at `https://<app-name>.azurewebsites.net`.

Keep database and storage credentials in App Service application settings rather than source control. For production deployments, restrict public access and consider using managed identities or Azure Key Vault where appropriate.

## Troubleshooting

### Dashboard shows `Unavailable`

- Confirm that the Express server is running.
- Check the server logs for the Cosmos DB or Blob Storage error.
- Verify all environment variables in `.env` or App Service application settings.
- Confirm that the local IP or App Service networking rules allow access to the Azure resources.

### `/api/readings` returns HTTP 500

- Verify `COSMOS_CONNECTION_STRING`, `COSMOS_DATABASE`, and `COSMOS_CONTAINER`.
- Confirm that the Cosmos container exists and contains sensor documents.
- Check that the Cosmos account connection string and network rules are valid.

### `/api/historical-data` returns HTTP 500 or an empty chart

- Verify `AZURE_STORAGE_CONNECTION_STRING` and `AZURE_STORAGE_CONTAINER_NAME`.
- Confirm that aggregation blobs follow the `aggregations/YYYY-MM-DD/HH-MM/` path pattern.
- Verify that blobs contain newline-delimited JSON and that `window_end` is a valid date.
- If the pipeline has been idle, no records may exist for the previous hour.

### The server will not start

- Run `npm install` again.
- Confirm that Node.js 18 or later is installed.
- Check whether another process is already using port `3001`, or set a different `PORT`.
- Run `npm start` and inspect the complete startup output.