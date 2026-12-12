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