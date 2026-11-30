// 1. Data Array - Contains all product details
const balconyItems = [
    { id:"CenterTable_1",name: "Center Table", price: "46,149", img: "../../assets/images/CenterTable/centertable.jpg" },
    { id:"CenterTable_2",name: "Center Table with Mini Chair", price: "18,999", img: "../../assets/images/CenterTable/centertablewithminichair.jpg" },
    { id:"CenterTable_3",name: "Center Storage Table", price: "79,789", img: "../../assets/images/CenterTable/circlecentertable.jpg" },
    { id:"CenterTable_4",name: "Clear Glass Table", price: "42,849", img: "../../assets/images/CenterTable/clearglasstable.jpg" },
    { id:"CenterTable_5",name: "Coffee Center Table", price: "45,279", img: "../../assets/images/CenterTable/coffeecentertable.jpg" },
    { id:"CenterTable_6",name: "2 Table Combo", price: "36,949", img: "../../assets/images/CenterTable/coffeetable.jpg" },
    { id:"CenterTable_7",name: "Asthetic Center Table", price: "43,899", img: "../../assets/images/CenterTable/georgeoliverdriscillatable.jpg" },
    { id:"CenterTable_8",name: "Glam Coffee Table", price: "29,479", img: "../../assets/images/CenterTable/glamcoffeetable.jpg" },
    { id:"CenterTable_9",name: "Jennid Stone Nesting Table", price: "51,279", img: "../../assets/images/CenterTable/jennidwelstone3leg2nestingtable.jpg" },
    { id:"CenterTable_10",name: "Jessi Retro Table", price: "74,699", img: "../../assets/images/CenterTable/jessicaretrotable.jpg" },
    
    { id:"CenterTable_11",name: "LeafCenter Table", price: "77,899", img: "../../assets/images/CenterTable/leafcentertable.jpg" },
    { id:"CenterTable_12",name: "Luxury Center Table", price: "25,799", img: "../../assets/images/CenterTable/luxurycentertable.jpg" },
    { id:"CenterTable_13",name: "Storage Center Table", price: "37,789", img: "../../assets/images/CenterTable/luxurytable.jpg" },
    { id:"CenterTable_14",name: "Minimalist Center Storage", price: "28,950", img: "../../assets/images/CenterTable/minimalisttable.jpg" },
    { id:"CenterTable_15",name: "Mini Center TaBle", price: "57,899", img: "../../assets/images/CenterTable/moderntable.jpg" },
    { id:"CenterTable_16",name: "Wooden Table", price: "29,900", img: "../../assets/images/CenterTable/newstyletable.jpg" },
    { id:"CenterTable_17",name: "Wooden Rectangle Center Table", price: "89,549", img: "../../assets/images/CenterTable/simpletable.jpg" },
    { id:"CenterTable_18",name: "Premium Look Center Table", price: "97,899", img: "../../assets/images/CenterTable/smalltable.jpg" },
    { id:"CenterTable_19",name: "Storage Center Table", price: "35,789", img: "../../assets/images/CenterTable/storagecentertable.jpg" },
    { id:"CenterTable_20",name: "Treen Design Glass Table", price: "29,390", img: "../../assets/images/CenterTable/treedesigntable.jpg" },
    { id:"CenterTable_21",name: "Unique Wooden Center Table",price:"85,949",img:"../../assets/images/CenterTable/uniquetable.jpg"}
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