// 1. Data Array - Contains all product details
const balconyItems = [
    { id:"tablewares_1",name: "Butter Dish", price: "2,990", img: "../../assets/images/Lightings&Decor/Tablewares/butterdish.jpg" },
    { id:"tablewares_2",name: "Water Glass", price: "1,900", img: "../../assets/images/Lightings&Decor/Tablewares/waterglass.jpg" },
    { id:"tablewares_3",name: "Coffee Mug", price: "699", img: "../../assets/images/Lightings&Decor/Tablewares/coffeemug.jpg" },
    { id:"tablewares_4",name: "Crystal Cake Stand", price: "3,780", img: "../../assets/images/Lightings&Decor/Tablewares/crystalcakestand.jpg" },
    { id:"tablewares_5",name: "Tea Pot wiht Cups", price: "2,990", img: "../../assets/images/Lightings&Decor/Tablewares/cupsteapot.jpg" },
    { id:"tablewares_6",name: "Cutlery Set( 6 piece each)", price: "3,799", img: "../../assets/images/Lightings&Decor/Tablewares/cutleryset.jpg" },
    { id:"tablewares_7",name: "Diningware Set", price: "10,900", img: "../../assets/images/Lightings&Decor/Tablewares/diningwareset.jpg" },
    { id:"tablewares_8",name: "Dinner Plates( 4 pieces)", price: "1,200", img: "../../assets/images/Lightings&Decor/Tablewares/dinnerplates.jpg" },
    { id:"tablewares_9",name: "Gravey Boat", price: "890", img: "../../assets/images/Lightings&Decor/Tablewares/gravyboat.jpg" },
    { id:"tablewares_10",name: "Ice-Cream Cup", price: "999", img: "../../assets/images/Lightings&Decor/Tablewares/icecreamcup.jpg" },
    { id:"tablewares_11",name: "Jam Jar", price: "680", img: "../../assets/images/Lightings&Decor/Tablewares/jamjar.jpg" },

    { id:"tablewares_12",name: "Tissue Holder", price: "490", img: "../../assets/images/Lightings&Decor/Tablewares/napkinholder.jpg" },
    { id:"tablewares_13",name: "Salad Bowl", price: "949", img: "../../assets/images/Lightings&Decor/Tablewares/saladbowl.jpg" },
    { id:"tablewares_14",name: "Shot Glass(6 pieces)", price: "1,100", img: "../../assets/images/Lightings&Decor/Tablewares/shotglass.jpg" },
    { id:"tablewares_15",name: "Soup Bowls(6 pieces)", price: "2,500", img: "../../assets/images/Lightings&Decor/Tablewares/soupbowls.jpg" },
    { id:"tablewares_16",name: "3 Spice Jar", price: "790", img: "../../assets/images/Lightings&Decor/Tablewares/spicejar.jpg" },
    { id:"tablewares_17",name: "Table Coaster", price: "1,200", img: "../../assets/images/Lightings&Decor/Tablewares/tablecoasters.jpg" },
    { id:"tablewares_18",name: "Tea Pot", price: "2,159", img: "../../assets/images/Lightings&Decor/Tablewares/teapot.jpg" },
    { id:"tablewares_19",name: "Tumblers(6 pieces)", price: "3,490", img: "../../assets/images/Lightings&Decor/Tablewares/tumblers.jpg" },
    { id:"tablewares_20",name: "Wine Glass", price: "8,990", img: "../../assets/images/Lightings&Decor/Tablewares/wineglass.jpg" },
    { id:"tablewares_21",name: "Chai Mug", price: "390", img: "../../assets/images/Lightings&Decor/Tablewares/chaimug.jpg" }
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