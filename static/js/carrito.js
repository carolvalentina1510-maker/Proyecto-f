// ======= carrito.js =======

// Cargar carrito del localStorage
let carrito = JSON.parse(localStorage.getItem("carrito")) || [];

// Guardar carrito
function guardarCarrito() {
    localStorage.setItem("carrito", JSON.stringify(carrito));
    actualizarContadorCarrito();
}

// Actualizar numerito en el navbar
function actualizarContadorCarrito() {
    const badge = document.getElementById("carrito-count");
    if (!badge) return;
    let total = 0;
    carrito.forEach(item => total += item.cantidad);
    badge.textContent = total;
    badge.style.display = total > 0 ? "inline-block" : "none";
}

// Agregar producto al carrito
function agregarCarrito(nombre, id, precio, imagen, cantidad) {
    const existente = carrito.find(item => item.id === id);
    if (existente) {
        existente.cantidad += cantidad;
    } else {
        carrito.push({ nombre, id, precio, imagen, cantidad });
    }
    guardarCarrito();
}

// Vaciar carrito
function vaciarCarrito() {
    carrito = [];
    guardarCarrito();
    if (typeof mostrarCarrito === "function") mostrarCarrito();
}

// Eliminar producto
function eliminarProducto(id) {
    carrito = carrito.filter(item => item.id !== id);
    guardarCarrito();
    if (typeof mostrarCarrito === "function") mostrarCarrito();
}

// Mostrar carrito (en carrito.html)
function mostrarCarrito() {
    const contenedor = document.getElementById("items-carrito");
    const totalTexto = document.getElementById("total-carrito");
    if (!contenedor) return;

    contenedor.innerHTML = "";
    let total = 0;
    carrito.forEach(item => {
        total += item.precio * item.cantidad;
        contenedor.innerHTML += `
            <div class="carrito-item">
                <img src="${item.imagen}" class="thumb">
                <div>
                    <h4>${item.nombre}</h4>
                    <p>Cantidad: ${item.cantidad}</p>
                    <p>Subtotal: $${item.precio * item.cantidad}</p>
                    <button class="btn btn-danger btn-sm" onclick="eliminarProducto('${item.id}')">Eliminar</button>
                </div>
            </div>
            <hr>
        `;
    });
    if (totalTexto) totalTexto.textContent = total;
    actualizarContadorCarrito();
}

// Actualiza badge al cargar cualquier página
document.addEventListener("DOMContentLoaded", actualizarContadorCarrito);