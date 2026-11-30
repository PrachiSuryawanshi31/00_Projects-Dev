// 1. Data Array - Contains all product details
const balconyItems = [
    { id:"Bathroom_1",name: "Bidet", price: "7,990", img: "../../assets/images/Lightings&Decor/BathroomEssentials/bidet.jpg" },
    { id:"Bathroom_2",name: "Storage Mirror", price: "11,900", img: "../../assets/images/Lightings&Decor/BathroomEssentials/storagemirror.jpg" },
    { id:"Bathroom_3",name: "Exhaustfan", price: "19,900", img: "../../assets/images/Lightings&Decor/BathroomEssentials/exhaustfan.jpg" },
    { id:"Bathroom_4",name: "Laundry Basket", price: "1,199", img: "../../assets/images/Lightings&Decor/BathroomEssentials/laundrybasket.jpg" },
    { id:"Bathroom_5",name: "Wash Basin Cabinet", price: "14,500", img: "../../assets/images/Lightings&Decor/BathroomEssentials/washbasincabinet.jpg" },
    { id:"Bathroom_6",name: "Bathroom wall lamp", price: "3,799", img: "../../assets/images/Lightings&Decor/BathroomEssentials/bathroomwalllamp.jpg" },
    { id:"Bathroom_7",name: "Dustbin", price: "1,900", img: "../../assets/images/Lightings&Decor/BathroomEssentials/dustbin.jpg" },
    { id:"Bathroom_8",name: "Electric Water Heater", price: "22,200", img: "../../assets/images/Lightings&Decor/BathroomEssentials/electricwaterheater.jpg" },
    { id:"Bathroom_9",name: "Bathroom Stool", price: "3,570", img: "../../assets/images/Lightings&Decor/BathroomEssentials/bathroomstool.jpg" },
    { id:"Bathroom_10",name: "2Waywall", price: "1,800", img: "../../assets/images/Lightings&Decor/BathroomEssentials/2waywall.jpg" },
    { id:"Bathroom_11",name: "Soap Holder", price: "2,899", img: "../../assets/images/Lightings&Decor/BathroomEssentials/soapholder2.jpg" },

    { id:"Bathroom_12",name: "Vanity Unit", price: "12,990", img: "../../assets/images/Lightings&Decor/BathroomEssentials/vanityunit2.jpg" },
    { id:"Bathroom_13",name: "Bathroom Essential Storage", price: "3,390", img: "../../assets/images/Lightings&Decor/BathroomEssentials/bathroomessentialstorage.jpg" },
    { id:"Bathroom_14",name: "Towel Basewall Shelf", price: "6,890", img: "../../assets/images/Lightings&Decor/BathroomEssentials/towelbaewallshelf.jpg" },
    { id:"Bathroom_15",name: "Stainless Steel Shower ", price: "2,800", img: "../../assets/images/Lightings&Decor/BathroomEssentials/stainlesssteelshower.jpg" },
    { id:"Bathroom_16",name: "LuxeBathroom Towel Rack", price: "6,790", img: "../../assets/images/Lightings&Decor/BathroomEssentials/luxebathroomtowelrack.jpg" },
    { id:"Bathroom_17",name: "Bathroom Storage", price: "4,790", img: "../../assets/images/Lightings&Decor/BathroomEssentials/bathroomstorage.jpg" },
    { id:"Bathroom_18",name: "Faucet Sprayer", price: "4,390", img: "../../assets/images/Lightings&Decor/BathroomEssentials/faucetsprayer.jpg" },
    { id:"Bathroom_19",name: "Mirror Cabinet", price: "17,800", img: "../../assets/images/Lightings&Decor/BathroomEssentials/mirrorcabinet.jpg" },
    { id:"Bathroom_20",name: "Product Storage", price: "2,990", img: "../../assets/images/Lightings&Decor/BathroomEssentials/bathroomessentialstorage3.jpg" },
    { id:"Bathroom_21",name: "Basin Mixer Tap", price: "6,790", img: "../../assets/images/Lightings&Decor/BathroomEssentials/basinmixertap3.jpg" }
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