
let cart = JSON.parse(localStorage.getItem("spawDayCart")) || [];

function updateCartBadge() {
    const cartLink = document.querySelector('a[href="cart.html"]');
    if (!cartLink) return;

    const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
    cartLink.textContent = totalItems > 0 ? `Cart (${totalItems})` : "Cart";
}

function addToCart(productName, price) {

    const cards = document.querySelectorAll(".product-card");
    let image = "";
    let description = "";

    cards.forEach((card) => {
        const name = card.querySelector("h3").textContent.trim();

        if (name === productName) {
            image = card.querySelector("img").getAttribute("src");
            description = card.querySelector(".card-content p").textContent.trim();
        }
    });

    const existingItem = cart.find((item) => item.name === productName);

    if (existingItem) {
        existingItem.quantity += 1;
    } else {
        cart.push({
            name: productName,
            price: Number(price),
            quantity: 1,
            image: image,
            description: description
        });
    }

    localStorage.setItem("spawDayCart", JSON.stringify(cart));

    updateCartBadge();

    alert(`Added "${productName}" to cart!`);
}

updateCartBadge();
