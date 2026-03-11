//E5-M7 Ejercicio - CRUD con Sequelize y Express 
// html experimentando con frontend y backend en el mismo proyecto

const express = require('express');
const Producto = require('./models/Producto');
const sequelize = require('./database');

const app = express();

app.use(express.json());
app.use(express.static('public'));

/* =========================
   READ - Obtener todos
========================= */
app.get('/productos', async (req, res) => {
  try {
    const productos = await Producto.findAll();
    res.json(productos);
  } catch (error) {
    res.status(500).json({ error: 'Error al obtener productos' });
  }
});

/* =========================
   READ - Obtener por ID
========================= */
app.get('/productos/:id', async (req, res) => {
  try {
    const producto = await Producto.findByPk(req.params.id);

    if (!producto) {
      return res.status(404).json({ error: 'Producto no encontrado' });
    }

    res.json(producto);
  } catch (error) {
    res.status(500).json({ error: 'Error al buscar producto' });
  }
});

/* =========================
   CREATE - Crear producto
========================= */
app.post('/productos', async (req, res) => {
  try {
    const nuevo = await Producto.create(req.body);
    res.status(201).json(nuevo);
  } catch (error) {
    res.status(400).json({ error: 'Error al crear producto' });
  }
});

/* =========================
   UPDATE - Actualizar
========================= */
app.put('/productos/:id', async (req, res) => {
  try {
    const producto = await Producto.findByPk(req.params.id);

    if (!producto) {
      return res.status(404).json({ error: 'Producto no encontrado' });
    }

    await producto.update(req.body);
    res.json(producto);

  } catch (error) {
    res.status(400).json({ error: 'Error al actualizar producto' });
  }
});

/* =========================
   DELETE - Eliminar
========================= */
app.delete('/productos/:id', async (req, res) => {
  try {
    const producto = await Producto.findByPk(req.params.id);

    if (!producto) {
      return res.status(404).json({ error: 'Producto no encontrado' });
    }

    await producto.destroy();
    res.json({ mensaje: 'Producto eliminado correctamente' });

  } catch (error) {
    res.status(500).json({ error: 'Error al eliminar producto' });
  }
});

/* =========================
   Servidor
========================= */
sequelize.sync().then(() => {
  app.listen(3000, () => {
    console.log('🚀 Servidor corriendo en http://localhost:3000');
  });
});