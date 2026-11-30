// 1. Data Array - Contains all product details
const balconyItems = [
    { id:"study_1",name: "Aesthetic Table", price: "10,990", img: "../../assets/images/Study/StudyTables&Chairs/aesthetictable.jpg" },
    { id:"study_2",name: "Book Rack", price: "4,900", img: "../../assets/images/Study/StudyTables&Chairs/bookrack.jpg" },
    { id:"study_3",name: "Kids Study Table", price: "5,000", img: "../../assets/images/Study/StudyTables&Chairs/kidsstudytable.jpg" },
    { id:"study_4",name: "Laptop Table", price: "8,500", img: "../../assets/images/Study/StudyTables&Chairs/laptoptable.jpg" },
    { id:"study_5",name: "Home Office Table", price: "20,500", img: "../../assets/images/Study/StudyTables&Chairs/homeofficetable.jpg" },
    { id:"study_6",name: "Luxury Table", price: "6,500", img: "../../assets/images/Study/StudyTables&Chairs/luxurytable.jpg" },
    { id:"study_7",name: "Modern Table", price: "14,900", img: "../../assets/images/Study/StudyTables&Chairs/moderntable.jpg" },
    { id:"study_8",name: "L-Shape Table", price: "1,200", img: "../../assets/images/Study/StudyTables&Chairs/lshapetable.jpg" },
    { id:"study_9",name: "Light Blooming Table", price: "7,500", img: "../../assets/images/Study/StudyTables&Chairs/lightbloomingtable.jpg" },
    { id:"study_10",name: "Table Furniture", price: "20,900", img: "../../assets/images/Study/StudyTables&Chairs/tablefurniture.jpg" },
    { id:"study_11",name: "PC Table", price: "8,990", img: "../../assets/images/Study/StudyTables&Chairs/pctable.jpg" },

    { id:"study_12",name: "Corner Study Table", price: "8,990", img: "../../assets/images/Study/StudyTables&Chairs/cornerstudytable.jpg" },
    { id:"study_13",name: "Computer Table", price: "4,900", img: "../../assets/images/Study/StudyTables&Chairs/computertable.jpg" },
    { id:"study_14",name: "Modern Study Table", price: "15,500", img: "../../assets/images/Study/StudyTables&Chairs/modernstudytable.jpg" },
    { id:"study_15",name: "Triangle-Shaped Table", price: "5,500", img: "../../assets/images/Study/StudyTables&Chairs/triangleshapedtable.jpg" },
    { id:"study_16",name: "Luxury Study Area", price: "20,900", img: "../../assets/images/Study/StudyTables&Chairs/luxurystudyarea.jpg" },
    { id:"study_17",name: "Cozy Aesthetic", price: "3,200", img: "../../assets/images/Study/StudyTables&Chairs/cozyaesthetic.jpg" },
    { id:"study_18",name: "I-Shaped Table", price: "5,500", img: "../../assets/images/Study/StudyTables&Chairs/lshapetable.jpg" },
    { id:"study_19",name: "Office Table", price: "40,000", img: "../../assets/images/Study/StudyTables&Chairs/officetable.jpg" },
    { id:"study_20",name: "Coolest Study Table", price: "8,990", img: "../../assets/images/Study/StudyTables&Chairs/cooleststudytable.jpg" },
    { id:"study_21",name: "Corner L-Shaped Table", price: "8,990", img: "../../assets/images/Study/StudyTables&Chairs/cornerlshapetable.jpg" }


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