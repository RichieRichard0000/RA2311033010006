const express = require("express");
const app = express();

const Log = require("./logging_middleware/log");

app.use(express.json());

app.get("/", (req, res) => {
  res.send("Backend running");
});

app.get("/test-log", async (req, res) => {
  await Log(
    "backend",
    "error",
    "handler",
    "test log message",
    "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJNYXBDbGFpbXMiOnsiYXVkIjoiaHR0cDovLzIwLjI0NC41Ni4xNDQvZXZhbHVhdGlvbi1zZXJ2aWNlIiwiZW1haWwiOiJkYjU0MzZAc3JtaXN0LmVkdS5pbiIsImV4cCI6MTc3NzY5ODgzOCwiaWF0IjoxNzc3Njk3OTM4LCJpc3MiOiJBZmZvcmQgTWVkaWNhbCBUZWNobm9sb2dpZXMgUHJpdmF0ZSBMaW1pdGVkIiwianRpIjoiZTFlYWVjNzQtZjY5MS00NTdkLWEwYTQtY2I4OGRkMTQxZjVmIiwibG9jYWxlIjoiZW4tSU4iLCJuYW1lIjoiZGV2YW5zaCBiYXJhbndhbCIsInN1YiI6ImQzMGYzNDU2LWFhZmQtNDcwYy04NGFjLWYzYzE4YmM1Yzg5NCJ9LCJlbWFpbCI6ImRiNTQzNkBzcm1pc3QuZWR1LmluIiwibmFtZSI6ImRldmFuc2ggYmFyYW53YWwiLCJyb2xsTm8iOiJyYTIzMTEwMzMwMTAwMDYiLCJhY2Nlc3NDb2RlIjoiUWticHhIIiwiY2xpZW50SUQiOiJkMzBmMzQ1Ni1hYWZkLTQ3MGMtODRhYy1mM2MxOGJjNWM4OTQiLCJjbGllbnRTZWNyZXQiOiJKcEdTalZKd1hqTUFjanZWIn0.u_S8EoKcVFSxwRfKL6-8Whkz8JUqGyrLrG5HShs0lsY"
  );

  res.send("Log sent");
});

app.listen(3000, () => {
  console.log("Server running on port 3000");
});
const runScheduler = require("./vehicle_maintenance_scheduler");

app.get("/run-scheduler", async (req, res) => {
  await runScheduler();
  res.send("Scheduler executed");
});