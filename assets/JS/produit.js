/* =====================================================
   CAVE ROYAL
   PAGE DETAIL PRODUIT
   ===================================================== */


// -----------------------------------------------------
// Récupération de l'ID du produit
// -----------------------------------------------------

const params = new URLSearchParams(
    window.location.search
);

const productId = params.get("id");


// -----------------------------------------------------
// Recherche du produit
// -----------------------------------------------------

const product = products.find(
    p => String(p.id) === String(productId)
);


// -----------------------------------------------------
// Zone d'affichage
// -----------------------------------------------------

const detail = document.getElementById("detail");


// -----------------------------------------------------
// Vérification
// -----------------------------------------------------

if (!product) {

    detail.innerHTML = `

        <div class="product-not-found">

            <h1>Produit introuvable</h1>

            <p>
                Désolé, ce produit n'existe pas.
            </p>

            <a href="catalogue.html">
                Retour au catalogue
            </a>

        </div>

    `;

} else {


    // -------------------------------------------------
    // Prix
    // -------------------------------------------------

    const unitPrice =
        Number(product.price) || 0;


    const quartPrice =
        Number(product.wholesale?.quart) || 0;


    const demiPrice =
        Number(product.wholesale?.demi) || 0;


    const cartonPrice =
        Number(product.wholesale?.carton) || 0;


    // -------------------------------------------------
    // Affichage du produit
    // -------------------------------------------------

    detail.innerHTML = `

        <!-- ================= IMAGE ================= -->

        <div class="product-image-box">

            <img
                src="${product.image}"
                alt="${product.name}"
            >

        </div>



        <!-- ================= INFORMATIONS ================= -->

        <div class="product-info">

            <div class="product-brand">
                CAVE ROYAL
            </div>


            <h1>
                ${product.name}
            </h1>


            <p class="product-description">
                ${product.description}
            </p>



            <!-- ================= ACHAT ================= -->

            <div class="purchase-card">


                <h2>
                    Choisissez votre format
                </h2>


                <!-- FORMATS -->

                <div class="format-grid">


                    <!-- UNITE -->

                    <button
                        class="format-option active"
                        data-format="unite"
                        data-price="${unitPrice}"
                    >

                        <span class="format-name">
                            À l'unité
                        </span>

                        <span class="format-price">
                            ${formatPrice(unitPrice)}
                        </span>

                    </button>



                    <!-- QUART -->

                    <button
                        class="format-option"
                        data-format="quart"
                        data-price="${quartPrice}"
                    >

                        <span class="format-name">
                            ¼ carton
                        </span>

                        <span class="format-price">
                            ${formatPrice(quartPrice)}
                        </span>

                    </button>



                    <!-- DEMI -->

                    <button
                        class="format-option"
                        data-format="demi"
                        data-price="${demiPrice}"
                    >

                        <span class="format-name">
                            ½ carton
                        </span>

                        <span class="format-price">
                            ${formatPrice(demiPrice)}
                        </span>

                    </button>



                    <!-- CARTON -->

                    <button
                        class="format-option"
                        data-format="carton"
                        data-price="${cartonPrice}"
                    >

                        <span class="format-name">
                            Carton
                        </span>

                        <span class="format-price">
                            ${formatPrice(cartonPrice)}
                        </span>

                    </button>


                </div>



                <!-- ================= PRIX ================= -->

                <div class="price-line">

                    <span>
                        Prix
                    </span>

                    <strong id="selected-price">
                        ${formatPrice(unitPrice)}
                    </strong>

                </div>



                <!-- ================= QUANTITE ================= -->

                <div class="quantity-row">

                    <span class="quantity-label">
                        Quantité
                    </span>


                    <div class="quantity-control">

                        <button
                            type="button"
                            id="minus-btn"
                            class="quantity-btn"
                        >
                            −
                        </button>


                        <span
                            id="quantity"
                            class="quantity-value"
                        >
                            1
                        </span>


                        <button
                            type="button"
                            id="plus-btn"
                            class="quantity-btn"
                        >
                            +
                        </button>

                    </div>

                </div>



                <!-- ================= TOTAL ================= -->

                <div class="total-box">

                    <div>

                        <span class="total-label">
                            Total
                        </span>

                        <small id="total-detail">
                            1 × ${formatPrice(unitPrice)}
                        </small>

                    </div>


                    <strong id="total-price">
                        ${formatPrice(unitPrice)}
                    </strong>

                </div>



                <!-- ================= PANIER ================= -->

                <button
                    type="button"
                    id="add-to-cart"
                    class="add-cart-btn"
                >

                    🛒 Ajouter au panier

                </button>


            </div>

        </div>

    `;


    // =================================================
    // VARIABLES
    // =================================================

    let selectedFormat = "unite";

    let selectedPrice = unitPrice;

    let quantity = 1;


    const formatButtons =
        document.querySelectorAll(
            ".format-option"
        );


    const quantityDisplay =
        document.getElementById(
            "quantity"
        );


    const selectedPriceDisplay =
        document.getElementById(
            "selected-price"
        );


    const totalPriceDisplay =
        document.getElementById(
            "total-price"
        );


    const totalDetail =
        document.getElementById(
            "total-detail"
        );


    const minusButton =
        document.getElementById(
            "minus-btn"
        );


    const plusButton =
        document.getElementById(
            "plus-btn"
        );


    const addCartButton =
        document.getElementById(
            "add-to-cart"
        );


    // =================================================
    // FORMATAGE DES PRIX
    // =================================================

    function formatPrice(price) {

        return Number(price).toLocaleString(
            "fr-FR"
        ) + " F";

    }


    // =================================================
    // CALCUL DU TOTAL
    // =================================================

    function updateTotal() {

        const total =
            selectedPrice * quantity;


        selectedPriceDisplay.textContent =
            formatPrice(selectedPrice);


        quantityDisplay.textContent =
            quantity;


        totalPriceDisplay.textContent =
            formatPrice(total);


        totalDetail.textContent =
            `${quantity} × ${formatPrice(selectedPrice)}`;

    }


    // =================================================
    // CHOIX DU FORMAT
    // =================================================

    formatButtons.forEach(button => {

        button.addEventListener(
            "click",
            () => {


                // Retirer active

                formatButtons.forEach(btn => {

                    btn.classList.remove(
                        "active"
                    );

                });


                // Activer le bouton choisi

                button.classList.add(
                    "active"
                );


                // Récupérer les informations

                selectedFormat =
                    button.dataset.format;


                selectedPrice =
                    Number(
                        button.dataset.price
                    );


                // Réinitialiser quantité

                quantity = 1;


                updateTotal();

            }
        );

    });


    // =================================================
    // BOUTON -
    // =================================================

    minusButton.addEventListener(
        "click",
        () => {

            if (quantity > 1) {

                quantity--;

                updateTotal();

            }

        }
    );


    // =================================================
    // BOUTON +
    // =================================================

    plusButton.addEventListener(
        "click",
        () => {

            quantity++;

            updateTotal();

        }
    );


    // =================================================
    // AJOUT AU PANIER
    // =================================================

    addCartButton.addEventListener(
        "click",
        () => {


            // Récupérer panier existant

            let cart =
                JSON.parse(
                    localStorage.getItem(
                        "caveRoyalCart"
                    )
                ) || [];


            // Produit à ajouter

            const cartItem = {

                id: String(product.id),

                name: product.name,

                image: product.image,

                format: selectedFormat,

                formatName:
                    getFormatName(
                        selectedFormat
                    ),

                price: selectedPrice,

                quantity: quantity,

                total:
                    selectedPrice * quantity

            };


            // Vérifier si le même produit
            // avec le même format existe déjà

            const existingIndex =
                cart.findIndex(item =>

                    String(item.id) ===
                    String(product.id)

                    &&

                    item.format ===
                    selectedFormat

                );


            if (existingIndex !== -1) {


                // Augmenter la quantité

                cart[existingIndex].quantity +=
                    quantity;


                cart[existingIndex].total =
                    cart[existingIndex].quantity *
                    cart[existingIndex].price;


            } else {


                // Ajouter nouveau produit

                cart.push(cartItem);

            }


            // Sauvegarder

            localStorage.setItem(
                "caveRoyalCart",
                JSON.stringify(cart)
            );


            // Mise à jour compteur

            updateCartCount();


            // Animation bouton

            addCartButton.textContent =
                "✓ Ajouté au panier";


            addCartButton.classList.add(
                "added"
            );


            setTimeout(() => {

                addCartButton.innerHTML =
                    "🛒 Ajouter au panier";

                addCartButton.classList.remove(
                    "added"
                );

            }, 1800);

        }
    );


    // =================================================
    // NOM DU FORMAT
    // =================================================

    function getFormatName(format) {

        const names = {

            unite: "À l'unité",

            quart: "¼ carton",

            demi: "½ carton",

            carton: "Carton"

        };


        return names[format] || format;

    }


    // =================================================
    // COMPTEUR PANIER
    // =================================================

    function updateCartCount() {

        const cartCount =
            document.getElementById(
                "cart-count"
            );


        if (!cartCount) return;


        const cart =
            JSON.parse(
                localStorage.getItem(
                    "caveRoyalCart"
                )
            ) || [];


        const totalQuantity =
            cart.reduce(
                (total, item) =>
                    total + Number(item.quantity),
                0
            );


        cartCount.textContent =
            totalQuantity;

    }


    // =================================================
    // INITIALISATION
    // =================================================

    updateTotal();

    updateCartCount();

}