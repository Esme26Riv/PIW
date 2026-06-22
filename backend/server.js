// 1. Cargar dotenv ANTES de cualquier otra cosa
require('dotenv').config(); 

const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const Usuario = require('./models/Usuario');

const app = express();

// Middlewares
app.use(cors());
app.use(express.json());

// Verifica si la variable se carga en la consola
console.log("Valor de la URI:", process.env.MONGO_URI); 

// Comenta la línea del proceso y pon la URI directamente
const uri = process.env.MONGO_URI;
//const uri = "mongodb+srv://26privera:upG8hfIsvTESoCEK@cluster0.ls57d.mongodb.net/contactoDB?retryWrites=true&w=majority&appName=Cluster0";

// 3. Conexión a MongoDB
mongoose.connect(uri)
  .then(() => {
      console.log('✅ Conectado exitosamente a MongoDB');
  })
  .catch((err) => {
      console.error('❌ Error de conexión a MongoDB:', err.message);
  });

app.get('/', (req, res) => {
    res.send('Servidor del backend funcionando correctamente');
});

const PORT = 3000;
app.listen(PORT, () => {
    console.log(`🚀 Servidor ejecutándose en el puerto ${PORT}`);
});