// 1. Data Array - Contains all product details
const balconyItems = [
    { id:"balcony_1",name: "Bean Bag", price: "3049", img: "../../assets/images/HomeDecor/Balcony/beanbag.jpg" },
    { id:"balcony_2",name: "Long Storage Bench", price: "12,899", img: "../../assets/images/HomeDecor/Balcony/bench.jpg" },
    { id:"balcony_3",name: "Bulb Lighting", price: "1,999", img: "../../assets/images/HomeDecor/Balcony/bulblight.jpg" },
    { id:"balcony_4",name: "Floor Rug", price: "1,549", img: "../../assets/images/HomeDecor/Balcony/floorrug.jpg" },
    { id:"balcony_5",name: "Mirror", price: "1,279", img: "../../assets/images/HomeDecor/Balcony/mirror.jpg" },
    { id:"balcony_6",name: "Coushions", price: "6,549", img: "../../assets/images/HomeDecor/Balcony/cushions.jpg" },
    { id:"balcony_7",name: "Folding Table", price: "10,499", img: "../../assets/images/HomeDecor/Balcony/foldingtable.jpg" },
    { id:"balcony_8",name: "Wall Light", price: "3479", img: "../../assets/images/HomeDecor/Balcony/light.jpg" },
    { id:"balcony_9",name: "Showpiece", price: "3,299", img: "../../assets/images/HomeDecor/Balcony/showpiece.jpg" },
    { id:"balcony_10",name: "Arm Chairs", price: "8,499", img: "../../assets/images/HomeDecor/Balcony/chairs.jpg" },
    { id:"balcony_11",name: "Bistro Table", price: "13,899", img: "../../assets/images/HomeDecor/Balcony/smallset.jpg" },

    { id:"balcony_12",name: "Plant Hanger", price: "1,990", img: "../../assets/images/HomeDecor/Balcony/hangingplant.jpg" },
    { id:"balcony_13",name: "Solar Lamp", price: "1,599", img: "../../assets/images/HomeDecor/Balcony/solarlamp.jpg" },
    { id:"balcony_14",name: "Rocking Chair", price: "12,750", img: "../../assets/images/HomeDecor/Balcony/rockingchair.jpg" },
    { id:"balcony_15",name: "Plant Stand", price: "2,499", img: "../../assets/images/HomeDecor/Balcony/plantstand2.jpg" },
    { id:"balcony_16",name: "Storage Bench", price: "4,900", img: "../../assets/images/HomeDecor/Balcony/storagebench.jpg" },
    { id:"balcony_17",name: "Swing Chair", price: "8,549", img: "../../assets/images/HomeDecor/Balcony/swingchair2.jpg" },
    { id:"balcony_18",name: "Center Table", price: "10,172", img: "../../assets/images/HomeDecor/Balcony/table.jpg" },
    { id:"balcony_19",name: "Round Bed", price: "34,789", img: "../../assets/images/HomeDecor/Balcony/roundbed.jpg" },
    { id:"balcony_20",name: "Mini Dining Set", price: "12,890", img: "../../assets/images/HomeDecor/Balcony/cocktailset.jpg" },
    { id:"balcony_21",name: "Swing Sofa",price:"24,549",img:"../../assets/images/HomeDecor/Balcony/swingsofa.jpg"}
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