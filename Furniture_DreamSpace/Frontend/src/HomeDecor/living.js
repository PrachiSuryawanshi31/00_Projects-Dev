// 1. Data Array - Contains all product details
const balconyItems = [
    { id:"living_1",name: "Mini Chair (Pack of 4)", price: "10,990", img: "../../assets/images/HomeDecor/Living/chairs.jpg" },
    { id:"living_2",name: "Center Storage Table", price: "22,899", img: "../../assets/images/HomeDecor/Living/centerstoragetable.jpg" },
    { id:"living_3",name: "Coffee Table", price: "16,999", img: "../../assets/images/HomeDecor/Living/centerstoragetable3.jpg" },
    { id:"living_4",name: "Clock", price: "3,549", img: "../../assets/images/HomeDecor/Living/clock.jpg" },
    { id:"living_5",name: "Computer Desk", price: "15,899", img: "../../assets/images/HomeDecor/Living/computerdesk.jpg" },
    { id:"living_6",name: "Wooden & Glass Decor Piece", price: "3,549", img: "../../assets/images/HomeDecor/Living/decor.jpg" },
    { id:"living_7",name: "Folding Chairs(2 piece)", price: "10,499", img: "../../assets/images/HomeDecor/Living/foldingchairs2.jpg" },
    { id:"living_8",name: "Mini Bed", price: "63,479", img: "../../assets/images/HomeDecor/Living/minibed.jpg" },
    { id:"living_9",name: "Folding Table", price: "16,299", img: "../../assets/images/HomeDecor/Living/foldingtable.jpg" },
    { id:"living_10",name: "Mini Stools(6 Piece)", price: "15,499", img: "../../assets/images/HomeDecor/Living/ministools.jpg" },
    { id:"living_11",name: "Multi Holder Decor", price: "3,899", img: "../../assets/images/HomeDecor/Living/multiholder.jpg" },

    { id:"living_12",name: "Rocking Chair", price: "23,990", img: "../../assets/images/HomeDecor/Living/rockingchair2.jpg" },
    { id:"living_13",name: "SideBoard Cabinet", price: "44,599", img: "../../assets/images/HomeDecor/Living/sideboardcabinet.jpg" },
    { id:"living_14",name: "Side Table", price: "8,990", img: "../../assets/images/HomeDecor/Living/sidetable.jpg" },
    { id:"living_15",name: "Sofa", price: "92,499", img: "../../assets/images/HomeDecor/Living/sofa.jpg" },
    { id:"living_16",name: "Storage Chair", price: "14,899", img: "../../assets/images/HomeDecor/Living/storagechair.jpg" },
    { id:"living_17",name: "Storage Table", price: "8,549", img: "../../assets/images/HomeDecor/Living/storagetable.jpg" },
    { id:"living_18",name: "Table", price: "7,199", img: "../../assets/images/HomeDecor/Living/table.jpg" },
    { id:"living_19",name: "Vanity Table", price: "34,199", img: "../../assets/images/HomeDecor/Living/vanitytable.jpg" },
    { id:"living_20",name: "Minimalist Wall Decor", price: "42,890", img: "../../assets/images/HomeDecor/Living/walldecor.jpg" },
    { id:"living_21",name: "Wall Mounted Folding Table",price:"24,549",img:"../../assets/images/HomeDecor/Living/wallmountedfoldingtable.jpg"}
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