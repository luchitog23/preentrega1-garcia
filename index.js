

// Función para guardar el nombre del usuario en localStorage (persistencia)
function saveUserName() {
    if (userName && userName !== "GamerAnónimo") {
        localStorage.setItem('userName', userName);
    }
}

// Función para cargar el nombre del usuario desde localStorage
function loadUserName() {
    const savedName = localStorage.getItem('userName');
    if (savedName) {
        userName = savedName;
        console.log(`Nombre de usuario cargado: ${userName}`);
    }
}

// Función para eliminar un producto del carrito por índice
function removeFromCart(index) {
    if (index >= 0 && index < cart.length) {
        const removedItem = cart.splice(index, 1)[0];
        localStorage.setItem('cart', JSON.stringify(cart));
        updateCartDisplay();
        alert(`${removedItem.name} ha sido eliminado del carrito.`);
        console.log(`Producto eliminado: ${removedItem.name} - Carrito ahora tiene ${cart.length} items`);
    } else {
        alert("Índice inválido.");
    }
}

// Función para vaciar el carrito completamente
function clearCart() {
    const confirmClear = confirm("¿Estás seguro de que quieres vaciar el carrito?");
    if (confirmClear) {
        cart = [];
        localStorage.setItem('cart', JSON.stringify(cart));
        updateCartDisplay();
        alert("Carrito vacío.");
        console.log("Carrito vacío por el usuario.");
    }
}

// Función para buscar productos por nombre (búsqueda simple)
function searchProducts(query) {
    const filteredProducts = products.filter(product =>
        product.name.toLowerCase().includes(query.toLowerCase()) ||
        product.description.toLowerCase().includes(query.toLowerCase())
    );
    renderFilteredProducts(filteredProducts);
}

// Función para renderizar productos filtrados (reutiliza lógica de renderProducts)
function renderFilteredProducts(filteredProducts) {
    const container = document.getElementById('products-container');
    container.innerHTML = ''; // Limpiar contenedor
    if (filteredProducts.length === 0) {
        container.innerHTML = '<p class="text-center text-gray-400">No se encontraron productos.</p>';
        return;
    }
    filteredProducts.forEach(product => {
        const productCard = document.createElement('div');
        productCard.className = 'product-card bg-gray-800 p-6 rounded-lg';

        productCard.innerHTML = `
            <img src="${product.image}" alt="${product.alt}" class="w-full h-48 object-cover rounded mb-4" onerror="this.src='data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNDAwIiBoZWlnaHQ9IjMwMCIgdmlld0JveD0iMCAwIDQwMCAzMDAiIGZpbGw9Im5vbmUiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+CjxyZWN0IHdpZHRoPSI0MDAiIGhlaWdodD0iMzAwIiBmaWxsPSIjMWEyMDMzIi8+Cjx0ZXh0IHg9IjUwJSIgeT0iNTAlIiBmaWxsd2lnaHQ9IjUwJSIgZHluPSIuM2VtIiB0ZXh0LWFuY2hvcj0iY2VudGVyIiBmaWxsPSIjOWNhM2FmIiBTdHlsZT0iZm9udDo0MHB4IHNhbnMtc2VyaWYiPkltYWdlbiBOb3QgTm9hZDwvdGV4dD4KPHN2Zz4K'">
            <h4 class="text-xl font-bold mb-2">${product.name}</h4>
            <p class="mb-4">${product.description}</p>
            <div class="flex justify-between items-center">
                <span class="text-2xl font-bold">${CURRENCY_SYMBOL}${product.price}</span>
                <button class="add-to-cart bg-cyan-500 px-4 py-2 rounded hover:bg-cyan-600" data-product-id="${product.id}">Agregar al Carrito</button>
            </div>
        `;

        container.appendChild(productCard);
    });

    // Re-adjuntar event listeners
    document.querySelectorAll('.add-to-cart').forEach(button => {
        button.addEventListener('click', function () {
            const productId = parseInt(this.dataset.productId);
            addToCart(productId);
        });
    });
}

