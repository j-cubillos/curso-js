let productos = [
    {nombre: "Empanada", precio: 2000 },
    {nombre: "Gaseosa", precio: 3500 },
    {nombre: "Papa rellena", precio: 1500 }
];

let total = 0;
for (let producto of productos) {
    console.log(producto.nombre + ": " + producto.precio);
    total = total + producto.precio;
}

console.log("Total: " + total);