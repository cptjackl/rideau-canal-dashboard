import express from "express";
import dotenv from "dotenv";
import { CosmosClient } from "@azure/cosmos";

dotenv.config();

const app = express();
const port = process.env.PORT || 3001;

const client = new CosmosClient(process.env.COSMOS_CONNECTION_STRING);
const database = client.database(process.env.COSMOS_DATABASE);
const container = database.container(process.env.COSMOS_CONTAINER);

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
    const { resources: newestReadings } = await container.items
      .query({
        query: `
          SELECT TOP 1 c.window_end
          FROM c
          WHERE IS_DEFINED(c.window_end)
          ORDER BY c.window_end DESC
        `,
      })
      .fetchAll();

    const newestWindowEnd = newestReadings[0]?.window_end;
    if (!newestWindowEnd) {
      return res.json([]);
    }

    const newestTimestamp = new Date(newestWindowEnd);
    if (Number.isNaN(newestTimestamp.getTime())) {
      throw new Error(`Invalid newest window_end: ${newestWindowEnd}`);
    }

    const cutoff = new Date(
      newestTimestamp.getTime() - 60 * 60 * 1000,
    ).toISOString();

    const { resources } = await container.items
      .query({
        query: `
          SELECT *
          FROM c
          WHERE c.window_end >= @cutoff
            AND c.window_end <= @newest
          ORDER BY c.window_end ASC
        `,
        parameters: [
          { name: "@cutoff", value: cutoff },
          { name: "@newest", value: newestTimestamp.toISOString() },
        ],
      })
      .fetchAll();

    res.json(resources);
  } catch (error) {
    console.error("Cosmos DB historical query failed:", error);
    res.status(500).json({ error: "Unable to read historical data" });
  }
});