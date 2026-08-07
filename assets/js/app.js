/* ==========================================
   CAVE ROYAL - GESTION DU PANIER
   ========================================== */

const CART_KEY = "caveRoyalCart";

/* Récupérer le panier */
function getCart() {
    const cart = localStorage.getItem(CART_KEY);

    if (!cart) {
        return [];
    }

    try {
        return JSON.parse(cart);
    } catch (error) {
        console.error("Erreur panier :", error);
        return [];
    }
}


/* Sauvegarder le panier */
function saveCart(cart) {
    localStorage.setItem(CART_KEY, JSON.stringify(cart));

    updateCartCount();
}


/* Ajouter un produit */
function addToCart(product, quantity = 1) {

    const cart = getCart();

    const existingProduct = cart.find(
        item => item.id === product.id
    );

    if (existingProduct) {

        existingProduct.quantity += quantity;

    } else {

        cart.push({
            id: product.id,
            name: product.name,
            image: product.image,
            price: product.price,
            quantity: quantity
        });

    }

    saveCart(cart);

    alert(`${product.name} a été ajouté au panier 🛒`);
}


/* Modifier la quantité */
function updateCartQuantity(productId, quantity) {

    const cart = getCart();

    const product = cart.find(
        item => item.id === productId
    );

    if (!product) return;

    product.quantity = parseInt(quantity);

    if (product.quantity <= 0) {

        removeFromCart(productId);
        return;

    }

    saveCart(cart);
}


/* Supprimer un produit */
function removeFromCart(productId) {

    let cart = getCart();

    cart = cart.filter(
        item => item.id !== productId
    );

    saveCart(cart);
}


/* Vider complètement le panier */
function clearCart() {

    localStorage.removeItem(CART_KEY);

    updateCartCount();
}


/* Nombre total d'articles */
function getCartCount() {

    const cart = getCart();

    return cart.reduce(
        (total, item) => total + item.quantity,
        0
    );
}


/* Total du panier */
function getCartTotal() {

    const cart = getCart();

    return cart.reduce(
        (total, item) =>
            total + (item.price * item.quantity),
        0
    );
}


/* Afficher le nombre sur le bouton panier */
function updateCartCount() {

    const count = getCartCount();

    const cartButtons =
        document.querySelectorAll(".cart");

    cartButtons.forEach(button => {

        button.innerHTML =
            `🛒 Panier ${count > 0 ? `(${count})` : ""}`;

    });
}


/* Mise à jour automatique au chargement */
document.addEventListener("DOMContentLoaded", () => {

    updateCartCount();

});