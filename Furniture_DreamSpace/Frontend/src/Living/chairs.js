// 1. Data Array - Contains all product details
const balconyItems = [
    { id:"chairs_1",name: "Arm Chair", price: "23,149", img: "../../assets/images/Living/Chairs/armchair.jpg" },
    { id:"chairs_2",name: "Black Office Chair", price: "32,999", img: "../../assets/images/Living/Chairs/blackofficechair.jpg" },
    { id:"chairs_3",name: "Chair", price: "10,789", img: "../../assets/images/Living/Chairs/chair.jpg" },
    { id:"chairs_4",name: "Children Study Chair", price: "2,849", img: "../../assets/images/Living/Chairs/Childrenstudychair.jpg" },
    { id:"chairs_5",name: "Egg Chair", price: "23,279", img: "../../assets/images/Living/Chairs/eggchair.jpg" },
    { id:"chairs_6",name: "Ergonomic Chair", price: "26,949", img: "../../assets/images/Living/Chairs/ergonomicchair.jpg" },
    { id:"chairs_7",name: "Executive Modern Chair", price: "33,899", img: "../../assets/images/Living/Chairs/executivemodernchair.jpg" },
    { id:"chairs_8",name: "Kids Chair", price: "3,479", img: "../../assets/images/Living/Chairs/kidschair.jpg" },
    { id:"chairs_9",name: "Lion Chair", price: "4,279", img: "../../assets/images/Living/Chairs/lionchair.jpg" },
    { id:"chairs_10",name: "Lounge Chair", price: "28,699", img: "../../assets/images/Living/Chairs/loungechair.jpg" },
    
    { id:"chairs_11",name: "Modern Chair", price: "32,899", img: "../../assets/images/Living/Chairs/modernchair.jpg" },
    { id:"chairs_12",name: "Modern Wheel Chair", price: "13,799", img: "../../assets/images/Living/Chairs/modernwheelchair.jpg" },
    { id:"chairs_13",name: "Parsons Chair", price: "10,789", img: "../../assets/images/Living/Chairs/parsonschair.jpg" },
    { id:"chairs_14",name: "Rocker Chair", price: "38,950", img: "../../assets/images/Living/Chairs/rockerchair.jpg" },
    { id:"chairs_15",name: "Sofa", price: "49,899", img: "../../assets/images/Living/Chairs/sofachair.jpg" },
    { id:"chairs_16",name: "Solid Wood Sofa", price: "5,900", img: "../../assets/images/Living/Chairs/solidwoodsofa.jpg" },
    { id:"chairs_17",name: "Storage Chair", price: "8,549", img: "../../assets/images/Living/Chairs/storagechair.jpg" },
    { id:"chairs_18",name: "Table Chair", price: "29,899", img: "../../assets/images/Living/Chairs/tablechair.jpg" },
    { id:"chairs_19",name: "Tulip Chair", price: "58,789", img: "../../assets/images/Living/Chairs/tulipchair.jpg" },
    { id:"chairs_20",name: "Rocking Chair", price: "21,390", img: "../../assets/images/Living/Chairs/rockingchair.jpg" },
    { id:"chairs_21",name: "Living Chair",price:"30,949",img:"../../assets/images/Living/Chairs/livingchair.jpg"}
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