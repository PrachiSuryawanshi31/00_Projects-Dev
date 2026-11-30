// 1. Data Array - Contains all product details
const balconyItems = [
    { id:"bed_1",name: "Bed", price: "70,949", img: "../../assets/images/StorageFurniture/BedroomStorage/bed.jpg" },
    { id:"bed_2",name: "Bedside Table", price: "21,899", img: "../../assets/images/StorageFurniture/BedroomStorage/bedsidetable.jpg" },
    { id:"bed_3",name: "BookShelf", price: "31,999", img: "../../assets/images/StorageFurniture/BedroomStorage/bookshelf.jpg" },
    { id:"bed_4",name: "Bathroom Sink", price: "43,549", img: "../../assets/images/StorageFurniture/BedroomStorage/bathroomsink.jpg" },
    { id:"bed_5",name: "Chest Drawer", price: "19,279", img: "../../assets/images/StorageFurniture/BedroomStorage/chestdrawer.jpg" },
    { id:"bed_6",name: "Coupboard with Seating", price: "68,549", img: "../../assets/images/StorageFurniture/BedroomStorage/cuboardwithseating.jpg" },
    { id:"bed_7",name: "Dressing Table", price: "25,499", img: "../../assets/images/StorageFurniture/BedroomStorage/dressingtable.jpg" },
    { id:"bed_8",name: "Jewellery Organizer", price: "6,479", img: "../../assets/images/StorageFurniture/BedroomStorage/jewelleryorganizer.jpg" },
    { id:"bed_9",name: "Laundry Basket", price: "6,299", img: "../../assets/images/StorageFurniture/BedroomStorage/laundrybasket.jpg" },
    { id:"bed_10",name: "Laundry Furniture", price: "8,499", img: "../../assets/images/StorageFurniture/BedroomStorage/laundryfurniture.jpg" },
    { id:"bed_11",name: "Makeup Vanity", price: "33,899", img: "../../assets/images/StorageFurniture/BedroomStorage/makeupvanity.jpg" },

    { id:"bed_12",name: "Shoe Cabinet", price: "13,990", img: "../../assets/images/StorageFurniture/BedroomStorage/minishoecabinet.jpg" },
    { id:"bed_13",name: "Modern Vanity", price: "91,599", img: "../../assets/images/StorageFurniture/BedroomStorage/modernvanity.jpg" },
    { id:"bed_14",name: "Night Stand", price: "12,750", img: "../../assets/images/StorageFurniture/BedroomStorage/nightstand.jpg" },
    { id:"bed_15",name: "Storage Bed", price: "52,499", img: "../../assets/images/StorageFurniture/BedroomStorage/storagebed.jpg" },
    { id:"bed_16",name: "Trunk Box", price: "9,790", img: "../../assets/images/StorageFurniture/BedroomStorage/trunkbox.jpg" },
    { id:"bed_17",name: "Vanity", price: "28,549", img: "../../assets/images/StorageFurniture/BedroomStorage/vanity.jpg" },
    { id:"bed_18",name: "Storage Bench", price: "10,172", img: "../../assets/images/StorageFurniture/BedroomStorage/storagebench.jpg" },
    { id:"bed_19",name: "Wardrobe", price: "79,789", img: "../../assets/images/StorageFurniture/BedroomStorage/wardrobe.jpg" },
    { id:"bed_20",name: "Storage Bench", price: "22,890", img: "../../assets/images/StorageFurniture/BedroomStorage/storagebench2.jpg" },
    { id:"bed_21",name: "Modern Wardrobe",price:"74,549",img:"../../assets/images/StorageFurniture/BedroomStorage/modernwardrobe.jpg"}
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