const axios = require("axios");
const getToken = require("../auth");
const Log = require("../logging_middleware/log");
const knapsack = require("./solver");

const BASE_URL = "http://20.207.122.201/evaluation-service";

async function runScheduler() {
  try {
    const token = await getToken();

    const depotsRes = await axios.get(`${BASE_URL}/depots`, {
      headers: { Authorization: `Bearer ${token}` },
    });

    const vehiclesRes = await axios.get(`${BASE_URL}/vehicles`, {
      headers: { Authorization: `Bearer ${token}` },
    });

    const depots = depotsRes.data.depots;
    const vehicles = vehiclesRes.data.vehicles;

    for (let depot of depots) {
      const maxHours = depot.MechanicHours;

      const result = knapsack(vehicles, maxHours);

      await Log(
        "backend",
        "info",
        "service",
        `Depot ${depot.ID} → Impact ${result.maxImpact}`
      );

      console.log({
        depot: depot.ID,
        maxImpact: result.maxImpact,
        tasks: result.selectedTasks,
      });
    }
  } catch (err) {
    await Log("backend", "error", "service", "Scheduler failed");
    console.error(err.message);
  }
}

module.exports = runScheduler;