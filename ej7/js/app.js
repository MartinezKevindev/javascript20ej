let precios = [1.50, 4.00, 10.25, 5.00];
let total = 0;

precios.forEach(precio => {
    total = total + precio;
});

console.log("El total de la compra es: $" + total);