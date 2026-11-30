// 1. Data Array - Contains all product details
const balconyItems = [
    { id:"kids_1",name: "Bed", price: "34,049", img: "../../assets/images/StorageFurniture/KidsStorage/bed.jpg" },
    { id:"kids_2",name: "Bag Hanger", price: "3,899", img: "../../assets/images/StorageFurniture/KidsStorage/baghanger.jpg" },
    { id:"kids_3",name: "Bedside Table", price: "5,989", img: "../../assets/images/StorageFurniture/KidsStorage/bedsidetable.jpg" },
    { id:"kids_4",name: "BookShelf", price: "18,549", img: "../../assets/images/StorageFurniture/KidsStorage/bookshelf.jpg" },
    { id:"kids_5",name: "Hanger", price: "7,279", img: "../../assets/images/StorageFurniture/KidsStorage/hanger.jpg" },
    { id:"kids_6",name: "Coupboard with Seating", price: "36,549", img: "../../assets/images/StorageFurniture/KidsStorage/bed2.jpg" },
    { id:"kids_7",name: "Hanging Storage Unit", price: "40,499", img: "../../assets/images/StorageFurniture/KidsStorage/hangingstorageunit.jpg" },
    { id:"kids_8",name: "House Bed", price: "30,479", img: "../../assets/images/StorageFurniture/KidsStorage/housebed.jpg" },
    { id:"kids_9",name: "Jungle GYM", price: "63,299", img: "../../assets/images/StorageFurniture/KidsStorage/junglegym.jpg" },
    { id:"kids_10",name: "Kids Desk", price: "28,499", img: "../../assets/images/StorageFurniture/KidsStorage/kidsdesk.jpg" },
    
    { id:"kids_11",name: "Mini Storage", price: "8,879", img: "../../assets/images/StorageFurniture/KidsStorage/ministorage.jpg" },
    { id:"kids_12",name: "Shoe Rack", price: "4,990", img: "../../assets/images/StorageFurniture/KidsStorage/shoerack.jpg" },
    { id:"kids_13",name: "Storage Organizer", price: "19,599", img: "../../assets/images/StorageFurniture/KidsStorage/storageorganizer.jpg" },
    { id:"kids_14",name: "Study Table", price: "21,750", img: "../../assets/images/StorageFurniture/KidsStorage/studytable.jpg" },
    { id:"kids_15",name: "Toy Organizer", price: "12,499", img: "../../assets/images/StorageFurniture/KidsStorage/toyorganizer.jpg" },
    { id:"kids_16",name: "Wardrobe", price: "47,900", img: "../../assets/images/StorageFurniture/KidsStorage/wardrobe.jpg" },
    { id:"kids_17",name: "Toy Storage", price: "18,549", img: "../../assets/images/StorageFurniture/KidsStorage/toystorage.jpg" },
    { id:"kids_18",name: "Toy Organizer", price: "9,172", img: "../../assets/images/StorageFurniture/KidsStorage/toyorganizer2.jpg" },
    { id:"kids_19",name: "Wardrobe", price: "34,789", img: "../../assets/images/StorageFurniture/KidsStorage/wardrobe2.jpg" },
    { id:"kids_20",name: "Storage Sofa", price: "29,890", img: "../../assets/images/StorageFurniture/KidsStorage/storagesofa.jpg" },
    { id:"kids_21",name: "Table",price:"54,549",img:"../../assets/images/StorageFurniture/KidsStorage/table.jpg"}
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