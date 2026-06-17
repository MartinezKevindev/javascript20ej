let preciosSinIva = [100, 250, 500, 1000];
let preciosConIva = preciosSinIva.map(precio => precio * 1.13);

console.log(preciosConIva);