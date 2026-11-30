// 1. Data Array - Contains all product details
const balconyItems = [
    { id:"lamp_1",name: "Decor Light", price: "4,990", img: "../../assets/images/Lightings&Decor/Lamps&Lightings/decorlights.jpg" },
    { id:"lamp_2",name: "3D Light", price: "17,789", img: "../../assets/images/Lightings&Decor/Lamps&Lightings/3Dlights.jpg" },
    { id:"lamp_3",name: "Minilight", price: "2,959", img: "../../assets/images/Lightings&Decor/Lamps&Lightings/minilight.jpg" },
    { id:"lamp_4",name: "Lamp", price: "4,500", img: "../../assets/images/Lightings&Decor/Lamps&Lightings/lamp2.jpg" },
    { id:"lamp_5",name: "Wall Light", price: "5,449", img: "../../assets/images/Lightings&Decor/Lamps&Lightings/walllight2.jpg" },
    { id:"lamp_6",name: "Heart Moon Lamp", price: "2,500", img: "../../assets/images/Lightings&Decor/Lamps&Lightings/heartmoonlamp.jpg" },
    { id:"lamp_7",name: "Ceramic Feathertable Lamp", price: "8,900", img: "../../assets/images/Lightings&Decor/Lamps&Lightings/ceramicfeathertablelamp.jpg" },
    { id:"lamp_8",name: "Lamp & Book Holder", price: "3,200", img: "../../assets/images/Lightings&Decor/Lamps&Lightings/lamp&bookholder.jpg" },
    { id:"lamp_9",name: "Hanging Lights", price: "5,899", img: "../../assets/images/Lightings&Decor/Lamps&Lightings/hanginglights.jpg" },
    { id:"lamp_10",name: "Hanging Lights", price: "1,800", img: "../../assets/images/Lightings&Decor/Lamps&Lightings/hanginglight2.jpg" },
    { id:"lamp_11",name: "Light Zumber", price: "18,990", img: "../../assets/images/Lightings&Decor/Lamps&Lightings/lightzumber2.jpg" },

    { id:"lamp_12",name: "Solar Lamp", price: "8,999", img: "../../assets/images/Lightings&Decor/Lamps&Lightings/solarlamp.jpg" },
    { id:"lamp_13",name: "Teddy light", price: "999", img: "../../assets/images/Lightings&Decor/Lamps&Lightings/teddylight.jpg" },
    { id:"lamp_14",name: "Light", price: "24,589", img: "../../assets/images/Lightings&Decor/Lamps&Lightings/light.jpg" },
    { id:"lamp_15",name: "Dimmable Light", price: "17,979", img: "../../assets/images/Lightings&Decor/Lamps&Lightings/dimmablelight.jpg" },
    { id:"lamp_16",name: "Wall  Light", price: "2,900", img: "../../assets/images/Lightings&Decor/Lamps&Lightings/walllight.jpg" },
    { id:"lamp_17",name: "Lamp", price: "3,200", img: "../../assets/images/Lightings&Decor/Lamps&Lightings/lamp.jpg" },
    { id:"lamp_18",name: "Evil Light", price: "2,500", img: "../../assets/images/Lightings&Decor/Lamps&Lightings/evillight.jpg" },
    { id:"lamp_19",name: "Decor Lamp", price: "3,249", img: "../../assets/images/Lightings&Decor/Lamps&Lightings/palnalamp.jpg" },
    { id:"lamp_20",name: "Table Light", price: "2,999", img: "../../assets/images/Lightings&Decor/Lamps&Lightings/tablelight.jpg" },
    { id:"lamp_21",name: "Zumber", price: "13,990", img: "../../assets/images/Lightings&Decor/Lamps&Lightings/lightzumber.jpg" }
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