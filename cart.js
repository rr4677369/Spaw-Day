
let cart = JSON.parse(localStorage.getItem("spawDayCart")) || [];

const shippingFee = 12;
const discountRate = 0;

function saveCart() {
    localStorage.setItem("spawDayCart", JSON.stringify(cart));
}

function displayCart() {
    const cartItems = document.getElementById("cart-items");

    cartItems.innerHTML = "";

    if (cart.length === 0) {
        cartItems.innerHTML = '<p class="empty-cart">Your cart is empty.</p>';

        document.getElementById("subtotal").textContent = "0 SAR";
        document.getElementById("discount").textContent = "0 SAR";
        document.getElementById("shipping").textContent = "0 SAR";
        document.getElementById("total").textContent = "0 SAR";
        return;
    }

    let subtotal = 0;

    cart.forEach((item, index) => {
        subtotal += item.price * item.quantity;

        cartItems.innerHTML += `
            <div class="cart-item">

                <img src="${item.image || ''}" alt="${item.name}">

                <div class="item-details">
                    <h3>${item.name}</h3>
                    <p>${item.description || ""}</p>

                    <div class="quantity-controls">
                        <button onclick="changeQuantity(${index}, -1)">-</button>
                        <span>${item.quantity}</span>
                        <button onclick="changeQuantity(${index}, 1)">+</button>
                    </div>

                    <button class="remove-btn" onclick="removeItem(${index})">
                        Remove
                    </button>
                </div>

                <strong>${item.price * item.quantity} SAR</strong>

            </div>
        `;
    });

    const discount = subtotal * discountRate;
    const shipping = shippingFee;
    const total = subtotal - discount + shipping;

    document.getElementById("subtotal").textContent = subtotal + " SAR";
    document.getElementById("discount").textContent = discount + " SAR";
    document.getElementById("shipping").textContent = shipping + " SAR";
    document.getElementById("total").textContent = total + " SAR";
}

function changeQuantity(index, amount) {
    cart[index].quantity += amount;

    if (cart[index].quantity <= 0) {
        cart.splice(index, 1);
    }

    saveCart();
    displayCart();
}

function removeItem(index) {
    cart.splice(index, 1);

    saveCart();
    displayCart();
}

function clearCart() {
    cart = [];

    saveCart();
    displayCart();
}

function checkout() {
    if (cart.length === 0) {
        alert("Your cart is empty!");
        return;
    }

    const total = document.getElementById("total").textContent;

    alert("Thank you for choosing Spaw Day! Your total is " + total);

    clearCart();
}

displayCart();
