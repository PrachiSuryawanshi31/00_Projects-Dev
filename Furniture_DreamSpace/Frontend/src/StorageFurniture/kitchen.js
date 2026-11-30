// 1. Data Array - Contains all product details
const balconyItems = [
    { id:"kitchen_1",name: "Cap Stand", price: "13,049", img: "../../assets/images/StorageFurniture/KitchenStorage/CapStand.jpg" },
    { id:"kitchen_2",name: "Sponge Holder", price: "499", img: "../../assets/images/StorageFurniture/KitchenStorage/cisilySpongeholder.jpg" },
    { id:"kitchen_3",name: "Corner Storage", price: "3,999", img: "../../assets/images/StorageFurniture/KitchenStorage/cornerstorage.jpg" },
    { id:"kitchen_4",name: "Crockery Storage", price: "10,549", img: "../../assets/images/StorageFurniture/KitchenStorage/crockerystorage.jpg" },
    { id:"kitchen_5",name: "Crops Holder", price: "1,279", img: "../../assets/images/StorageFurniture/KitchenStorage/cropsholder.jpg" },
    { id:"kitchen_6",name: "Cutlery Storage", price: "16,549", img: "../../assets/images/StorageFurniture/KitchenStorage/cutlerystorage.jpg" },
    { id:"kitchen_7",name: "Dishes Stand", price: "2,899", img: "../../assets/images/StorageFurniture/KitchenStorage/dishesstand.jpg" },
    { id:"kitchen_8",name: "Organizer", price: "23,479", img: "../../assets/images/StorageFurniture/KitchenStorage/extraspace.jpg" },
    { id:"kitchen_9",name: "Fruits Cabinet", price: "4,899", img: "../../assets/images/StorageFurniture/KitchenStorage/fruitscabinate.jpg" },
    { id:"kitchen_10",name: "Storage Cabinet",price:"27,899",img:"../../assets/images/StorageFurniture/KitchenStorage/storagecabinet.jpg"},
    
    { id:"kitchen_11",name: "Kitchen", price: "83,899", img: "../../assets/images/StorageFurniture/KitchenStorage/kitchen.jpg" },
    { id:"kitchen_12",name: "Kitchen Corner", price: "5,990", img: "../../assets/images/StorageFurniture/KitchenStorage/kitchencorner.jpg" },
    { id:"kitchen_13",name: "Lazy Susan Kitchen", price: "9,979", img: "../../assets/images/StorageFurniture/KitchenStorage/lazysusankitchen.jpg" },
    { id:"kitchen_14",name: "Shelves", price: "12,750", img: "../../assets/images/StorageFurniture/KitchenStorage/shelves.jpg" },
    { id:"kitchen_15",name: "Small Kitchen Storage", price: "30,499", img: "../../assets/images/StorageFurniture/KitchenStorage/smallkitchenstorages.jpg" },
    { id:"kitchen_16",name: "Spice Rack", price: "4,900", img: "../../assets/images/StorageFurniture/KitchenStorage/spicerack.jpg" },
    { id:"kitchen_17",name: "Wall Cabinet", price: "18,549", img: "../../assets/images/StorageFurniture/KitchenStorage/wallcabinet2.jpg" },
    { id:"kitchen_18",name: "Storage Cabinet", price: "13,179", img: "../../assets/images/StorageFurniture/KitchenStorage/StorageCabinate.jpg" },
    { id:"kitchen_19",name: "Utensil Basket", price: "989", img: "../../assets/images/StorageFurniture/KitchenStorage/utensilbasket.jpg" },
    { id:"kitchen_20",name: "Wall Cabinet", price: "23,890", img: "../../assets/images/StorageFurniture/KitchenStorage/wallcabinet.jpg" },
    { id:"kitchen_21",name: "Spoon Holder",price:"349",img:"../../assets/images/StorageFurniture/KitchenStorage/spoonholder.jpg"}
];



//search box section
const searchBox = document.getElementById("search");
const items = document.querySelectorAll("#items .item");

searchBox.addEventListener("keyup", function () {

  let value = searchBox.value.toLowerCase();

    if (value === "") {
        items.forEach(item => {
        item.style.display = "none";
        });
        return;
    }

  items.forEach(item => {

    if (item.textContent.toLowerCase().includes(value)) {
      item.style.display = "block";
    }
    else {
      item.style.display = "none";
    }
  });
});


//NavBar Section
const buttons = document.querySelectorAll('.nav_bar button');

let activeList = null; //now which list is open then track it

