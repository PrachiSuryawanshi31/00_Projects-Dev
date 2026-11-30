// 1. Data Array - Contains all product details
const balconyItems = [
    { id:"desk_1",name: "Aesthetic Table", price: "5,990", img: "../../assets/images/Study/DeskOrganizer/aestheticdeskorganizer.jpg" },
    { id:"desk_2",name: "Book Stand", price: "4,900", img: "../../assets/images/Study/DeskOrganizer/bookstand.jpg" },
    { id:"desk_3",name: "Item Holder", price: "5,000", img: "../../assets/images/Study/DeskOrganizer/itemholder.jpg" },
    { id:"desk_4",name: "Leather Desk Organizer", price: "2,500", img: "../../assets/images/Study/DeskOrganizer/leatherdeskorganizer.jpg" },
    { id:"desk_5",name: "Corner Desk Organizer", price: "12,500", img: "../../assets/images/Study/DeskOrganizer/cornerdeskorganizer.jpg" },
    { id:"desk_6",name: "Laptop Holder", price: "5,500", img: "../../assets/images/Study/DeskOrganizer/laptopholder.jpg" },
    { id:"desk_7",name: "Multitier Document Organizer", price: "10,900", img: "../../assets/images/Study/DeskOrganizer/multitierdocumentorganizer.jpg" },
    { id:"desk_8",name: "Desk Organizer", price: "4,200", img: "../../assets/images/Study/DeskOrganizer/deskorganizer.jpg" },
    { id:"desk_9",name: "Wall-Mounted Desk Organizer", price: "7,500", img: "../../assets/images/Study/DeskOrganizer/wall-mounteddeskorganizer.jpg" },
    { id:"desk_10",name: "Desktop File Tray", price: "5,900", img: "../../assets/images/Study/DeskOrganizer/desktopfiletray.jpg" },
    { id:"desk_11",name: "Desktop Organizer Holder", price: "5,990", img: "../../assets/images/Study/DeskOrganizer/deskorganizerholder.jpg" },

    { id:"desk_12",name: "wooden Desk Organizer", price: "6,990", img: "../../assets/images/Study/DeskOrganizer/woodendeskorganizer.jpg" },
    { id:"desk_13",name: "Pen Holder", price: "3,900", img: "../../assets/images/Study/DeskOrganizer/penholder.jpg" },
    { id:"desk_14",name: "Modern Book Holder", price: "12,500", img: "../../assets/images/Study/DeskOrganizer/modernbookholder.jpg" },
    { id:"desk_15",name: "Laptop Holder", price: "5,500", img: "../../assets/images/Study/DeskOrganizer/laptopholder.jpg" },
    { id:"desk_16",name: "Drawing Drawer Organizer", price: "14,900", img: "../../assets/images/Study/DeskOrganizer/drawingdrawerorganizertray.jpg" },
    { id:"desk_17",name: "Cable Management Box", price: "3,200", img: "../../assets/images/Study/DeskOrganizer/cablemanagementbox.jpg" },
    { id:"desk_18",name: "Monitor Stand with Storage", price: "15,000", img: "../../assets/images/Study/DeskOrganizer/monitorstandwithstorage.jpg" },
    { id:"desk_19",name: "File Sort Rack", price: "4,000", img: "../../assets/images/Study/DeskOrganizer/filesorterack.jpg" },
    { id:"desk_20",name: "Expandabled Desk Organizer", price: "5,990", img: "../../assets/images/Study/DeskOrganizer/expandabledeskorganizer.jpg" },
    { id:"desk_21",name: "Mesh Desk Organizer", price: "4,990", img: "../../assets/images/Study/DeskOrganizer/meshdeskorganizer.jpg" }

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