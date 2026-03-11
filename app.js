// E5-M7 Ejercicio - CRUD con Sequelize
const sequelize = require('./database');
const Producto = require('./models/Producto');


const ejecutarCRUD = async () => {

  try {

    // sincronizar base de datos
    await sequelize.sync();
    console.log("Tabla sincronizada");

    // -------------------
    // CREAR PRODUCTO
    // -------------------
    const nuevoProducto = await Producto.create({
      nombre: "Laptop",
      precio: 1200.50
    });

    console.log("Producto creado:", nuevoProducto.toJSON());


    // -------------------
    // LEER TODOS
    // -------------------
    const productos = await Producto.findAll();
    console.log("Todos los productos:", productos.map(p => p.toJSON()));


    // -------------------
    // LEER POR ID
    // -------------------
    const producto = await Producto.findByPk(1);

    if (producto) {
      console.log("Producto ID 1:", producto.toJSON());
    } else {
      console.log("Producto no encontrado");
    }

    // -------------------
    // ACTUALIZAR
    // -------------------
    await Producto.update(
      { precio: 1150 },
      { where: { id: 1 } }
    );

    console.log("Producto actualizado");


    // -------------------
    // ELIMINAR
    // -------------------
    await Producto.destroy({
      where: { id: 1 }
    });

    console.log("Producto eliminado");

    // cerrar conexión
    await sequelize.close();

  } catch (error) {

    console.error("Error en el CRUD:", error);

  }

};

ejecutarCRUD();