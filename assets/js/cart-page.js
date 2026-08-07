const container =
    document.getElementById("cart-container");


let cart =
    JSON.parse(localStorage.getItem("cart")) || [];



if (cart.length === 0) {


    container.innerHTML =
        "<h3>Votre panier est vide</h3>";


}



cart.forEach(product => {


    container.innerHTML += `


<div class="card">


<img src="${product.image}">


<h3>
${product.name}
</h3>


<strong>

${product.price} FCFA

</strong>


</div>


`;

});





function sendWhatsApp() {


    let message =
        "Bonjour Cave Royal 🍋%0A%0A";


    cart.forEach(product => {


        message +=
            "- " + product.name +
            " : " + product.price +
            " FCFA%0A";


    });


    message +=
        "%0AJe souhaite passer commande.";



    window.open(

        "https://wa.me/2250556455249?text="
        + message,

        "_blank"

    );


}