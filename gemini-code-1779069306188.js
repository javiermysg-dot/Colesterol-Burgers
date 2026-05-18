// Seleccionamos los elementos de la página
const checkboxes = document.querySelectorAll('.pedido-check');
const barraTotal = document.getElementById('barraTotal');
const montoTotal = document.getElementById('montoTotal');

// Función encargada de calcular la cuenta
function calcularTotal() {
    let total = 0;
    let productosSeleccionados = 0;

    checkboxes.forEach(checkbox => {
        if (checkbox.checked) {
            // Obtenemos el precio guardado en el atributo data-precio y lo sumamos
            total += parseFloat(checkbox.dataset.precio);
            productosSeleccionados++;
        }
    });

    // Actualizamos el texto del total formateado a dos decimales
    montoTotal.textContent = `$${total.toFixed(2)}`;

    // Si el usuario seleccionó al menos un plato, mostramos la barra fija inferior
    if (productosSeleccionados > 0) {
        barraTotal.style.display = 'block';
    } else {
        barraTotal.style.display = 'none';
    }
}

// Escuchamos cada vez que se cambia la selección de algún plato
checkboxes.forEach(checkbox => {
    checkbox.addEventListener('change', calcularTotal);
});