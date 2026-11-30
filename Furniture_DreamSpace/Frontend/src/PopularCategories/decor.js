// 1. Data Array - Contains all product details
const decorItems = [
    { id:"decor_1",name: "3D Metal Wall Art", price: "46,149", img: "../../assets/images/Decor/3dmetalwallart.jpg" },
    { id:"decor_2",name: "Candle Holders", price: "18,999", img: "../../assets/images/Decor/candleholders.jpg" },
    { id:"decor_3",name: "Clock", price: "79,789", img: "../../assets/images/Decor/clock.jpg" },
    { id:"decor_4",name: "Crochet Baskets", price: "42,849", img: "../../assets/images/Decor/crochetedbasket.jpg" },
    { id:"decor_5",name: "Crochet Vanity Mirror", price: "45,279", img: "../../assets/images/Decor/crochetvanitymirror.jpg" },
    { id:"decor_6",name: "Decorative Trays", price: "36,949", img: "../../assets/images/Decor/decorativetrays.jpg" },
    { id:"decor_7",name: "Decor Piece", price: "43,899", img: "../../assets/images/Decor/decorpiece.jpg" },
    { id:"decor_8",name: "Dotty Candle Warmer Lamp", price: "29,479", img: "../../assets/images/Decor/dottycandlewarmerlamp.jpg" },
    { id:"decor_9",name: "Plant Pot", price: "51,279", img: "../../assets/images/Decor/fauxpottedphilodendronplant.jpg" },
    { id:"decor_10",name: "Floor Lamp", price: "74,699", img: "../../assets/images/Decor/floorlamp.jpg" },
    
    { id:"decor_11",name: "GreenWhite Decor Pieces", price: "77,899", img: "../../assets/images/Decor/greenwhitedecor.jpg" },
    { id:"decor_12",name: "Multi Organizer", price: "25,799", img: "../../assets/images/Decor/homedecor.jpg" },
    { id:"decor_13",name: "Storage Box", price: "37,789", img: "../../assets/images/Decor/homedecoratingitem.jpg" },
    { id:"decor_14",name: "2 Storage Box Set", price: "28,950", img: "../../assets/images/Decor/homerootssetbox.jpg" },
    { id:"decor_15",name: "Metal Napkin Holder", price: "57,899", img: "../../assets/images/Decor/metalnapkinholder.jpg" },
    { id:"decor_16",name: "Bridge Plant Organizer", price: "29,900", img: "../../assets/images/Decor/miniplantholder.jpg" },
    { id:"decor_17",name: "Mini Plant Holder", price: "89,549", img: "../../assets/images/Decor/miniplantholdrers.jpg" },
    { id:"decor_18",name: "Mandala Wall Art", price: "97,899", img: "../../assets/images/Decor/painting.jpg" },
    { id:"decor_19",name: "Hanging Plant Holders", price: "35,789", img: "../../assets/images/Decor/plantholder.jpg" },
    { id:"decor_20",name: "Wooden Multi Organizer", price: "29,390", img: "../../assets/images/Decor/thingsorganizer.jpg" },
    { id:"decor_21",name: "Trunkart (Storage Box)",price:"85,949",img:"../../assets/images/Decor/trunkart.jpg"}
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