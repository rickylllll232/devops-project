const cors = require('cors');
const express = require('express');
const mongoose = require('mongoose');
const foodRoutes = require('./routes/foodRoutes');

const app = express();

app.use(cors());
app.use(express.json());

// Middleware
app.use(express.json());

// Conexión a Mongo
mongoose.connect(process.env.MONGO_URI)
  .then(() => console.log('MongoDB connected'))
  .catch(err => console.log('Mongo error:', err));

// Rutas
app.use('/api/foods', foodRoutes);

// Servidor
app.listen(3000, () => {
  console.log('Servidor en puerto 3000');
});