// Función para mostrar detalles de un producto en un modal simple (usando DOM)
function showProductDetails(productId) {
    const product = products.find(p => p.id === productId);
    if (product) {
        const modal = document.createElement('div');
        modal.className = 'fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50';
        modal.innerHTML = `
            <div class="bg-gray-800 p-6 rounded-lg max-w-md w-full">
                <img src="${product.image}" alt="${product.alt}" class="w-full h-48 object-cover rounded mb-4" onerror="this.src='data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNDAwIiBoZWlnaHQ9IjMwMCIgdmlld0JveD0iMCAwIDQwMCAzMDAiIGZpbGw9Im5vbmUiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+CjxyZWN0IHdpZHRoPSI0MDAiIGhlaWdodD0iMzAwIiBmaWxsPSIjMWEyMDMzIi8+Cjx0ZXh0IHg9IjUwJSIgeT0iNTAlIiBmaWxsd2lnaHQ9IjUwJSIgZHluPSIuM2VtIiB0ZXh0LWFuY2hvcj0iY2VudGVyIiBmaWxsPSIjOWNhM2FmIiBTdHlsZT0iZm9udDo0MHB4IHNhbnMtc2VyaWYiPkltYWdlbiBOb3QgTm9hZDwvdGV4dD4KPHN2Zz4K'">
                <h3 class="text-2xl font-bold mb-2">${product.name}</h3>
                <p class="mb-4">${product.description}</p>
                <p class="text-xl font-bold mb-4">Precio: ${CURRENCY_SYMBOL}${product.price}</p>
                <button class="add-to-cart bg-cyan-500 px-4 py-2 rounded hover:bg-cyan-600 mr-2" data-product-id="${product.id}">Agregar al Carrito</button>
                <button class="close-modal bg-red-500 px-4 py-2 rounded hover:bg-red-600">Cerrar</button>
            </div>
        `;
        document.body.appendChild(modal);

        // Event listener para cerrar modal
        modal.querySelector('.close-modal').addEventListener('click', () => {
            document.body.removeChild(modal);
        });

        // Event listener para agregar al carrito desde el modal
        modal.querySelector('.add-to-cart').addEventListener('click', function () {
            const productId = parseInt(this.dataset.productId);
            addToCart(productId);
            document.body.removeChild(modal);
        });
    }
}

// Función para aplicar un descuento simple (ejemplo: 10% off si el total supera $100)
function applyDiscount() {
    let total = cart.reduce((sum, item) => sum + item.price, 0);
    if (total > 100) {
        const discount = total * 0.1;
        total -= discount;
        console.log(`Descuento aplicado: ${CURRENCY_SYMBOL}${discount.toFixed(2)}`);
        return total;
    }
    return total;
}

// Actualizar viewCart para incluir eliminación y descuento
function viewCart() {
    if (cart.length === 0) {
        alert("Tu carrito está vacío. ¡Agrega algunos productos geniales!");
        console.log("Intento de ver carrito vacío.");
        return;
    }

    let cartItems = "";
    let total = 0;
    for (let i = 0; i < cart.length; i++) {
        const item = cart[i];
        cartItems += `${i + 1}. ${item.name} - ${CURRENCY_SYMBOL}${item.price}\n`;
        total += item.price;
    }

    const discountedTotal = applyDiscount();
    const discountApplied = total > discountedTotal;
    const cartMessage = `Carrito de ${userName}:\n${cartItems}\nTotal: ${CURRENCY_SYMBOL}${total.toFixed(2)}${discountApplied ? `\nDescuento aplicado (10% off): ${CURRENCY_SYMBOL}${(total - discountedTotal).toFixed(2)}\nTotal con descuento: ${CURRENCY_SYMBOL}${discountedTotal.toFixed(2)}` : ''}`;
    alert(cartMessage);

    // Opción para eliminar un item
    const removeIndex = prompt("Ingresa el número del item a eliminar (o deja vacío para continuar):");
    if (removeIndex && !isNaN(removeIndex)) {
        removeFromCart(parseInt(removeIndex) - 1);
        return; // Re-ver el carrito después de eliminar
    }

    // Confirmación de checkout básico
    const checkout = confirm("¿Deseas proceder al checkout?");
    if (checkout) {
        alert(`¡Gracias por tu compra, ${userName}! (Nota: Este es un ejemplo; en un sitio real se integraría con un sistema de pagos).`);
        cart = [];
        localStorage.setItem('cart', JSON.stringify(cart));
        updateCartDisplay();
        console.log("Carrito vacío tras checkout simulado.");
    } else {
        console.log("Usuario canceló el checkout.");
    }
}

