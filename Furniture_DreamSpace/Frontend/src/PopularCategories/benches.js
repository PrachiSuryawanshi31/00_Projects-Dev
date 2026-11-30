// 1. Data Array - Contains all product details
const balconyItems = [
    { id:"benches_1",name: "Banco Luxury Bench", price: "46,149", img: "../../assets/images/Benches/bancoluxurybench.jpg" },
    { id:"benches_2",name: "Bench Sofa", price: "18,999", img: "../../assets/images/Benches/benchsofa.jpg" },
    { id:"benches_3",name: "Drawer Bench", price: "79,789", img: "../../assets/images/Benches/drawerbench.jpg" },
    { id:"benches_4",name: "Entrance Storage Bench", price: "42,849", img: "../../assets/images/Benches/entrancestoragebench.jpg" },
    { id:"benches_5",name: "Full Wooden Art Bench", price: "45,279", img: "../../assets/images/Benches/fullwoodenarttbench.jpg" },
    { id:"benches_6",name: "Gabrioal Bedroom Bench", price: "36,949", img: "../../assets/images/Benches/gabriolabench.jpg" },
    { id:"benches_7",name: "Garden Seating Bench", price: "43,899", img: "../../assets/images/Benches/gardenseatingbench.jpg" },
    { id:"benches_8",name: "Living Room Bench", price: "29,479", img: "../../assets/images/Benches/livingroombench.jpg" },
    { id:"benches_9",name: "Channel Tufted Adjustable Window Bench", price: "51,279", img: "../../assets/images/Benches/modernchanneltuftedadjustablewindowbench.jpg" },
    { id:"benches_10",name: "Modern Storage Bench", price: "74,699", img: "../../assets/images/Benches/modernstoragebench.jpg" },
    
    { id:"benches_11",name: "Velvet Bench", price: "77,899", img: "../../assets/images/Benches/modernvelvetbench.jpg" },
    { id:"benches_12",name: "New Style Bench", price: "25,799", img: "../../assets/images/Benches/newstylebench.jpg" },
    { id:"benches_13",name: "Park Bench", price: "37,789", img: "../../assets/images/Benches/parkbench.jpg" },
    { id:"benches_14",name: "Shoe Changing Bench", price: "28,950", img: "../../assets/images/Benches/shoechangingbench.jpg" },
    { id:"benches_15",name: "Simple Cool Bench", price: "57,899", img: "../../assets/images/Benches/simplecoolbench.jpg" },
    { id:"benches_16",name: "Wooden Entry Bench", price: "29,900", img: "../../assets/images/Benches/simplewoodentrybench.jpg" },
    { id:"benches_17",name: "Solid Wood Folding Bench", price: "89,549", img: "../../assets/images/Benches/solidwoodfoldiingbench.jpg" },
    { id:"benches_18",name: "Storage Bench", price: "97,899", img: "../../assets/images/Benches/storagebench.jpg" },
    { id:"benches_19",name: "UpHolstered Bench", price: "35,789", img: "../../assets/images/Benches/upholsteredbench.jpg" },
    { id:"benches_20",name: "Velvet Storage Ottoman Bench", price: "29,390", img: "../../assets/images/Benches/velvetstorageottomanbench.jpg" },
    { id:"benches_21",name: "Cabinet Bench",price:"85,949",img:"../../assets/images/Benches/cabinetbench.jpg"}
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