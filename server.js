const express = require('express');
const cors = require('cors');
const app = express();
app.use(cors());
app.use(express.json());

app.post('/auth/login', (req, res) => {
  const { national_id } = req.body;
  return res.json({
    success: true,
    token: "MOCK_TOKEN_123",
    name: "مستخدم تجريبي",
    national_id
  });
});

app.get('/agencies', (req, res) => {
  res.json([
    {
      id: 1,
      title: "وكالة عامة",
      issuer: "ناجز",
      status: "سارية",
      expires_at: "2026-12-31",
      permissions: ["استخراج مستندات", "مراجعة جهات حكومية"]
    }
  ]);
});

app.post('/agency/use', (req, res) => {
  const { agency_id, operation } = req.body;
  res.json({
    success: true,
    message: "تم تسجيل العملية بنجاح.",
    agency_id,
    operation,
    timestamp: new Date().toISOString()
  });
});

app.get('/logs', (req, res) => {
  res.json([
    {
      id: 1,
      agency_id: 1,
      operation: "استخدام الوكالة في ناجز",
      timestamp: "2025-02-15T12:30:00",
      details: "تم استخراج مستند رسمي"
    }
  ]);
});

app.listen(3000, () => {
  console.log("Mock API running on http://localhost:3000");
});