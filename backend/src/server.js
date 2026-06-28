require('dotenv').config();
const express = require('express');
const cors = require('cors');
const apiRoutes = require('./routes/api');

const app = express();

app.use(cors());
app.use(express.json());

// Montagem dos Endpoints base da API
app.use('/api', apiRoutes);

app.get('/', (req, res) => {
  res.status(200).json({ api: "Rent-a-Bike API Gateway", status: "Online" });
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`🚀 Servidor central ativo na porta http://localhost:${PORT}`);
});