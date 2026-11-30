// 1. Data Array - Contains all product details
const balconyItems = [
    { id:"fullhome_1",name: "Bathroom Storage", price: "3,149", img: "../../assets/images/Interiors/FullHomeInterior/bathroomstorage.jpg" },
    { id:"fullhome_2",name: "BedSide Table", price: "32,999", img: "../../assets/images/Interiors/FullHomeInterior/bedsidetable.jpg" },
    { id:"fullhome_3",name: "BookShelf", price: "15,789", img: "../../assets/images/Interiors/FullHomeInterior/bookshelf.jpg" },
    { id:"fullhome_4",name: "Center Table with Storage", price: "17,849", img: "../../assets/images/Interiors/FullHomeInterior/centerstoragetable.jpg" },
    { id:"fullhome_5",name: "Cloth Storage Box", price: "3,279", img: "../../assets/images/Interiors/FullHomeInterior/clothstoragebox.jpg" },
    { id:"fullhome_6",name: "Dressing Table", price: "36,949", img: "../../assets/images/Interiors/FullHomeInterior/dressingtable.jpg" },
    { id:"fullhome_7",name: "Footwear Storage", price: "23,899", img: "../../assets/images/Interiors/FullHomeInterior/footwearstorage.jpg" },
    { id:"fullhome_8",name: "Kids Bed", price: "53,479", img: "../../assets/images/Interiors/FullHomeInterior/kidsbed.jpg" },
    { id:"fullhome_9",name: "Kitchen Base Storage", price: "28,279", img: "../../assets/images/Interiors/FullHomeInterior/kitchenbasestorage.jpg" },
    { id:"fullhome_10",name: "Kitchen Rack", price: "2,699", img: "../../assets/images/Interiors/FullHomeInterior/kitchenrack.jpg" },
    { id:"fullhome_11",name: "Lamp", price: "13,899", img: "../../assets/images/Interiors/FullHomeInterior/lamp2.jpg" },
    { id:"fullhome_12",name: "Mirror", price: "9,799", img: "../../assets/images/Interiors/FullHomeInterior/mirror2.jpg" },
    { id:"fullhome_13",name: "Oven Unit", price: "7,789", img: "../../assets/images/Interiors/FullHomeInterior/ovenunit.jpg" },
    { id:"fullhome_14",name: "Sliding Wardrobe", price: "48,950", img: "../../assets/images/Interiors/FullHomeInterior/slidingwardrobe.jpg" },
    { id:"fullhome_15",name: "Sofa", price: "39,899", img: "../../assets/images/Interiors/FullHomeInterior/sofa2.jpg" },
    { id:"fullhome_16",name: "Storage Bed", price: "62,900", img: "../../assets/images/Interiors/FullHomeInterior/storagebed.jpg" },
    { id:"fullhome_17",name: "Table Rack", price: "4,549", img: "../../assets/images/Interiors/FullHomeInterior/tablerack.jpg" },
    { id:"fullhome_18",name: "TV Unit", price: "29,899", img: "../../assets/images/Interiors/FullHomeInterior/tvunit.jpg" },
    { id:"fullhome_19",name: "Wardrobe", price: "78,789", img: "../../assets/images/Interiors/FullHomeInterior/wardrobe.jpg" },
    { id:"fullhome_20",name: "Wash Besin", price: "21,390", img: "../../assets/images/Interiors/FullHomeInterior/washbesin.jpg" },
    { id:"fullhome_21",name: "Work Desk",price:"40,949",img:"../../assets/images/Interiors/FullHomeInterior/workdesk.jpg"}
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