import express from "express";
import dotenv from "dotenv";
import { CosmosClient } from "@azure/cosmos";
import { BlobServiceClient } from "@azure/storage-blob";

dotenv.config();

const app = express();
const port = process.env.PORT || 3001;

const client = new CosmosClient(process.env.COSMOS_CONNECTION_STRING);
const database = client.database(process.env.COSMOS_DATABASE);
const container = database.container(process.env.COSMOS_CONTAINER);

const blobServiceClient = BlobServiceClient.fromConnectionString(
  process.env.AZURE_STORAGE_CONNECTION_STRING,
);

app.use(express.json());
app.use(express.static("public"));

app.listen(port, () => {
  console.log(`Server running at http://localhost:${port}`);
});

app.get("/api/readings", async (req, res) => {
  try {
    const { resources } = await container.items
      .query("SELECT TOP 3 * FROM c ORDER BY c._ts DESC")
      .fetchAll();

    res.json(resources);
  } catch (error) {
    console.error("Cosmos DB query failed:", error);
    res.status(500).json({ error: "Unable to read dashboard data" });
  }
});


app.get("/api/historical-data", async (req, res) => {
  try {
    const containerClient = blobServiceClient.getContainerClient(
      process.env.AZURE_STORAGE_CONTAINER_NAME,
    );

    const cutoff = new Date(Date.now() - 60 * 60 * 1000);
    const datePrefixes = new Set([
      cutoff.toISOString().slice(0, 10),
      new Date().toISOString().slice(0, 10),
    ]);

    const records = [];

    for (const date of datePrefixes) {
      const prefix = `aggregations/${date}/`;

      for await (const blob of containerClient.listBlobsFlat({ prefix })) {
        const match = blob.name.match(
          /aggregations\/(\d{4}-\d{2}-\d{2})\/(\d{2})-(\d{2})\//,
        );
        
        if (!match) continue;

        const [, datePart, hour, minute] = match;
        const timestamp = new Date(`${datePart}T${hour}:${minute}:00Z`);

        if (timestamp < cutoff || timestamp > new Date()) continue;

        const blobClient = containerClient.getBlockBlobClient(blob.name);
        const response = await blobClient.download();
        const chunks = [];

        for await (const chunk of response.readableStreamBody) {
          chunks.push(Buffer.isBuffer(chunk) ? chunk : Buffer.from(chunk));
        }

        const content = Buffer.concat(chunks).toString("utf8");

        if (!content.trim()) continue;
        const lines = content
          .split(/\r?\n/)
          .map((line) => line.trim())
          .filter(Boolean);

        for (const line of lines) {
          const parsed = JSON.parse(line);
          records.push(parsed);
        }
      }
    }

    records.sort((a, b) =>
      new Date(a.window_end) - new Date(b.window_end),
    );

    res.json(records);
  } catch (error) {
    console.error("Failed to load aggregation files:", error);
    res.status(500).json({ error: "Unable to load storage aggregations" });
  }
});