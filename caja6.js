let productos = [
    {nombre: "Empanada", precio: 2000, cantidad: 3 },
    {nombre: "Gaseosa", precio: 3500, cantidad: 2 },
    {nombre: "Papa rellena", precio: 1500, cantidad: 4 },
    {nombre: "Marranita", precio: 5000, cantidad: 1 }
];

let total = productos.reduce(function(acumulado, producto) {
    return acumulado + producto.precio * producto.cantidad;
}, 0);

console.log("Total: " + total);

let unidades = productos.reduce(function(acumulado, producto) {
    return acumulado + producto.cantidad;
}, 0); 

console.log("Unidades: " + unidades);

let varios = productos.filter(function(producto) {
    return producto.cantidad >= 2;
});

let totalVarios = varios.reduce(function(acumulado, producto) {
    return acumulado + producto.precio * producto.cantidad; 
}, 0);

console.log("total de varios: " + totalVarios);