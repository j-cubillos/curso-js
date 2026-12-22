let precios = [2000, 3500, 1500];
    function calcularVuelto(pago, total) {
        return pago - total;
    }
let suma = 0;
for (let precio of precios) {
    suma = suma + precio;
}
console.log("Total de la cuenta: " + suma);
console.log("Vuelto: " + calcularVuelto(20000, suma));