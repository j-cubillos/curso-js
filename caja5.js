let productos = [
    {nombre: "Empanada", precio: 2000, cantidad: 3 },
    {nombre: "Gaseosa", precio: 3500, cantidad: 2 },
    {nombre: "Papa rellena", precio: 1500, cantidad: 4 },
    {nombre: "Marranita", precio: 5000, cantidad: 1 }
];

let caros = productos.filter(function(producto) {
    return producto.precio >= 3000;
});

let nombresCaros = caros.map(function(producto) {
    return producto.nombre;
});

console.log(nombresCaros);

let varios = productos.filter(function(producto) {
    return producto.cantidad >= 2;
});

let subtotalesVarios = varios.map(function(producto) {
    return producto.precio * producto.cantidad;
});

console.log(subtotalesVarios);

let baratos = productos.filter(function(producto) {
    return producto.precio < 3000;
});

let nombresBaratos = baratos.map(function(producto) {
    return producto.nombre;
});

console.log(nombresBaratos);