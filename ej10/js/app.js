let producto = {
    nombre: "Cuaderno",
    precio: 1.25,
    stock: 50
};

delete producto.stock;

let propiedades = Object.keys(producto);

console.log(propiedades);