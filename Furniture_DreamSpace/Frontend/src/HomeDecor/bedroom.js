// 1. Data Array - Contains all product details
const balconyItems = [
    { id:"bedroom_1",name: "King Bed", price: "62,990", img: "../../assets/images/HomeDecor/BedRoom/bed.jpg" },
    { id:"bedroom_2",name: "Table Lamp", price: "4,989", img: "../../assets/images/HomeDecor/BedRoom/bedsidelamp2.jpg" },
    { id:"bedroom_3",name: "BedSide Table", price: "9,249", img: "../../assets/images/HomeDecor/BedRoom/bedSideTable4.jpg" },
    { id:"bedroom_4",name: "Book Shelf", price: "10,589", img: "../../assets/images/HomeDecor/BedRoom/bookshelf2.jpg" },
    { id:"bedroom_5",name: "Arm Chair", price: "14,849", img: "../../assets/images/HomeDecor/BedRoom/chair.jpg" },
    { id:"bedroom_6",name: "Mirror", price: "5,299", img: "../../assets/images/HomeDecor/BedRoom/mirror.jpg" },
    { id:"bedroom_7",name: "Clock", price: "7,500", img: "../../assets/images/HomeDecor/BedRoom/clock.jpg" },
    { id:"bedroom_8",name: "Bed wit Storage", price: "80,099", img: "../../assets/images/HomeDecor/BedRoom/storageBed.jpg" },
    { id:"bedroom_9",name: "Dressing Table", price: "20,990", img: "../../assets/images/HomeDecor/BedRoom/dressingtable.jpg" },

    { id:"bedroom_10",name: "Loung Chair", price: "22,489", img: "../../assets/images/HomeDecor/BedRoom/loungchair.jpg" },
    { id:"bedroom_11",name: "Premium Wardrobe", price: "96,499", img: "../../assets/images/HomeDecor/BedRoom/wardrobe3.jpg" },
    { id:"bedroom_12",name: "Wall Bird Light", price: "999", img: "../../assets/images/HomeDecor/BedRoom/lamplight.jpg" },
    { id:"bedroom_13",name: "Mirror", price: "10,999", img: "../../assets/images/HomeDecor/BedRoom/mirror3.jpg" },
    { id:"bedroom_14",name: "Pillows", price: "4,799", img: "../../assets/images/HomeDecor/BedRoom/pillows.jpg" },
    { id:"bedroom_15",name: "Floor Rug", price: "3,199", img: "../../assets/images/HomeDecor/BedRoom/rug.jpg" },
    { id:"bedroom_16",name: "Storage Bench", price: "13,500", img: "../../assets/images/HomeDecor/BedRoom/storageBench.jpg" },
    { id:"bedroom_17",name: "Study Table", price: "21,199", img: "../../assets/images/HomeDecor/BedRoom/studytable2.jpg" },
    { id:"bedroom_18",name: "TV Stand", price: "28,990", img: "../../assets/images/HomeDecor/BedRoom/tvstand2.jpg" },
    { id:"bedroom_19",name: "Wardrobe", price: "67,500", img: "../../assets/images/HomeDecor/BedRoom/wardrobe.jpg" },
    { id:"bedroom_20",name: "Mattress", price: "25,789", img: "../../assets/images/HomeDecor/BedRoom/mattress.jpg" },
    { id:"bedroom_21",name: "Corner Table", price: "18,990", img: "../../assets/images/HomeDecor/BedRoom/cornertable.jpg" }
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