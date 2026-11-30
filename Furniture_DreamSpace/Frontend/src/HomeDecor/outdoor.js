// 1. Data Array - Contains all product details
const balconyItems = [
    { id:"outdoor_1",name: "Arm Chair", price: "17,990", img: "../../assets/images/HomeDecor/Outdoor/armchair.jpg" },
    { id:"outdoor_2",name: "Fire Pit", price: "12,899", img: "../../assets/images/HomeDecor/Outdoor/firePit.jpg" },
    { id:"outdoor_3",name: "Picninc Table", price: "8,999", img: "../../assets/images/HomeDecor/Outdoor/picnincTable.jpg" },
    { id:"outdoor_4",name: "Sofa", price: "61,549", img: "../../assets/images/HomeDecor/Outdoor/sofa.jpg" },
    { id:"outdoor_5",name: "Storage Box", price: "15,899", img: "../../assets/images/HomeDecor/Outdoor/storageBox.jpg" },
    { id:"outdoor_6",name: "Bar Set", price: "53,549", img: "../../assets/images/HomeDecor/Outdoor/barset.jpg" },
    { id:"outdoor_7",name: "Planter", price: "10,499", img: "../../assets/images/HomeDecor/Outdoor/planter.jpg" },
    { id:"outdoor_8",name: "Day Bed", price: "63,479", img: "../../assets/images/HomeDecor/Outdoor/dayBed.jpg" },
    { id:"outdoor_9",name: "Rugs", price: "6,299", img: "../../assets/images/HomeDecor/Outdoor/rugs.jpg" },
    { id:"outdoor_10",name: "Sun Lounger", price: "15,499", img: "../../assets/images/HomeDecor/Outdoor/sunLounger.jpg" },
    { id:"outdoor_11",name: "Outdoor Swing", price: "23,899", img: "../../assets/images/HomeDecor/Outdoor/outdoorSwing.jpg" },

    { id:"outdoor_12",name: "Plant Shelve", price: "13,990", img: "../../assets/images/HomeDecor/Outdoor/plantShelve.jpg" },
    { id:"outdoor_13",name: "Shelve", price: "4,599", img: "../../assets/images/HomeDecor/Outdoor/shelve.jpg" },
    { id:"outdoor_14",name: "Gazebo", price: "97,990", img: "../../assets/images/HomeDecor/Outdoor/gazebo.jpg" },
    { id:"outdoor_15",name: "Seating Area", price: "62,499", img: "../../assets/images/HomeDecor/Outdoor/seatingArea.jpg" },
    { id:"outdoor_16",name: "Rocking Chair", price: "14,899", img: "../../assets/images/HomeDecor/Outdoor/rocking_chair.jpg" },
    { id:"outdoor_17",name: "Swing Chair", price: "28,549", img: "../../assets/images/HomeDecor/Outdoor/swing_chair.jpg" },
    { id:"outdoor_18",name: "Outdoor Table", price: "7,199", img: "../../assets/images/HomeDecor/Outdoor/outdoor_table.jpg" },
    { id:"outdoor_19",name: "Pillow", price: "4,199", img: "../../assets/images/HomeDecor/Outdoor/pillow.jpg" },
    { id:"outdoor_20",name: "Rocking Bed", price: "42,890", img: "../../assets/images/HomeDecor/Outdoor/rockingbed.jpg" },
    { id:"outdoor_21",name: "Pergola",price:"24,549",img:"../../assets/images/HomeDecor/Outdoor/pergola.jpg"}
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