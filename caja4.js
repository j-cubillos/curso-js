let productos = [
    {nombre: "Empanada", precio: 2000, cantidad: 3 },
    {nombre: "Gaseosa", precio: 3500, cantidad: 2 },
    {nombre: "Papa rellena", precio: 1500, cantidad: 4 },
    {nombre: "Marranita", precio: 5000, cantidad: 1 }
];

let subtotales = productos.map(function(producto) {
    return producto.precio * producto.cantidad;
});

console.log(subtotales);

let nombres = productos.map(function(producto) {
    return producto.nombre;
});

console.log(nombres);

let rebajados = productos.map(function(producto) {
    return producto.precio - 500;
});

console.log(rebajados);
