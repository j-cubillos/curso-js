let productos = [
    {nombre: "Empanada", precio: 2000, cantidad: 3 },
    {nombre: "Gaseosa", precio: 3500, cantidad: 2 },
    {nombre: "Papa rellena", precio: 1500, cantidad: 4 },
    {nombre: "Marranita", precio: 5000, cantidad: 1 }
];

function calcularTotal(lista) {
    let total = 0;
    for (let producto of lista) {
        console.log(producto.nombre + " x" + producto.cantidad + ": " + producto.precio * producto.cantidad);
        total = total + producto.precio * producto.cantidad;
    }
    return total;
}

console.log("Total: " + calcularTotal(productos)); 