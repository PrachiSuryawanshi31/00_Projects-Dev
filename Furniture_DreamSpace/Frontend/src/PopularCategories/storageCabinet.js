// 1. Data Array - Contains all product details
const balconyItems = [
    { id:"storage_1",name: "Bathroom Vanity", price: "1,13,999", img: "../../assets/images/StorageCabinet/bathroomvanity.jpg" },
    { id:"storage_2",name: "Bedge Storage Unit", price: "52,999", img: "../../assets/images/StorageCabinet/bedgestorageunit.jpg" },
    { id:"storage_3",name: "Bedside Table", price: "75,789", img: "../../assets/images/StorageCabinet/bedsidetable.jpg" },
    { id:"storage_4",name: "Modern Storage Cabinet", price: "1,35,849", img: "../../assets/images/StorageCabinet/benchmodernshoecabinet.jpg" },
    { id:"storage_5",name: "Bedside Storage Unit", price: "41,279", img: "../../assets/images/StorageCabinet/breedmassiefhoutencabinet.jpg" },
    { id:"storage_6",name: "Corner Storage Table", price: "56,949", img: "../../assets/images/StorageCabinet/contemporarybedtable.jpg" },
    { id:"storage_7",name: "Display Cabinet", price: "63,899", img: "../../assets/images/StorageCabinet/displaycabinet.jpg" },
    { id:"storage_8",name: "Luxury Floor Storage Unit", price: "84,479", img: "../../assets/images/StorageCabinet/floorstorageluxury.jpg" },
    { id:"storage_9",name: "Gold Console Table", price: "91,279", img: "../../assets/images/StorageCabinet/goldconsoletable.jpg" },
    { id:"storage_10",name: "Kitchen Storage", price: "74,699", img: "../../assets/images/StorageCabinet/kitchenstorage.jpg" },
    
    { id:"storage_11",name: "Full Kitchen Storage Cabinets", price: "2,07,899", img: "../../assets/images/StorageCabinet/kitchenstoragecabinet.jpg" },
    { id:"storage_12",name: "Vanity", price: "69,799", img: "../../assets/images/StorageCabinet/moderncabinet.jpg" },
    { id:"storage_13",name: "Premium Look Cutlery Storage", price: "97,789", img: "../../assets/images/StorageCabinet/premiumstorage.jpg" },
    { id:"storage_14",name: "Roundup Bookcase", price: "88,950", img: "../../assets/images/StorageCabinet/roundupbookcase.jpg" },
    { id:"storage_15",name: "Rustic Wood SideBoard", price: "62,899", img: "../../assets/images/StorageCabinet/rusticwoodsideboard.jpg" },
    { id:"storage_16",name: "Shoe Storage Cabinet", price: "3,79,900", img: "../../assets/images/StorageCabinet/shoestorage.jpg" },
    { id:"storage_17",name: "Shoe Storage Unit", price: "57,549", img: "../../assets/images/StorageCabinet/shoestorageunit.jpg" },
    { id:"storage_18",name: "Storage Unit", price: "61,899", img: "../../assets/images/StorageCabinet/storageunit.jpg" },
    { id:"storage_19",name: "Vanity Unit", price: "68,789", img: "../../assets/images/StorageCabinet/storagevanity.jpg" },
    { id:"storage_20",name: "TV Board Storage", price: "85,390", img: "../../assets/images/StorageCabinet/tvboardstorage.jpg" },
    { id:"storage_21",name: "Full Storage TV Unit",price:"1,51,949",img:"../../assets/images/StorageCabinet/tvunit.jpg"}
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