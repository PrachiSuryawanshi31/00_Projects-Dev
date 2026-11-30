// 1. Data Array - Contains all product details
const balconyItems = [
    { id:"dining_1",name: "Appliance Garage", price: "15,049", img: "../../assets/images/KitchenDining/KitchenFurniture/appliancegarage4.jpg" },
    { id:"dining_2",name: "Bar Stools", price: "21,899", img: "../../assets/images/KitchenDining/KitchenFurniture/barstools.jpg" },
    { id:"dining_3",name: "Bottle Pullout", price: "7,499", img: "../../assets/images/KitchenDining/KitchenFurniture/bottlepullout.jpg" },
    { id:"dining_4",name: "Upper Cabinet", price: "33,549", img: "../../assets/images/KitchenDining/KitchenFurniture/cabinet2.jpg" },
    { id:"dining_5",name: "Corner Cabinet", price: "13,279", img: "../../assets/images/KitchenDining/KitchenFurniture/cornercabinet.jpg" },
    { id:"dining_6",name: "Counter", price: "36,549", img: "../../assets/images/KitchenDining/KitchenFurniture/counter.jpg" },
    { id:"dining_7",name: "Counter with Storage", price: "52,499", img: "../../assets/images/KitchenDining/KitchenFurniture/counterwithstorage.jpg" },
    { id:"dining_8",name: "Cup Holder", price: "3479", img: "../../assets/images/KitchenDining/KitchenFurniture/cupholder.jpg" },
    { id:"dining_9",name: "Cutlery Unit", price: "3,299", img: "../../assets/images/KitchenDining/KitchenFurniture/cutleryunit2.jpg" },
    { id:"dining_10",name: "Mini Cabinet", price: "9,999", img: "../../assets/images/KitchenDining/KitchenFurniture/minicabinet.jpg" },
    { id:"dining_11",name: "Pantry Unit", price: "23,899", img: "../../assets/images/KitchenDining/KitchenFurniture/pantryunit.jpg" },

    { id:"dining_12",name: "Prep Table", price: "14,990", img: "../../assets/images/KitchenDining/KitchenFurniture/preptable2.jpg" },
    { id:"dining_13",name: "Sink", price: "31,999", img: "../../assets/images/KitchenDining/KitchenFurniture/sink.jpg" },
    { id:"dining_14",name: "Spice Rack", price: "9,750", img: "../../assets/images/KitchenDining/KitchenFurniture/spicerack3.jpg" },
    { id:"dining_15",name: "Stools", price: "27,499", img: "../../assets/images/KitchenDining/KitchenFurniture/stools2.jpg" },
    { id:"dining_16",name: "Storage Rack", price: "2,899", img: "../../assets/images/KitchenDining/KitchenFurniture/storagerack.jpg" },
    { id:"dining_17",name: "Susan Cabinet", price: "9,549", img: "../../assets/images/KitchenDining/KitchenFurniture/susancabinet.jpg" },
    { id:"dining_18",name: "Trash", price: "2,172", img: "../../assets/images/KitchenDining/KitchenFurniture/trash.jpg" },
    { id:"dining_19",name: "Trolley Unit", price: "34,789", img: "../../assets/images/KitchenDining/KitchenFurniture/trolleyunit2.jpg" },
    { id:"dining_20",name: "Utility Cabinet", price: "32,890", img: "../../assets/images/KitchenDining/KitchenFurniture/utilitycabinet.jpg" },
    { id:"dining_21",name: "Wall Cabinet",price:"64,549",img:"../../assets/images/KitchenDining/KitchenFurniture/wallcabinet2.jpg"}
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