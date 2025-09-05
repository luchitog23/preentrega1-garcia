alert(bienvenido a mi pagina)
console.log("El JS desde la carpeta /js está funcionando ✅");
// Declaración de constantes
const STORE_NAME = "GamerPerif";
const PRODUCTS_DATA_URL = "https://example.com/products.json"; // Placeholder for future API integration
const CURRENCY_SYMBOL = "$";

// Declaración de variables globales
let userName;
let cart = JSON.parse(localStorage.getItem('cart')) || [];

// Declaración de arrays
const products = [
    {
        id: 1,
        name: "Teclado Mecánico RGB",
        description: "Teclas Cherry MX con iluminación personalizable para sesiones épicas.",
        price: 99.99,
        image: "https://storage.googleapis.com/workspace-0f70711f-8b4e-4d94-86f1-2a93ccde5887/image/b418001f-579f-401c-85c2-616b21cd2e74.png",
        alt: "Sleek mechanical gaming keyboard with RGB backlighting, compact layout, and customizable keys in matte black finish with cyan accents"
    },
    {
        id: 2,
        name: "Ratón Óptico Gamer",
        description: "SENSOR PixArt con 16,000 DPI para precisión máxima en el juego.",
        price: 49.99,
        image: "https://storage.googleapis.com/workspace-0f70711f-8b4e-4d94-86f1-2a93ccde5887/image/0622c68c-93f8-48b0-adc4-a74f6f09cfba.png",
        alt: "Precision optical gaming mouse with ergonomic design, adjustable DPI settings, and RGB side buttons in glossy white finish with blue LED highlights"
    },
    {
        id: 3,
        name: "Auriculares Inalámbricos",
        description: "Sonido envolvente 7.1 con micrófono Cancélate y batería de largo duración.",
        price: 79.99,
        image: "https://storage.googleapis.com/workspace-0f70711f-8b4e-4d94-86f1-2a93ccde5887/image/fded63de-2a86-4298-81e3-eb551d6845db.png",
        alt: "High-fidelity wireless gaming headset with noise-cancelling microphone, surround sound, and LED accents in matte black with red trim"
    }
];

// Función para obtener el nombre del usuario (interacción inicial)
function initializeUser() {
    userName = prompt("¡Bienvenido a GamerPerif! ¿Cuál es tu nombre de gamer?", "GamerAnónimo");
    if (userName) {
        console.log(`¡Bienvenido, ${userName}! Esperamos que encuentres el periférico perfecto en ${STORE_NAME}`);
        alert(`¡Hola, ${userName}! Explora nuestros productos de gaming avanzado.`);
    } else {
        userName = "GamerAnónimo";
        console.log("Usuario no especificó nombre, usando valor por defecto.");
    }
}

// Función para actualizar la visualización del carrito
function updateCartDisplay() {
    document.getElementById('cart-btn').textContent = `Carrito (${cart.length})`;
}

// Función para agregar un producto al carrito (con confirmación)
function addToCart(productId) {
    const product = products.find(p => p.id === productId);
    if (product) {
        const confirmAdd = confirm(`¿Deseas agregar "${product.name}" a tuo carrito por ${CURRENCY_SYMBOL}${product.price}?`);
        if (confirmAdd) {
            cart.push(product);
            localStorage.setItem('cart', JSON.stringify(cart));
            updateCartDisplay();
            alert(`¡${product.name} agregado al carrito, ${userName}!`);
            console.log(`Producto agregado: ${product.name} - Carrito ahora tiene ${cart.length} items`);
        } else {
            console.log("Usuario canceló la adición al carrito.");
        }
    }
}

// Función para ver y gestionar el carrito (con interacciones)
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
        cartItems += `${i + 1}. ${ite.name} - ${CURRENCY_SYMBOL}${item.price}\n`;
        total += item.price;
    }

    const cartMessage = `Carrito de ${userName}:\n${cartItems}\nTotal: ${CURRENCY_SYMBOL}${total.toFixed(2)}`;
    alert(cartMessage);

    // Confirmación de checkout básico
    const checkout = confirm("¿Deseas proceder al checkout?");
    if (checkout) {
        alert(`¡Gracias por tu compra, ${userName}! (Nota: Este es un ejemplo; en un sitio real se integraría con un sistema de pagos).`);
        cart = [];
        localStorage.setItem('cart', JSON.stringify(cart ));
        updateCartDisplay();
        console.log("Carrito vacío tras checkout simulado.");
    } else {
        console.log("Usuario canceló el checkout.");
    }
}

// Función para renderizar productos dinámicamente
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
            <div class="flex justify-between items-center">
                <span class="text-2xl font-bold">${CURRENCY_SYMBOL}${product.price}</span>
                <button class="add-to-cart bg-cyan-500 px-4 py-2 rounded hover:bg-cyan-600" data-product-id="${product.id}">Agregar al Carrito</button>
            </div>
        `;

        container.appendChild(productCard);
    }

    // Adjuntar event listeners después de renderizar
    document.querySelectorAll('.add-to-cart').forEach(button => {
        button.addEventListener('click', function () {
            const productId = parseInt(this.dataset.productId ;
            addToCart(productId);
        });
    });
}

// Función principal de inicialización
function initApp() {
    initializeUser();
    renderProducts();
    updateCartDisplay();

    // Event listener para el botón del carrito
    document.getElementById('cart-btn').addEventListener ('click', viewCart);
}
