const Log = require("./logging_middleware/log");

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
# Stage 1

## APIs

### GET /notifications
Response:
{
  id,
  type,
  message,
  timestamp
}

### POST /notifications/read
Body:
{
  notificationId
}

---

# Stage 2

## DB: PostgreSQL

Table:
notifications(id, userId, type, message, isRead, createdAt)

---

# Stage 3

Problem:
- Query slow due to no index

Fix:
CREATE INDEX idx_user_read ON notifications(studentID, isRead);

---

# Stage 4

Solution:
- Use caching (Redis)
- Pagination

---

# Stage 5

Problem:
- Email failure breaks flow

Fix:
- Use queue (Kafka)
- Retry mechanism

---

# Stage 6

Approach:
- Sort by (impact weight + recency)
- Return top 10