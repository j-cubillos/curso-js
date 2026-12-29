// 1. Lista de productos (tus 4 de siempre: nombre, precio y cantidad)

let productos = [
    {nombre: "Empanada", precio: 2000, cantidad: 3 },
    {nombre: "Gaseosa", precio: 3500, cantidad: 2 },
    {nombre: "Papa rellena", precio: 1500, cantidad: 4 },
    {nombre: "Marranita", precio: 5000, cantidad: 1 }
];

// 2. Función calcularTotal
function calcularTotal(lista) {
    return lista.reduce(function(acumulado, producto) {
        return acumulado + producto.precio * producto.cantidad;
    }, 0);
}

// 3. Mostrar cada producto
for (let producto of productos) {
    console.log(producto.nombre + " x" + producto.cantidad + ": " + producto.precio * producto.cantidad);
}
// 4. Mostrar el total
let total = calcularTotal(productos);
console.log("Total: " + total);

// 5. Si el total es 20000 o más, el descuento es total / 10. Si no, es 0
let descuento = 0;

if (total >= 20000) {
    descuento = total / 10;
}

console.log("Descuento: " + descuento);

// 6. A pagar = total menos el descuento
let aPagar = total - descuento;
console.log("A pagar: " + aPagar);

// 7. El cliente paga con 50000. Calcular y mostrar el vuelto
let pago = 50000;
let vuelto = pago - aPagar;
console.log("Paga con: " + pago);
console.log("Vuelto: " + vuelto);