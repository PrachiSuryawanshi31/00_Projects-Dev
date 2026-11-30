// 1. Data Array - Contains all product details
const balconyItems = [
    { id:"wall_1",name: "BookStand", price: "13,149", img: "../../assets/images/Interiors/WallInterior/bookstand.jpg" },
    { id:"wall_2",name: "Bridge Decor Piece", price: "3,999", img: "../../assets/images/Interiors/WallInterior/bridge.jpg" },
    { id:"wall_3",name: "Cat Bed", price: "15,789", img: "../../assets/images/Interiors/WallInterior/catbed.jpg" },
    { id:"wall_4",name: "Cats Play Area", price: "37,849", img: "../../assets/images/Interiors/WallInterior/catsplayarea.jpg" },
    { id:"wall_5",name: "Clock", price: "3,279", img: "../../assets/images/Interiors/WallInterior/clock.jpg" },
    { id:"wall_6",name: "Corner Shelf", price: "6,949", img: "../../assets/images/Interiors/WallInterior/cornershelf.jpg" },
    { id:"wall_7",name: "Wall Decor Piece", price: "18,899", img: "../../assets/images/Interiors/WallInterior/decorpiece.jpg" },
    { id:"wall_8",name: "Butterfly Decor", price: "13,479", img: "../../assets/images/Interiors/WallInterior/decorpiece2.jpg" },
    { id:"wall_9",name: "Half Mirror", price: "18,279", img: "../../assets/images/Interiors/WallInterior/halfmirror.jpg" },
    { id:"wall_10",name: "Hanger", price: "2,699", img: "../../assets/images/Interiors/WallInterior/hanger.jpg" },
    { id:"wall_11",name: "Blub Lights Decor", price: "16,899", img: "../../assets/images/Interiors/WallInterior/lights.jpg" },
    { id:"wall_12",name: "Mini Plants", price: "9,799", img: "../../assets/images/Interiors/WallInterior/miniplantdecor.jpg" },
    { id:"wall_13",name: "Mirror", price: "7,789", img: "../../assets/images/Interiors/WallInterior/mirror4.jpg" },
    { id:"wall_14",name: "Mountain Light Decor", price: "8,950", img: "../../assets/images/Interiors/WallInterior/mountainlightdecor.jpg" },
    { id:"wall_15",name: "Plant Holder", price: "3,899", img: "../../assets/images/Interiors/WallInterior/plantholderwithlight.jpg" },
    { id:"wall_16",name: "Plant Shelf", price: "6,900", img: "../../assets/images/Interiors/WallInterior/plantshelf.jpg" },
    { id:"wall_17",name: "Storage Cabinet", price: "24,549", img: "../../assets/images/Interiors/WallInterior/storage2.jpg" },
    { id:"wall_18",name: "Multi Organizer", price: "59,899", img: "../../assets/images/Interiors/WallInterior/storageshelf.jpg" },
    { id:"wall_19",name: "Mirror with Storage", price: "27,789", img: "../../assets/images/Interiors/WallInterior/storagewithmirror.jpg" },
    { id:"wall_20",name: "Decor Piece with Light", price: "2,890", img: "../../assets/images/Interiors/WallInterior/walldecorlight.jpg" },
    { id:"wall_21",name: "Wall Shelf",price:"10,949",img:"../../assets/images/Interiors/WallInterior/wallshelf.jpg"}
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