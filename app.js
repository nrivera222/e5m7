// app.js - E5-M7 CRUD de Productos con Sequelize
const sequelize = require('./database');
const Producto = require('./models/Producto');

async function main() {
    try {
        console.log('🚀 Iniciando CRUD de Productos con Sequelize...\n');

        // Sincronizar modelo (crea la tabla si no existe)
        await sequelize.sync({ force: false });   // force: true borra la tabla cada vez (cuidado)
        console.log('✅ Tabla "productos" sincronizada\n');

        // ==================== CREATE ====================
        console.log('📌 CREATE: Creando productos...');
        const producto1 = await Producto.create({
            nombre: 'Laptop Dell XPS',
            precio: 1299.99
        });

        const producto2 = await Producto.create({
            nombre: 'Mouse inalámbrico',
            precio: 29.50
        });

        console.log('✅ Productos creados:');
        console.table([producto1.toJSON(), producto2.toJSON()]);

        // ==================== READ ====================
        console.log('\n📌 READ: Obteniendo todos los productos...');
        const todosLosProductos = await Producto.findAll();
        console.table(todosLosProductos.map(p => p.toJSON()));

        // Buscar por ID
        const productoEncontrado = await Producto.findByPk(producto1.id);
        console.log('\n✅ Producto encontrado por ID:', productoEncontrado ? productoEncontrado.toJSON() : 'No encontrado');

        // ==================== UPDATE ====================
        console.log('\n📌 UPDATE: Actualizando precio de la Laptop...');
        await Producto.update(
            { precio: 1199.99 },
            { where: { id: producto1.id } }
        );

        const productoActualizado = await Producto.findByPk(producto1.id);
        console.log('✅ Producto actualizado:', productoActualizado.toJSON());

        // ==================== DELETE ====================
        console.log('\n📌 DELETE: Eliminando el Mouse...');
        await Producto.destroy({
            where: { id: producto2.id }
        });

        console.log(`✅ Producto con ID ${producto2.id} eliminado.`);

        // Mostrar productos finales
        console.log('\n📌 Productos restantes en la base de datos:');
        const productosFinales = await Producto.findAll();
        console.table(productosFinales.map(p => p.toJSON()));

        console.log('\n🎉 Ejercicio E5-M7 completado exitosamente!');

    } catch (error) {
        console.error('❌ Error durante la ejecución:', error.message);
    } finally {
        await sequelize.close();   // Cerrar conexión
    }
}

// Ejecutar
main();