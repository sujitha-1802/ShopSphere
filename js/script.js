let cart = JSON.parse(localStorage.getItem("cart")) || [];

const buttons = document.querySelectorAll(".product-card button");

buttons.forEach((button) => {
    button.addEventListener("click", () => {

        const card = button.parentElement;

        const product = {
            name: card.querySelector("h3").innerText,
            price: card.querySelector("p").innerText,
            image: card.querySelector("img").src
        };

        cart.push(product);

        localStorage.setItem("cart", JSON.stringify(cart));

        alert(product.name + " added to cart!");
    });
});