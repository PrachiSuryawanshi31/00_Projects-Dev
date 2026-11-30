// 1. Data Array - Contains all product details
const balconyItems = [
    { id:"office_1",name: "Cubicle Work Station", price: "45,990", img: "../../assets/images/Study/OfficeFurniture/cubicleworkstation.jpg" },
    { id:"office_2",name: "Lounge Chair", price: "64,900", img: "../../assets/images/Study/OfficeFurniture/loungechair.jpg" },
    { id:"office_3",name: "Ergonomic Chair", price: "28,000", img: "../../assets/images/Study/OfficeFurniture/ergonomicchair.jpg" },
    { id:"office_4",name: "Notice Board", price: "8,500", img: "../../assets/images/Study/OfficeFurniture/noticeboard.jpg" },
    { id:"office_5",name: "Document Track", price: "12,500", img: "../../assets/images/Study/OfficeFurniture/documentrack.jpg" },
    { id:"office_6",name: "Office  Locker", price: "85,500", img: "../../assets/images/Study/OfficeFurniture/officelocker.jpg" },
    { id:"office_7",name: "Meeting Table", price: "1,00,000", img: "../../assets/images/Study/OfficeFurniture/meetingtable.jpg" },
    { id:"office_8",name: "Training Table", price: "90,200", img: "../../assets/images/Study/OfficeFurniture/trainingtable.jpg" },
    { id:"office_9",name: "Office Credenza", price: "15,500", img: "../../assets/images/Study/OfficeFurniture/officecredenza.jpg" },
    { id:"office_10",name: "Patio Sofa", price: "45,900", img: "../../assets/images/Study/OfficeFurniture/patiosofa.jpg" },
    { id:"office_11",name: "Tea Trolley", price: "15,990", img: "../../assets/images/Study/OfficeFurniture/officeteatrolley.jpg" },

    { id:"office_12",name: "Visitor Chair", price: "38,990", img: "../../assets/images/Study/OfficeFurniture/visitorchair.jpg" },
    { id:"office_13",name: "Office Storage Cabinate", price: "63,900", img: "../../assets/images/Study/OfficeFurniture/officestoragecabinet.jpg" },
    { id:"office_14",name: "Hutch", price: "32,500", img: "../../assets/images/Study/OfficeFurniture/officehutch.jpg" },
    { id:"office_15",name: "Mobile Pedestal Drawer", price: "65,500", img: "../../assets/images/Study/OfficeFurniture/mobilepedestaldrawer.jpg" },
    { id:"office_16",name: "Office Sofa", price: "94,900", img: "../../assets/images/Study/OfficeFurniture/officesofa.jpg" },
    { id:"office_17",name: "Lateral File Cabinet", price: "24,200", img: "../../assets/images/Study/OfficeFurniture/lateralfilecabinet.jpg" },
    { id:"office_18",name: "Office Shelf", price: "25,000", img: "../../assets/images/Study/OfficeFurniture/officeshelf.jpg" },
    { id:"office_19",name: "office Partition Panel", price: "44,000", img: "../../assets/images/Study/OfficeFurniture/officepartitionpanel.jpg" },
    { id:"office_20",name: "Locking Cabinet", price: "78,990", img: "../../assets/images/Study/OfficeFurniture/officelockingcabinet.jpg" },
    { id:"office_21",name: "Printer Stand", price: "9,990", img: "../../assets/images/Study/OfficeFurniture/printerstand.jpg" }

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