const fs = require('fs');
const path = require('path');
const dataPath = path.join(__dirname, '..', 'data', 'habitaciones.json');

function leerHabitaciones() {
  try {
    const raw = fs.readFileSync(dataPath, 'utf8');
    return JSON.parse(raw);
  } catch (e) {
    return [];
  }
}

function guardarHabitaciones(arr) {
  fs.writeFileSync(dataPath, JSON.stringify(arr, null, 2), 'utf8');
}

module.exports = {
  index(req, res) {
    const habitaciones = leerHabitaciones();
    res.render('index15', { habitaciones });
  },

  createForm(req, res) {
    res.render('create15');
  },

  create(req, res) {
    const { id, noHabitacion } = req.body;
    if (!id || !noHabitacion) {
      return res.status(400).send('Faltan campos: id y noHabitacion');
    }

    const habitaciones = leerHabitaciones();
    if (habitaciones.find(h => String(h.id) === String(id))) {
      return res.status(409).send('Ya existe una habitación con ese id');
    }

    habitaciones.push({ id, noHabitacion });
    guardarHabitaciones(habitaciones);
    return res.redirect('/');
  },

  show(req, res) {
    const id = req.params.id || req.query.id;
    const habitaciones = leerHabitaciones();

    if (!id) {
      return res.render('show15', { habitacion: null, id: null });
    }
    const habitacion = habitaciones.find(h => String(h.id) === String(id));
    return res.render('show15', { habitacion: habitacion || null, id });
  }
};