// 1. Data Array - Contains all product details
const balconyItems = [
    { id:"expensive_1",name: "Anti-Queok Bookshelf", price: "65,990", img: "../../assets/images/NewArrivals/ExpensiveCollection/antiqueoakbookshelf.jpg" },
    { id:"expensive_2",name: "Bed", price: "64,900", img: "../../assets/images/NewArrivals/ExpensiveCollection/bed.jpg" },
    { id:"expensive_3",name: "Bespoke Office Desk", price: "48,000", img: "../../assets/images/NewArrivals/ExpensiveCollection/bespokeofficedesk.jpg" },
    { id:"expensive_4",name: "Designer Glass Display Unit", price: "25,500", img: "../../assets/images/NewArrivals/ExpensiveCollection/designerglassdisplayunit.jpg" },
    { id:"expensive_5",name: "Executive Chair", price: "30,500", img: "../../assets/images/NewArrivals/ExpensiveCollection/executivechair.jpg" },
    { id:"expensive_6",name: "Hand-Carved Mahogany Bed", price: "99,999", img: "../../assets/images/NewArrivals/ExpensiveCollection/hand-carvedmahoganybed.jpg" },
    { id:"expensive_7",name: "High-Gloss TV Unit", price: "80,000", img: "../../assets/images/NewArrivals/ExpensiveCollection/high-glossTVunit.jpg" },
    { id:"expensive_8",name: "Italian Designer Sofa", price: "90,200", img: "../../assets/images/NewArrivals/ExpensiveCollection/italiandesignersofa.jpg" },
    { id:"expensive_9",name: "Leather Sofa Recliner", price: "15,500", img: "../../assets/images/NewArrivals/ExpensiveCollection/leathersofarecliner.jpg" },
    { id:"expensive_10",name: "Luxury Bar Cabinet", price: "45,900", img: "../../assets/images/NewArrivals/ExpensiveCollection/luxurybarcabinet.jpg" },
    { id:"expensive_11",name: "Marble & Brass Coffee Table", price: "1,20,990", img: "../../assets/images/NewArrivals/ExpensiveCollection/marble&brasscoffeetable.jpg" },

    { id:"expensive_12",name: "Outdoor Furniture Set", price: "50,990", img: "../../assets/images/NewArrivals/ExpensiveCollection/Outdoorfurnitureset.jpg" },
    { id:"expensive_13",name: "Persian Display Cabinet", price: "31,900", img: "../../assets/images/NewArrivals/ExpensiveCollection/persiandisplaycabinet.jpg" },
    { id:"expensive_14",name: "Premium Gaming Desk", price: "72,500", img: "../../assets/images/NewArrivals/ExpensiveCollection/premiumgamingdesk.jpg" },
    { id:"expensive_15",name: "Smart Adjustable Bed", price: "1,50,500", img: "../../assets/images/NewArrivals/ExpensiveCollection/smartadjustablebed.jpg" },
    { id:"expensive_16",name: "Solid Marble Dining Table", price: "2,10,900", img: "../../assets/images/NewArrivals/ExpensiveCollection/solidmarblediningtable.jpg" },
    { id:"expensive_17",name: "Solid Teak Wood Dining Set", price: "44,200", img: "../../assets/images/NewArrivals/ExpensiveCollection/solidteakwooddiningset.jpg" },
    { id:"expensive_18",name: "Swarovski Crystal Stand", price: "25,000", img: "../../assets/images/NewArrivals/ExpensiveCollection/swarovskicrystalstand.jpg" },
    { id:"expensive_19",name: "Wall Decore Shelf", price: "94,000", img: "../../assets/images/NewArrivals/ExpensiveCollection/walldecoreshelf.jpg" },
    { id:"expensive_20",name: "War Brobe System", price: "3.50,990", img: "../../assets/images/NewArrivals/ExpensiveCollection/wardrobesystem.jpg" },
    { id:"expensive_21",name: "Woodside Board", price: "29,990", img: "../../assets/images/NewArrivals/ExpensiveCollection/woodsideboard.jpg" }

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