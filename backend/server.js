// backend/server.js
const express = require('express');
const cors = require('cors');
const doctorRoutes = require('./routes/doctors'); // ✅ fixed filename

const app = express();
app.use(cors());
app.use(express.json());

app.use('/api/doctors', doctorRoutes);

const PORT = 5000;
app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
