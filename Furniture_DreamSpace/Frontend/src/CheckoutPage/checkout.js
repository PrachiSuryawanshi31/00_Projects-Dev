
document.addEventListener('DOMContentLoaded', () => {
    console.log("DreamSpace Checkout Initialized");
    renderCheckout();
});

// 1. Main Function - Display items from the cart
function renderCheckout() {
    const itemsContainer = document.getElementById('checkout-items');
    const subTotalEl = document.getElementById('sub-total');
    const grandTotalEl = document.getElementById('grand-total');

    let cart = JSON.parse(localStorage.getItem('cart')) || [];
    let total = 0;

    if (cart.length === 0) {
        itemsContainer.innerHTML = `
            <div style="text-align:center; padding:40px;">
                <i class="fas fa-shopping-basket" style="font-size:3rem; color:#ccc;"></i>
                <p style="margin-top:10px; color:#888;">Your cart is empty!</p>
                <a href="../HomePage/index.html" style="color:#e67e22; text-decoration:none; font-weight:bold;">Shop Now</a>
            </div>`;
        if (subTotalEl) subTotalEl.innerText = "₹0";
        if (grandTotalEl) grandTotalEl.innerText = "₹0";
        return;
    }

    itemsContainer.innerHTML = "";

    cart.forEach((item, index) => {
        if (!item.qty) item.qty = 1;

        let cleanPrice = String(item.price).replace(/[^0-9]/g, '');
        let unitPrice = parseInt(cleanPrice) || 0;

        let itemTotal = unitPrice * item.qty;
        total += itemTotal;

        itemsContainer.innerHTML += `
            <div class="prod-row">
                <div class="prod-details">
                    <img src="${item.img || '../assets/images/placeholder.jpg'}" alt="${item.name}">
                    <div class="prod-name-price">
                        <h4>${item.name || 'Product'}</h4>
                        <p>₹${itemTotal.toLocaleString('en-IN')}</p>
                    </div>
                </div>

                <div class="qty-section">
                    <div class="qty-control">
                        <button type="button" class="qty-btn" onclick="updateQuantity(${index}, -1)">-</button>
                        <span class="qty-number">${item.qty}</span>
                        <button type="button" class="qty-btn" onclick="updateQuantity(${index}, 1)">+</button>
                    </div>
                </div>

                <div class="remove-section">
                    <button type="button" class="remove-btn" onclick="deleteItem(${index})" title="Remove Item">
                        <i class="fas fa-trash-alt"></i>
                    </button>
                </div>
            </div>
        `;
    });

    if (subTotalEl) subTotalEl.innerText = `₹${total.toLocaleString('en-IN')}`;
    if (grandTotalEl) grandTotalEl.innerText = `₹${total.toLocaleString('en-IN')}`;
}

// 2. Update Quantity
window.updateQuantity = function(index, change) {
    let cart = JSON.parse(localStorage.getItem('cart')) || [];
    if (cart[index]) {
        let currentQty = cart[index].qty || 1;
        let newQty = currentQty + change;
        if (newQty > 0) {
            cart[index].qty = newQty;
            localStorage.setItem('cart', JSON.stringify(cart));
            renderCheckout();
        }
    }
};

//3. Remove Item from Cart
window.deleteItem = function(index) {
    let cart = JSON.parse(localStorage.getItem('cart')) || [];
    cart.splice(index, 1);
    localStorage.setItem('cart', JSON.stringify(cart));
    renderCheckout();
};

// 4. Final Form Submission - To save order and go to Receipt page

const checkoutForm = document.getElementById('checkout-form');
if (checkoutForm) {
    checkoutForm.addEventListener('submit', async (e) => { // 'async' add kara
        e.preventDefault();

        let cart = JSON.parse(localStorage.getItem('cart')) || [];
        
        if (cart.length === 0) {
            alert("Please add items to your cart first!");
            return;
        }

        
        // 1. Combine all product names into one string
        const names = cart.map(item => item.name).join(", "); 

        // 2. Calculate the total quantity of all items
        const totalQty = cart.reduce((sum, item) => sum + (item.qty || 1), 0);
       
        // 3. Create data object matching the Backend 'Order.java'
        const orderData = {
            firstName: document.querySelector('input[placeholder="First Name"]').value,
            lastName: document.querySelector('input[placeholder="Last Name"]').value,
            email: document.querySelector('input[placeholder="Email Address"]').value,
            mobileNumber: document.getElementById('mobile-number').value,
            pincode: document.getElementById('pincode').value,
            city: document.querySelector('input[placeholder="City"]').value,
            address: document.querySelector('textarea').value,
            paymentMethod: document.querySelector('input[name="pay"]:checked').nextElementSibling.innerText,
            totalAmount: parseFloat(document.getElementById('grand-total').innerText.replace(/[^0-9.]/g, '')),
            productNames: names, 
            totalQuantity: totalQty
        };

        try {
            //Send POST request to Spring Boot API
            const response = await fetch("http://localhost:8080/order/place", {
                method: "POST",
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify(orderData)
            });

            if (response.ok) {
                const message = await response.text();
                console.log("Backend Response:", message); // "Order placed successfully"

                //Save order details in localStorage for the Receipt page
                const orderReceiptDetails = {
                    orderID: "DS" + Math.floor(Math.random() * 1000000),
                    customerName: orderData.firstName + " " + orderData.lastName,
                    address: orderData.address,
                    totalAmount: document.getElementById('grand-total').innerText,
                    items: cart 
                };
                localStorage.setItem('lastOrder', JSON.stringify(orderReceiptDetails));

                // Clear the cart and redirect to the Receipt page
                localStorage.removeItem('cart');
                window.location.href = "../ReceiptPage/receipt.html";
            } else {
                alert("Order saving failed on server!");
            }
        } catch (error) {
            console.error("Error:", error);
            alert("Connection error: Please check if the Backend server is running!");
        }
    });
}