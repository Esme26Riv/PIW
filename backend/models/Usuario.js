const mongoose = require('mongoose');
const usuarioSchema = new mongoose.Schema({
    nombre: String,
    email: String,
    telefono: String,
    password: { type: String, select: false } // select: false oculta la pass en consultas
});
module.exports = mongoose.model('Usuario', usuarioSchema);