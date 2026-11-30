// 1. Data Array - Contains all product details
const balconyItems = [
    { id:"dining_1",name: "Dining Chairs", price: "13,149", img: "../../assets/images/KitchenDining/DiningSet/armchair.jpg" },
    { id:"dining_2",name: "Buffet Unit", price: "72,999", img: "../../assets/images/KitchenDining/DiningSet/buffetunit.jpg" },
    { id:"dining_3",name: "Console Table", price: "15,789", img: "../../assets/images/KitchenDining/DiningSet/consoletable2.jpg" },
    { id:"dining_4",name: "Cup Holder", price: "2,849", img: "../../assets/images/KitchenDining/DiningSet/cupholder.jpg" },
    { id:"dining_5",name: "Dining Bench", price: "11,279", img: "../../assets/images/KitchenDining/DiningSet/diningbench.jpg" },
    { id:"dining_6",name: "Dining Table", price: "76,949", img: "../../assets/images/KitchenDining/DiningSet/diningtable.jpg" },
    { id:"dining_7",name: "Extendable Table", price: "13,899", img: "../../assets/images/KitchenDining/DiningSet/extendabletable.jpg" },
    { id:"dining_8",name: "Folding Chairs", price: "23,479", img: "../../assets/images/KitchenDining/DiningSet/foldingchair.jpg" },
    { id:"dining_9",name: "Kids High Chair", price: "18,279", img: "../../assets/images/KitchenDining/DiningSet/kidschair.jpg" },
    { id:"dining_10",name: "Multi Holder", price: "1,699", img: "../../assets/images/KitchenDining/DiningSet/masalaholder.jpg" },
    { id:"dining_11",name: "Server Table", price: "13,899", img: "../../assets/images/KitchenDining/DiningSet/servertable.jpg" },

    { id:"dining_12",name: "Serving Trolley", price: "6,999", img: "../../assets/images/KitchenDining/DiningSet/servingtrolley.jpg" },
    { id:"dining_13",name: "Side Board", price: "29,789", img: "../../assets/images/KitchenDining/DiningSet/sideboard.jpg" },
    { id:"dining_14",name: "Spoon Holder", price: "950", img: "../../assets/images/KitchenDining/DiningSet/spoonholder.jpg" },
    { id:"dining_15",name: "Bistro Chairs", price: "29,899", img: "../../assets/images/KitchenDining/DiningSet/stool2.jpg" },
    { id:"dining_16",name: "Susan", price: "4,900", img: "../../assets/images/KitchenDining/DiningSet/susan.jpg" },
    { id:"dining_17",name: "Table Cover", price: "2,549", img: "../../assets/images/KitchenDining/DiningSet/tablecover.jpg" },
    { id:"dining_18",name: "Table Mat", price: "899", img: "../../assets/images/KitchenDining/DiningSet/tablemat.jpg" },
    { id:"dining_19",name: "Table Runner", price: "3,789", img: "../../assets/images/KitchenDining/DiningSet/tablerunner.jpg" },
    { id:"dining_20",name: "Tissue Holder", price: "1,390", img: "../../assets/images/KitchenDining/DiningSet/tissueholder.jpg" },
    { id:"dining_21",name: "Trays",price:"4,949",img:"../../assets/images/KitchenDining/DiningSet/trays.jpg"}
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