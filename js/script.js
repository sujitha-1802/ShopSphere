// ================= STORAGE HELPERS =================
function getCart() {
    return JSON.parse(localStorage.getItem("cart")) || [];
}
function setCart(cart) {
    localStorage.setItem("cart", JSON.stringify(cart));
}
function getWishlist() {
    return JSON.parse(localStorage.getItem("wishlist")) || [];
}
function setWishlist(wishlist) {
    localStorage.setItem("wishlist", JSON.stringify(wishlist));
}

// ================= ADD TO CART =================
document.querySelectorAll(".product-card .add-cart-btn").forEach((button) => {
    button.addEventListener("click", () => {
        const card = button.closest(".product-card");

        const product = {
            id: card.dataset.id,
            name: card.querySelector("h3").innerText,
            price: card.querySelector("p").innerText,
            image: card.querySelector("img").src
        };

        const cart = getCart();
        cart.push(product);
        setCart(cart);

        alert(product.name + " added to cart!");
    });
});

// ================= WISHLIST TOGGLE =================
function refreshWishlistIcons() {
    const wishlist = getWishlist();
    document.querySelectorAll(".product-card[data-id]").forEach((card) => {
        const btn = card.querySelector(".wishlist-btn");
        if (!btn) return;
        const icon = btn.querySelector("i");
        const inWishlist = wishlist.some((item) => item.id === card.dataset.id);
        btn.classList.toggle("active", inWishlist);
        icon.className = inWishlist ? "fa-solid fa-heart" : "fa-regular fa-heart";
    });
}

document.querySelectorAll(".product-card .wishlist-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
        const card = btn.closest(".product-card");
        const id = card.dataset.id;
        let wishlist = getWishlist();
        const exists = wishlist.some((item) => item.id === id);

        if (exists) {
            wishlist = wishlist.filter((item) => item.id !== id);
        } else {
            wishlist.push({
                id,
                name: card.querySelector("h3").innerText,
                price: card.querySelector("p").innerText,
                image: card.querySelector("img").src
            });
        }

        setWishlist(wishlist);
        refreshWishlistIcons();
    });
});

refreshWishlistIcons();

// ================= CATEGORY FILTER (products page) =================
const urlParams = new URLSearchParams(window.location.search);
const selectedCategory = urlParams.get("category");

if (selectedCategory) {
    document.querySelectorAll(".product-card[data-category]").forEach((card) => {
        if (card.dataset.category !== selectedCategory) {
            card.style.display = "none";
        }
    });

    const heading = document.querySelector(".section-title");
    if (heading) {
        heading.textContent = selectedCategory;
    }
}
