document.addEventListener('DOMContentLoaded', () => {
    displayWishlist();
});

function displayWishlist() {
    const container = document.getElementById('wishlist-items');
    let wishlist = JSON.parse(localStorage.getItem('wishlist')) || [];

    if (wishlist.length === 0) {
        container.innerHTML = `<div class="empty-msg"><h3>Your wishlist is empty 💔</h3></div>`;
        return;
    }

    container.innerHTML = "";
    wishlist.forEach((product, index) => {
        container.innerHTML += `
            <div class="wish-card">
                <img src="${product.img}" alt="${product.name}">
                <div class="wish-info">
                    <h3>${product.name}</h3>
                    <p class="price">₹${product.price}</p>
                </div>
                <div class="wish-actions">
                    <button class="btn-add-cart" onclick="moveToCart('${product.id}')">Add to Cart</button>
                    <button class="btn-remove" onclick="removeFromWishlist('${product.id}')">Remove</button>
                </div>
            </div>
        `;
    });
}

function removeFromWishlist(id) {
    let wishlist = JSON.parse(localStorage.getItem('wishlist')) || [];
    
    // Remove the item from wishlist using filter by ID
    wishlist = wishlist.filter(item => item.id !== id);
   
    localStorage.setItem('wishlist', JSON.stringify(wishlist));
    displayWishlist(); // Refresh the grid
}



function moveToCart(id) {
    let wishlist = JSON.parse(localStorage.getItem('wishlist')) || [];
    let cart = JSON.parse(localStorage.getItem('cart')) || [];

    // Find the specific product in the wishlist
    const productToAdd = wishlist.find(item => (item.id || item.name) === id);

    if (productToAdd) {
        const isAlreadyInCart = cart.some(item => (item.id || item.name) === id);

        if (!isAlreadyInCart) {
            // Add product to cart and update Local Storage
            cart.push(productToAdd);
           
            localStorage.setItem('cart', JSON.stringify(cart));
            alert(productToAdd.name + " added to cart! 🛒");
        }
        else 
        {
            alert("Already in cart!");
        }
    }
}