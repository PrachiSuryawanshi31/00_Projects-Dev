// 1. Data Array - Contains all product details
const balconyItems = [
    { id:"recliners_1",name: "Armless Standard Recliner", price: "46,149", img: "../../assets/images/Recliners/armlessstandardrecliner.jpg" },
    { id:"recliners_2",name: "Baby Rocking Chair", price: "18,999", img: "../../assets/images/Recliners/babyrockingchair.jpg" },
    { id:"recliners_3",name: "Recliner with Storage", price: "79,789", img: "../../assets/images/Recliners/comfyrecliner.jpg" },
    { id:"recliners_4",name: "Rabbit Rocking Chair", price: "42,849", img: "../../assets/images/Recliners/cuterabbitrockingchair.jpg" },
    { id:"recliners_5",name: "Nordic Leisure Rocker Chair", price: "45,279", img: "../../assets/images/Recliners/greenNordicLeisureRosckerchair.jpg" },
    { id:"recliners_6",name: "Green Comfortable Recliner", price: "36,949", img: "../../assets/images/Recliners/greenrecliner.jpg" },
    { id:"recliners_7",name: "Hokku Recliner", price: "43,899", img: "../../assets/images/Recliners/hokkudesignrecliner.jpg" },
    { id:"recliners_8",name: "Jamilla Recliner", price: "29,479", img: "../../assets/images/Recliners/jamillarecliner.jpg" },
    { id:"recliners_9",name: "Latitude Run Manual Recliner", price: "51,279", img: "../../assets/images/Recliners/latituderunmanualrecliner.jpg" },
    { id:"recliners_10",name: "Lazy Rocking Chair", price: "74,699", img: "../../assets/images/Recliners/lazyrockingchair.jpg" },
    
    { id:"recliners_11",name: "Leather Swivel Recliner chair", price: "77,899", img: "../../assets/images/Recliners/leatherswivelstandardrecliner.jpg" },
    { id:"recliners_12",name: "Modern Rocker", price: "25,799", img: "../../assets/images/Recliners/modernrocker.jpg" },
    { id:"recliners_13",name: "Multicolor Rocking Chair", price: "37,789", img: "../../assets/images/Recliners/multicolorrockingchair.jpg" },
    { id:"recliners_14",name: "Old Model Rocker", price: "28,950", img: "../../assets/images/Recliners/oldmodelrockingchair.jpg" },
    { id:"recliners_15",name: "Premium Recliner", price: "57,899", img: "../../assets/images/Recliners/premiumrecliner.jpg" },
    { id:"recliners_16",name: "Asthetic White Recliner", price: "29,900", img: "../../assets/images/Recliners/recliner.jpg" },
    { id:"recliners_17",name: "Recliner with Seating Chair", price: "89,549", img: "../../assets/images/Recliners/reclinerseating.jpg" },
    { id:"recliners_18",name: "Recliner Sofa", price: "97,899", img: "../../assets/images/Recliners/reclinersofa.jpg" },
    { id:"recliners_19",name: "Recliner", price: "35,789", img: "../../assets/images/Recliners/recliningchair.jpg" },
    { id:"recliners_20",name: "Recliner Chair", price: "29,390", img: "../../assets/images/Recliners/rockingchair.jpg" },
    { id:"recliners_21",name: "Leather Recliner",price:"85,949",img:"../../assets/images/Recliners/leatherrecliner.jpg"}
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