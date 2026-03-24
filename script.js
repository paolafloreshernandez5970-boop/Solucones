let carrito = [];
let total = 0;

// Navegación entre secciones
function mostrarSeccion(id) {
    document.querySelectorAll('.seccion-contenido, .seccion-detalle').forEach(s => s.style.display = 'none');
    const seccion = document.getElementById(id);
    if (seccion) seccion.style.display = 'block';
    if (id === 'carrito-seccion') actualizarVistaCarrito();
    window.scrollTo(0, 0);
}

// Mostrar catálogo específico
function mostrarDetalle(id) {
    document.getElementById('productos').style.display = 'none';
    const detalle = document.getElementById(id);
    if (detalle) detalle.style.display = 'block';
    window.scrollTo(0, 0);
}

// Lógica del Carrito
function agregarAlCarrito(nombre, precio) {
    carrito.push({ nombre, precio });
    total += precio;
    alert(`✅ ${nombre} se añadió a tu pedido.`);
}

function actualizarVistaCarrito() {
    const lista = document.getElementById('lista-carrito');
    const monto = document.getElementById('monto-total');

    if (carrito.length === 0) {
        lista.innerHTML = "<p style='text-align:center; padding:20px;'>Tu carrito está vacío aún.</p>";
    } else {
        lista.innerHTML = "";
        carrito.forEach((item, index) => {
            lista.innerHTML += `
                <div class="item-carrito">
                    <span><strong>${item.nombre}</strong> - $${item.precio.toFixed(2)}</span>
                    <button onclick="eliminarDelCarrito(${index})" style="background:none; border:none; color:#ff5e5e; cursor:pointer; font-weight:bold;">Quitar ✖</button>
                </div>`;
        });
    }
    monto.innerText = total.toFixed(2);
}

function eliminarDelCarrito(index) {
    total -= carrito[index].precio;
    carrito.splice(index, 1);
    actualizarVistaCarrito();
}

// Envío a WhatsApp con nuevos campos
function enviarPedidoWhatsApp() {
    const nombre = document.getElementById('nombre-cliente').value;
    const pago = document.getElementById('forma-pago').value;
    const direccion = document.getElementById('direccion-envio').value;
    const ref = document.getElementById('referencias').value;
    const tel = "522212351110";

    // Solo validamos dirección si NO es efectivo
    if (!nombre || carrito.length === 0) {
        alert("Por favor completa tu nombre y añade productos.");
        return;
    }

    if (pago !== "Efectivo contra entrega" && !direccion) {
        alert("Por favor ingresa la dirección para el envío.");
        return;
    }

    let productosTexto = "";
    carrito.forEach(i => productosTexto += `• ${i.nombre} ($${i.precio.toFixed(2)})\n`);

    const mensajeWhatsApp = `*NUEVO PEDIDO - SOLUCIONES INTEGRALES*\n\n` +
        `*Cliente:* ${nombre}\n` +
        `*Pago:* ${pago}\n` +
        `--------------------------\n` +
        `*PRODUCTOS:*\n${productosTexto}\n` +
        `*TOTAL: $${total.toFixed(2)}*\n` +
        `--------------------------\n` +
        (pago === "Efectivo contra entrega" ? `*ENTREGA:* Personal en Sucursal` : `*ENVÍO:* ${direccion}\n*Ref:* ${ref}`);

    window.open(`https://wa.me/${tel}?text=${encodeURIComponent(mensajeWhatsApp)}`, '_blank');
}
function gestionarCamposEnvio() {
    const formaPago = document.getElementById('forma-pago').value;
    const contenedorDireccion = document.getElementById('contenedor-direccion');
    const inputDireccion = document.getElementById('direccion-envio');
    const inputReferencias = document.getElementById('referencias');

    if (formaPago === "Efectivo contra entrega") {
        // Ocultamos la sección visualmente
        contenedorDireccion.style.display = 'none';
        // Limpiamos los valores por seguridad
        inputDireccion.value = "Entrega en sucursal (Efectivo)";
        inputReferencias.value = "N/A";
    } else {
        // Mostramos la sección si es transferencia o tarjeta
        contenedorDireccion.style.display = 'block';
        inputDireccion.value = "";
        inputReferencias.value = "";
    }
}