buttons.forEach((btn) => {
    const prefix = btn.id.replace('_btn', ''); 
    const list = document.getElementById(prefix + '_list');

    //MouseOver -> show(if not active)
    btn.addEventListener('mouseover', () => {
        if (activeList !== list) {
            list.classList.add('show_element');
            list.classList.remove('hide_element');
        }
    });

    //MouseOut -> hide(if not active)
    btn.addEventListener('mouseout', () => {
        if (activeList !== list) {
            list.classList.remove('show_element');
            list.classList.add('hide_element');
        }
    });

    //NavBar Button Clicked
    btn.addEventListener('click', () => {
        if (activeList === list) {

            //if previous list open then close it
            list.classList.remove('show_element');
            list.classList.add('hide_element');
            activeList = null;
        } else {
            //close the previous list
            if (activeList) {
                activeList.classList.remove('show_element');
                activeList.classList.add('hide_element');
            }

            //Open the new list
            list.classList.add('show_element');
            list.classList.remove('hide_element');
            activeList = list;
        }
    });

    const links = list.querySelectorAll('a');
    links.forEach(link => {
        link.addEventListener('click', () => {
            list.classList.remove('show_element');
            list.classList.add('hide_element');
            activeList = null;
        });
    });
});






// Initialize Page
document.addEventListener('DOMContentLoaded', () => {
    renderBalconyProducts();
    updateCartBadge(); 
});


function toggleWishlist(btn, id, name, price, img) {
    let wishlist = JSON.parse(localStorage.getItem('wishlist')) || [];
    
    // Check if the item is already in the wishlist (using ID)
   const index = wishlist.findIndex(item => item.id === id);

    if (index === -1) {
        // If not present, store the full object (img, price, name)
        const product = { id: id, name: name, price: price, img: img };
        wishlist.push(product);
        btn.classList.add('active'); // Turn heart logo into RED
        alert(name + " Added to Wishlist! ❤️");
    } 
    else
    {
        // If present, remove it using splice (1 means one item)
        wishlist.splice(index, 1);
        btn.classList.remove('active'); // Turn heart WHITE
        alert(name + " Removed from Wishlist.");
    }
    
    // Update LocalStorage
    localStorage.setItem('wishlist', JSON.stringify(wishlist));
}

// Render Function Update (To show red heart on page load)
function renderBalconyProducts() {
    const container = document.getElementById('balcony-container');
    if (!container) return;

    let wishlist = JSON.parse(localStorage.getItem('wishlist')) || [];
    container.innerHTML = ""; 

    balconyItems.forEach(item => {
        // Check if item is already in wishlist
        const isFav = wishlist.some(fav => fav.id === item.id) ? 'active' : '';

        container.innerHTML += `
            <div class="category-card">
                <button class="wishlist-heart ${isFav}" 
                    onclick="toggleWishlist(this, '${item.id}','${item.name}', '${item.price}', '${item.img}')">❤</button>
                
                <img src="${item.img}" alt="${item.name}" onerror="this.src='../assets/images/placeholder.jpg'">
                
                <div class="card-info">
                    <h3>${item.name}</h3>
                    <p class="price">₹${item.price} Onwards</p>
                    <div class="action-btns">
                        <button class="btn-cart" onclick="addToCart('${item.id}','${item.name}', '${item.price}', '${item.img}')">Add to Cart</button>
                        <button class="btn-buy" onclick="buyNow('${item.id}','${item.name}', '${item.price}', '${item.img}')">Buy Now</button>
                    </div>
                </div>
            </div>
        `;
    });
}





// Update the badge number
function updateCartBadge() {
    const cart = JSON.parse(localStorage.getItem('cart')) || [];
    const badge = document.getElementById('cart-count');
    
    if (badge) {
        if (cart.length > 0) {
            badge.textContent = cart.length;
            badge.style.display = 'block';
        } else {
            badge.style.display = 'none';
        }
    }
}

//Add to Cart Logic
function addToCart(id,name, price, img) {
    let cart = JSON.parse(localStorage.getItem('cart')) || [];
    const exists = cart.some(item => item.id === id);

    if (!exists) {
        // SAVING AS OBJECT ensures cart page shows images
        cart.push({ id:id,name: name, price: price, img: img });
        localStorage.setItem('cart', JSON.stringify(cart));
        updateCartBadge(); 
        alert(name + " added to Cart!");
    } else {
        alert(name + " is already in your cart.");
    }
}

//Buy Now Logic - For direct checkout
function buyNow(id, name, price, img) {
   
    // Create a special array to store only this specific product
    // This prevents old items in the cart from appearing during checkout (if desired)
    const singleProduct = [{
        id: id,
        name: name,
        price: price,
        img: img,
        qty: 1
    }];

   // This data must be stored in the 'cart' key because checkout.js reads from there
    localStorage.setItem('cart', JSON.stringify(singleProduct));

    // Redirect directly to the Checkout page
    window.location.href = "../CheckoutPage/checkout.html"; 
}


//Search Bar Logic
const searchInput = document.getElementById("search");
if (searchInput) {
    searchInput.addEventListener("keyup", function () {
        let value = searchInput.value.toLowerCase();
        const cards = document.querySelectorAll(".category-card");

        cards.forEach(card => {
            const title = card.querySelector("h3").textContent.toLowerCase();
            card.style.display = title.includes(value) ? "block" : "none";
        });
    });
}