// Actualizar renderProducts para incluir un botón de "Ver Detalles"
function renderProducts() {
    const container = document.getElementById('products-container');
    for (let i = 0; i < products.length; i++) {
        const product = products[i];
        const productCard = document.createElement('div');
        productCard.className = 'product-card bg-gray-800 p-6 rounded-lg';

        productCard.innerHTML = `
            <img src="${product.image}" alt="${product.alt}" class="w-full h-48 object-cover rounded mb-4" onerror="this.src='data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNDAwIiBoZWlnaHQ9IjMwMCIgdmlld0JveD0iMCAwIDQwMCAzMDAiIGZpbGw9Im5vbmUiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+CjxyZWN0IHdpZHRoPSI0MDAiIGhlaWdodD0iMzAwIiBmaWxsPSIjMWEyMDMzIi8+Cjx0ZXh0IHg9IjUwJSIgeT0iNTAlIiBmaWxsd2lnaHQ9IjUwJSIgZHluPSIuM2VtIiB0ZXh0LWFuY2hvcj0iY2VudGVyIiBmaWxsPSIjOWNhM2FmIiBTdHlsZT0iZm9udDo0MHB4IHNhbnMtc2VyaWYiPkltYWdlbiBOb3QgTm9hZDwvdGV4dD4KPHN2Zz4K'">
            <h4 class="text-xl font-bold mb-2">${product.name}</h4>
            <p class="mb-4">${product.description}</p>
            <div class="flex justify-between items-center mb-2">
                <span class="text-2xl font-bold">${CURRENCY_SYMBOL}${product.price}</span>
                <button class="view-details bg-blue-500 px-4 py-2 rounded hover:bg-blue-600 mr-2" data-product-id="${product.id}">Ver Detalles</button>
                <button class="add-to-cart bg-cyan-500 px-4 py-2 rounded hover:bg-cyan-600" data-product-id="${product.id}">Agregar al Carrito</button>
            </div>
        `;

        container.appendChild(productCard);
    }

    // Adjuntar event listeners después de renderizar
    document.querySelectorAll('.add-to-cart').forEach(button => {
        button.addEventListener('click', function () {
            const productId = parseInt(this.dataset.productId);
            addToCart(productId);
        });
    });

    document.querySelectorAll('.view-details').forEach(button => {
        button.addEventListener('click', function () {
            const productId = parseInt(this.dataset.productId);
            showProductDetails(productId);
        });
    });
}

// Actualizar initApp para incluir carga de nombre y búsqueda
function initApp() {
    loadUserName();
    initializeUser();
    saveUserName(); // Guardar después de inicializar
    renderProducts();
    updateCartDisplay();

    // Event listener para el botón del carrito
    document.getElementById('cart-btn').addEventListener('click', viewCart);

    // Event listener para búsqueda (asumiendo un input con id 'search-input')
    const searchInput = document.getElementById('search-input');
    if (searchInput) {
        searchInput.addEventListener('input', function () {
            const query = this.value.trim();
            if (query) {
                searchProducts(query);
            } else {
                renderProducts(); // Volver a renderizar todos si no hay query
            }
        });
    }

    // Event listener para vaciar carrito (asumiendo un botón con id 'clear-cart-btn')
    const clearCartBtn = document.getElementById('clear-cart-btn');
    if (clearCartBtn) {
        clearCartBtn.addEventListener('click', clearCart);
    }
}

// Llamar a initApp cuando el DOM esté listo
document.addEventListener('DOMContentLoaded', initApp);
