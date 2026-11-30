document.addEventListener('DOMContentLoaded', () => {
    displayCart();
});

function displayCart() {
    const cartContainer = document.getElementById('cart-items');
    const totalAmountSpan = document.getElementById('total-amount');
    const totalItemsSpan = document.getElementById('total-items');
    const payableAmountSpan = document.getElementById('payable-amount');
    
    let cart = JSON.parse(localStorage.getItem('cart')) || [];
    let total = 0;

    cartContainer.innerHTML = "";

    //Hide summary if the cart is empty
    if (cart.length === 0) {
        cartContainer.innerHTML = `<div class="empty-msg"><h3>Your Cart is Empty! 🛒</h3></div>`;
        document.getElementById('summary-section').style.display = "none"; // कार्ट रिकामी असेल तर समरी लपवा
        return;
    }

    document.getElementById('summary-section').style.display = "block";

    cart.forEach((item, index) => {
        // Clean the price (e.g., "12,990" -> 12990)
        let cleanPrice = String(item.price || "0").replace(/,/g, '');
        let priceValue = parseInt(cleanPrice) || 0;
        total += priceValue;

        cartContainer.innerHTML += `
            <div class="cart-card">
                <img src="${item.img || '../assets/images/placeholder.jpg'}" alt="${item.name}">
                <div class="cart-info">
                    <h3>${item.name || 'Unknown Product'}</h3>
                    <p class="price">₹${item.price || '0'}</p>
                </div>
                <button class="btn-remove" onclick="removeFromCart('${index}')">Remove</button>
            </div>
        `;
    });

    // Update Values
    totalItemsSpan.innerText = cart.length;
    totalAmountSpan.innerText = `₹${total.toLocaleString('en-IN')}`;
    payableAmountSpan.innerText = `₹${total.toLocaleString('en-IN')}`;
}

function removeFromCart(index) {
    let cart = JSON.parse(localStorage.getItem('cart')) || [];

    cart.splice(index, 1);

    localStorage.setItem('cart', JSON.stringify(cart));
    displayCart();
    updateCartBadge();
}

function proceedToCheckout() {
    let cart = JSON.parse(localStorage.getItem('cart')) || [];
    
    if (cart.length === 0) {
        alert("Your cart is empty! Please add some furniture to continue. 🛒");
        return;
    }

    // Redirecting directly to checkout.html instead of saving data separately.
    // checkout.js will automatically fetch the data from 'cart' in localStorage.
    window.location.href = "../CheckoutPage/checkout.html"; 
}