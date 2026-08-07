/* ==========================================
   CAVE ROYAL
   GESTION DU PANIER
========================================== */


/* ================================
   RÉCUPÉRER LE PANIER
================================ */

function getCart() {

    try {

        return JSON.parse(
            localStorage.getItem("caveRoyalCart")
        ) || [];

    } catch (error) {

        console.error(
            "Erreur lecture panier :",
            error
        );

        return [];

    }

}



/* ================================
   SAUVEGARDER LE PANIER
================================ */

function saveCart(cart) {

    localStorage.setItem(
        "caveRoyalCart",
        JSON.stringify(cart)
    );

}



/* ================================
   FORMAT PRIX
================================ */

function formatPrice(price) {

    return Number(price || 0).toLocaleString("fr-FR") + " F";

}



/* ================================
   NOM DU FORMAT
================================ */

function formatLabel(format) {

    switch (format) {

        case "unite":
            return "À l’unité";

        case "quart":
            return "¼ carton";

        case "demi":
            return "½ carton";

        case "carton":
            return "Carton";

        default:
            return format || "Produit";

    }

}



/* ================================
   CALCUL TOTAL
================================ */

function getCartTotal(cart) {

    return cart.reduce(
        (total, item) => {

            return total +
                (Number(item.price) * Number(item.quantity));

        },
        0
    );

}



/* ================================
   AFFICHER LE PANIER
================================ */

function renderCart() {

    const cart =
        getCart();


    const container =
        document.getElementById("cart-container");


    const emptyCart =
        document.getElementById("empty-cart");


    const subtotal =
        document.getElementById("cart-subtotal");


    const total =
        document.getElementById("cart-total");


    const count =
        document.getElementById("cart-count");



    if (!container) {
        return;
    }



    /* ================================
       PANIER VIDE
    ================================= */

    if (cart.length === 0) {

        container.innerHTML = "";

        container.style.display = "none";

        emptyCart.style.display = "flex";

        subtotal.textContent = "0 F";

        total.textContent = "0 F";

        count.textContent = "0 article";

        return;

    }



    /* ================================
       PANIER AVEC PRODUITS
    ================================= */

    container.style.display = "flex";

    emptyCart.style.display = "none";



    container.innerHTML = cart.map(
        (item, index) => {


            const itemTotal =
                Number(item.price) *
                Number(item.quantity);



            return `

                <article
                    class="cart-item"
                    data-index="${index}"
                >


                    <!-- IMAGE -->

                    <div class="cart-item-image">

                        <img
                            src="${item.image}"
                            alt="${item.name}"
                        >

                    </div>



                    <!-- INFORMATIONS -->

                    <div class="cart-item-info">


                        <h3>
                            ${item.name}
                        </h3>


                        <span class="cart-format">

                            ${formatLabel(item.format)}

                        </span>


                        <strong class="cart-unit-price">

                            ${formatPrice(item.price)}

                        </strong>


                    </div>



                    <!-- QUANTITÉ -->

                    <div class="cart-quantity">


                        <button
                            class="quantity-btn decrease"
                            data-index="${index}"
                            aria-label="Diminuer"
                        >
                            −
                        </button>


                        <span class="quantity-number">
                            ${item.quantity}
                        </span>


                        <button
                            class="quantity-btn increase"
                            data-index="${index}"
                            aria-label="Augmenter"
                        >
                            +
                        </button>


                    </div>



                    <!-- TOTAL PRODUIT -->

                    <div class="cart-item-total">

                        <strong>
                            ${formatPrice(itemTotal)}
                        </strong>

                    </div>



                    <!-- SUPPRIMER -->

                    <button
                        class="remove-item"
                        data-index="${index}"
                        aria-label="Supprimer"
                    >

                        ×

                    </button>


                </article>

            `;

        }
    ).join("");



    /* ================================
       TOTAL
    ================================= */

    const cartTotal =
        getCartTotal(cart);


    const totalQuantity =
        cart.reduce(
            (sum, item) =>
                sum + Number(item.quantity),
            0
        );



    subtotal.textContent =
        formatPrice(cartTotal);


    total.textContent =
        formatPrice(cartTotal);



    count.textContent =
        totalQuantity +
        (
            totalQuantity > 1
                ? " articles"
                : " article"
        );



    attachCartEvents();

}



/* ================================
   ÉVÉNEMENTS
================================ */

function attachCartEvents() {


    /* ================================
       AUGMENTER
    ================================= */

    document
        .querySelectorAll(".increase")
        .forEach(button => {


            button.addEventListener(
                "click",
                () => {


                    const index =
                        Number(
                            button.dataset.index
                        );


                    const cart =
                        getCart();


                    cart[index].quantity =
                        Number(
                            cart[index].quantity
                        ) + 1;


                    saveCart(cart);

                    renderCart();

                }
            );

        });



    /* ================================
       DIMINUER
    ================================= */

    document
        .querySelectorAll(".decrease")
        .forEach(button => {


            button.addEventListener(
                "click",
                () => {


                    const index =
                        Number(
                            button.dataset.index
                        );


                    const cart =
                        getCart();


                    const currentQuantity =
                        Number(
                            cart[index].quantity
                        );



                    if (currentQuantity > 1) {

                        cart[index].quantity =
                            currentQuantity - 1;

                    } else {

                        cart.splice(index, 1);

                    }


                    saveCart(cart);

                    renderCart();

                }
            );

        });



    /* ================================
       SUPPRIMER
    ================================= */

    document
        .querySelectorAll(".remove-item")
        .forEach(button => {


            button.addEventListener(
                "click",
                () => {


                    const index =
                        Number(
                            button.dataset.index
                        );


                    const cart =
                        getCart();


                    cart.splice(index, 1);


                    saveCart(cart);

                    renderCart();

                }
            );

        });

}



/* ================================
   COMMANDER
================================ */

const checkoutButton =
    document.getElementById("checkout-btn");



if (checkoutButton) {


    checkoutButton.addEventListener(
        "click",
        () => {


            const cart =
                getCart();



            if (cart.length === 0) {

                alert(
                    "Votre panier est vide."
                );

                return;

            }



            /*
             * POUR LE MOMENT :
             * on affiche simplement
             * un message.
             *
             * Plus tard nous connecterons
             * cette partie à WhatsApp /
             * formulaire de commande /
             * base de données.
             */


            let message =
                "Bonjour Cave Royal,%0A%0A";



            message +=
                "Je souhaite commander :%0A%0A";



            cart.forEach(item => {


                message +=
                    `- ${item.name} (${formatLabel(item.format)}) x${item.quantity} : ${formatPrice(item.price * item.quantity)}%0A`;

            });



            message +=
                `%0ATotal : ${formatPrice(getCartTotal(cart))}`;



            /*
             * Numéro à remplacer
             * par celui de Cave Royal
             */

            const phone =
                "2250000000000";



            window.open(
                `https://wa.me/${phone}?text=${message}`,
                "_blank"
            );

        }
    );

}



/* ================================
   INITIALISATION
================================ */

document.addEventListener(
    "DOMContentLoaded",
    () => {

        renderCart();

    }
);