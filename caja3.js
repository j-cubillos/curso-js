let productos = [
    {nombre: "Empanada", precio: 2000, cantidad: 3 },
    {nombre: "Gaseosa", precio: 3500, cantidad: 2 },
    {nombre: "Papa rellena", precio: 1500, cantidad: 4 },
    {nombre: "Marranita", precio: 5000, cantidad: 1 }
];

let caros = productos.filter(function(producto) {
    return producto.precio >= 3000;
});

for (let producto of caros) {
    console.log(producto.nombre + ": " + producto.precio);
}

let varios = productos.filter(function(producto) {
    return producto.cantidad >= 2;
});

for (let producto of varios) {
    console.log(producto.nombre + " x" + producto.cantidad);
}

let baratos = productos.filter(function(producto) {
    return producto.precio <3000;
});

console.log("Hay " + baratos.length + " productos baratos");