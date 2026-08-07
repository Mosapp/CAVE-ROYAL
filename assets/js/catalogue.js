const container = document.getElementById("products-container");


products.forEach(product => {


    container.innerHTML += `


<a href="produit.html?id=${product.id}" class="product-link">


<div class="card">


<img src="${product.image}" alt="${product.name}">


<h3>
${product.name}
</h3>


<p>
${product.description}
</p>


<strong>
${product.price} FCFA
</strong>



</div>


</a>


`;


});