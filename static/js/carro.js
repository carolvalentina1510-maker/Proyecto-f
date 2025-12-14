const STORAGE_KEY = "miCarrito";

/* Formato de moneda */
function formatCurrency(number) {
    try {
        return new Intl.NumberFormat('es-CO', { style: 'currency', currency: 'COP' }).format(number);
    } catch (e) {
        return "$" + number.toLocaleString();
    }
}

/* Obtener carrito */
function getCarrito() {
    const raw = localStorage.getItem(STORAGE_KEY);
    return raw ? JSON.parse(raw) : [];
}

/* Guardar carrito */
function saveCarrito(cart) {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(cart));
}

/* ================================
AGREGAR PRODUCTO POR TOMO (Opción B)
================================ */
function agregarTomo(tomo) {

    const precio = 25000;
    const nombre = `Naruto - Tomo ${tomo}`;
    const imagen = "static/img/naruto.png";
    const id = tomo; // cada tomo tiene su ID

    const cart = getCarrito();
    const existing = cart.find(p => p.id === id);

    if (existing) {
        existing.cantidad += 1;
    } else {
        cart.push({ id, nombre, precio, cantidad: 1, imagen });
    }

    saveCarrito(cart);

    // Refrescar si estamos en carrito.html
    if (document.getElementById("carrito-contenedor")) {
        renderCarrito();
    }
}

/* ================================
ACTUALIZAR + / -
================================ */
function actualizarCantidad(id, delta) {
    const cart = getCarrito();
    const item = cart.find(p => p.id === id);
    if (!item) return;

    item.cantidad += delta;

    if (item.cantidad < 1) {
        // eliminar
        const idx = cart.findIndex(p => p.id === id);
        cart.splice(idx, 1);
    }

    saveCarrito(cart);
    renderCarrito();
}

/* ================================
ELIMINAR
================================ */
function eliminarProducto(id) {
    let cart = getCarrito();
    cart = cart.filter(p => p.id !== id);
    saveCarrito(cart);
    renderCarrito();
}

/* ================================
   VACIAR CARRITO
================================ */
function vaciarCarrito() {
    localStorage.removeItem(STORAGE_KEY);
    renderCarrito();
}

/* ================================
   RENDER DEL CARRITO
================================ */
function renderCarrito() {
    const container = document.getElementById("carrito-contenedor");
    const totalSpan = document.getElementById("total-carrito");

    if (!container || !totalSpan) return;

    const cart = getCarrito();
    container.innerHTML = "";

    if (cart.length === 0) {
        container.innerHTML = `
            <div class="alert alert-info">
                Tu carrito está vacío. Ve al <a href="catalogo.html">Catálogo</a>.
            </div>
        `;
        totalSpan.textContent = formatCurrency(0);
        return;
    }

    let total = 0;

    cart.forEach(item => {
        const subtotal = item.precio * item.cantidad;
        total += subtotal;

        const card = document.createElement("div");
        card.className = "card mb-3 p-2";

        card.innerHTML = `
            <div class="row g-0 align-items-center">
                <div class="col-md-3">
                    <img src="${item.imagen}" class="img-fluid rounded" alt="${item.nombre}">
                </div>

                <div class="col-md-6">
                    <h5>${item.nombre}</h5>
                    <p class="mb-1"><strong>Precio:</strong> ${formatCurrency(item.precio)}</p>
                    <p><small>Subtotal: ${formatCurrency(subtotal)}</small></p>
                </div>

                <div class="col-md-3 text-end">
                    <div class="input-group input-group-sm mb-2">
                        <button class="btn btn-outline-secondary btn-cantidad" data-id="${item.id}" data-delta="-1">−</button>
                        <input type="text" class="form-control text-center" value="${item.cantidad}" readonly style="max-width: 50px;">
                        <button class="btn btn-outline-secondary btn-cantidad" data-id="${item.id}" data-delta="1">+</button>
                    </div>
                    <button class="btn btn-danger btn-sm btn-eliminar" data-id="${item.id}">Eliminar</button>
                </div>
            </div>
        `;

        container.appendChild(card);
    });

    totalSpan.textContent = formatCurrency(total);
}

/* ================================
EVENTOS GLOBALES
================================ */

document.addEventListener("click", function (e) {

    /* ---- Botón AGREGAR AL CARRITO desde catálogo ---- */
    if (e.target.classList.contains("agregar-carrito")) {
        const tomo = parseInt(e.target.dataset.tomo);
        agregarTomo(tomo);

        // Animación visual
        e.target.classList.remove("btn-primary");
        e.target.classList.add("btn-success");
        setTimeout(() => {
            e.target.classList.remove("btn-success");
            e.target.classList.add("btn-primary");
        }, 600);
    }

    /* ---- Botones + / - en CARRITO ---- */
    if (e.target.classList.contains("btn-cantidad")) {
        const id = parseInt(e.target.dataset.id);
        const delta = parseInt(e.target.dataset.delta);
        actualizarCantidad(id, delta);
    }

    /* ---- Botón ELIMINAR ---- */
    if (e.target.classList.contains("btn-eliminar")) {
        const id = parseInt(e.target.dataset.id);
        eliminarProducto(id);
    }
});

/* ---- Vaciar carrito ---- */
document.addEventListener("DOMContentLoaded", function () {
    const vaciarBtn = document.getElementById("vaciar-carrito");
    if (vaciarBtn) {
        vaciarBtn.addEventListener("click", () => {
            if (confirm("¿Seguro que deseas vaciar el carrito?")) {
                vaciarCarrito();
            }
        });
    }

    renderCarrito();
});
document.addEventListener("DOMContentLoaded", () => {
    const comprarBtn = document.getElementById("comprar-btn");
    if (comprarBtn) {
        comprarBtn.addEventListener("click", () => {
            const carritoActual = getCarrito();
            if (carritoActual.length === 0) {
                alert("No hay productos en el carrito para comprar.");
                return;
            }

            // Redirige a la factura
            window.location.href = "factura_manga.html";
        });
    }
});