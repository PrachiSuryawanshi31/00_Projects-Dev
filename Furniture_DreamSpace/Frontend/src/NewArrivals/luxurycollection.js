// 1. Data Array - Contains all product details
const balconyItems = [
    { id:"luxury_1",name: "Accent Arm Chair", price: "65,990", img: "../../assets/images/NewArrivals/LuxuryCollection/accentarmchair.jpg" },
    { id:"luxury_2",name: "Canopy Bed", price: "1,74,900", img: "../../assets/images/NewArrivals/LuxuryCollection/canopybed.jpg" },
    { id:"luxury_3",name: "Carved Table", price: "32,000", img: "../../assets/images/NewArrivals/LuxuryCollection/carvedtable.jpg" },
    { id:"luxury_4",name: "Chester Field Leather Sofa", price: "95,500", img: "../../assets/images/NewArrivals/LuxuryCollection/chesterfieldleathersofa.jpg" },
    { id:"luxury_5",name: "Crystal & Glass Side Table", price: "20,500", img: "../../assets/images/NewArrivals/LuxuryCollection/crystal&glasssidetable.jpg" },
    { id:"luxury_6",name: "Designer Book Shelf", price: "59,999", img: "../../assets/images/NewArrivals/LuxuryCollection/designerbookshelf.jpg" },
    { id:"luxury_7",name: "Designer Coffee Table", price: "40,000", img: "../../assets/images/NewArrivals/LuxuryCollection/designercoffeetable.jpg" },
    { id:"luxury_8",name: "Designer Shoe Cabinet", price: "90,200", img: "../../assets/images/NewArrivals/LuxuryCollection/designershoecabinet.jpg" },
    { id:"luxury_9",name: "Ergonomic Mesh Chair", price: "35,500", img: "../../assets/images/NewArrivals/LuxuryCollection/ergonomicmeshchair.jpg" },
    { id:"luxury_10",name: "Executive Office Desk", price: "2,45,900", img: "../../assets/images/NewArrivals/LuxuryCollection/executiveofficedesk.jpg" },
    
    { id:"luxury_11",name: "Glass & Metal TV Unit", price: "1,70,990", img: "../../assets/images/NewArrivals/LuxuryCollection/glass&metaltVunit.jpg" },
    { id:"luxury_12",name: "Gold-Trim Console Table", price: "23,990", img: "../../assets/images/NewArrivals/LuxuryCollection/gold-trimconsoletable.jpg" },
    { id:"luxury_13",name: "Italian Leather Cabinet", price: "31,900", img: "../../assets/images/NewArrivals/LuxuryCollection/italianleatherrecliner.jpg" },
    { id:"luxury_14",name: "Lotus LED Lamp", price: "13,500", img: "../../assets/images/NewArrivals/LuxuryCollection/lotusLEDlamp.jpg" },
    { id:"luxury_15",name: "Luxury Ottoman", price: "60,500", img: "../../assets/images/NewArrivals/LuxuryCollection/luxuryottoman.jpg" },
    { id:"luxury_16",name: "Marble Top Dining Table", price: "2,10,900", img: "../../assets/images/NewArrivals/LuxuryCollection/marbletopdiningtable.jpg" },
    { id:"luxury_17",name: "Mirrored Side Board", price: "69,200", img: "../../assets/images/NewArrivals/LuxuryCollection/mirroredsideboard.jpg" },
    { id:"luxury_18",name: "Tufted Dining Chairs", price: "45,000", img: "../../assets/images/NewArrivals/LuxuryCollection/tufteddiningchairs.jpg" },
    { id:"luxury_19",name: "Velvet Upholstered Bed", price: "1,64,000", img: "../../assets/images/NewArrivals/LuxuryCollection/velvetupholsteredbed.jpg" },
    { id:"luxury_20",name: "Wall-Mounted Display Cabinet", price: "1,60,990", img: "../../assets/images/NewArrivals/LuxuryCollection/wall-mounteddisplaycabinet.jpg" },
    { id:"luxury_21",name: "Walnut Wood Wardrobe", price: "3,99,990", img: "../../assets/images/NewArrivals/LuxuryCollection/walnutwoodwardrobe.jpg" }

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