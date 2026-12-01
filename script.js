// ---------- 1. DATA ----------
// Product details come from products.js.
let cart = [];     // each item looks like: { name: "Yoga Mat", price: 599, qty: 1 }
let orders = 0;    // number of orders placed

// ---------- 2. SMALL HELPERS ----------
// Turns 2999 into "₹2,999"
function formatPrice(number) {
    return "₹" + number.toLocaleString("en-IN");
}

// Shows a small pop-up message for 2 seconds
function showMessage(text) {
    let toast = document.getElementById("toast");
    toast.textContent = text;
    toast.style.display = "block";
    setTimeout(function () {
        toast.style.display = "none";
    }, 2000);
}

// ---------- 3. SHOW PRODUCTS ----------
// Display a real product photo; the alt text appears if it cannot load.
function makePicture(p) {
    let fallback = p.fallbackPhoto ? ' data-fallback="' + p.fallbackPhoto + '"' : '';
    return '<img src="' + p.photo + '" alt="' + p.name + '"' + fallback + ' loading="lazy" onerror="if(this.dataset.fallback){this.src=this.dataset.fallback;delete this.dataset.fallback}else{this.alt=\'Photo unavailable\'}">';
}

// Builds the HTML of one product card
function makeCard(p) {
    let discount = Math.round((p.oldPrice - p.price) / p.oldPrice * 100);
    let full = Math.round(p.rating);
    let stars = "★".repeat(full) + "☆".repeat(5 - full);

    return '<article class="card" data-name="' + p.name + '">' +
        '<div class="card-img" style="background-color:' + p.color + '">' +
            '<span class="badge">' + discount + '% OFF</span>' + makePicture(p) +
        '</div>' +
        '<div class="card-body">' +
            '<h3>' + p.name + '</h3>' +
            '<p class="desc">' + p.desc + '</p>' +
            '<p class="rating"><span class="stars">' + stars + '</span> ' + p.rating + ' (' + p.reviews + ')</p>' +
            '<p class="price-row"><span class="price">' + formatPrice(p.price) + '</span> ' +
                '<span class="old-price">' + formatPrice(p.oldPrice) + '</span></p>' +
            '<button type="button" onclick="addToCart(\'' + p.name + '\')">Add to Cart</button>' +
        '</div>' +
    '</article>';
}

// Put every product into its own section (sports-list, gym-list or tools-list)
products.forEach(function (p) {
    document.getElementById(p.category + "-list").innerHTML += makeCard(p);
});

// Big round pictures in the hero banner
let heroNames = ["Football", "Adjustable Dumbbell Set", "Cricket Kit"];
let heroHtml = "";
heroNames.forEach(function (name) {
    let p = products.find(function (item) { return item.name === name; });
    heroHtml += '<div class="hero-pic">' + makePicture(p) + '</div>';
});
document.getElementById("hero-pics").innerHTML = heroHtml;

// ---------- 4. CART ----------
function addToCart(name) {
    let product = products.find(function (p) { return p.name === name; });
    let item = cart.find(function (i) { return i.name === name; });

    if (item) {
        item.qty = item.qty + 1;                                    // already in cart
    } else {
        cart.push({ name: name, price: product.price, qty: 1 });    // new item
    }

    showCart();
    showMessage(name + " added to cart");
}

// change = +1 or -1
function changeQty(name, change) {
    let item = cart.find(function (i) { return i.name === name; });
    item.qty = item.qty + change;

    if (item.qty <= 0) {
        removeFromCart(name);
    } else {
        showCart();
    }
}

function removeFromCart(name) {
    cart = cart.filter(function (i) { return i.name !== name; });   // keep all the other items
    showCart();
}

// Updates the cart table, the cart count in the header and the dashboard
function showCart() {
    let rows = "";
    let subtotal = 0;
    let count = 0;

    cart.forEach(function (item) {
        let itemTotal = item.price * item.qty;
        subtotal = subtotal + itemTotal;
        count = count + item.qty;

        rows += '<tr>' +
            '<td>' + item.name + '</td>' +
            '<td>' + formatPrice(item.price) + '</td>' +
            '<td><button class="qty-btn" onclick="changeQty(\'' + item.name + '\', -1)">-</button> ' +
                item.qty +
                ' <button class="qty-btn" onclick="changeQty(\'' + item.name + '\', 1)">+</button></td>' +
            '<td>' + formatPrice(itemTotal) + '</td>' +
            '<td><button class="remove-btn" onclick="removeFromCart(\'' + item.name + '\')">Remove</button></td>' +
        '</tr>';
    });

    if (cart.length === 0) {
        rows = '<tr><td colspan="5">Your cart is empty. Add some products!</td></tr>';
    }

    // delivery is free above ₹1,999, otherwise ₹99
    let delivery = 0;
    if (subtotal > 0 && subtotal < 1999) {
        delivery = 99;
    }

    document.getElementById("cart-body").innerHTML = rows;
    document.getElementById("cart-subtotal").textContent = formatPrice(subtotal);
    document.getElementById("cart-delivery").textContent = delivery === 0 ? "Free" : formatPrice(delivery);
    document.getElementById("cart-total").textContent = formatPrice(subtotal + delivery);
    document.getElementById("cart-count").textContent = count;

    // dashboard
    document.getElementById("dash-items").textContent = count;
    document.getElementById("dash-total").textContent = formatPrice(subtotal + delivery);
    document.getElementById("dash-orders").textContent = orders;

    if (subtotal >= 1999) {
        document.getElementById("dash-delivery").textContent = "Free delivery unlocked";
    } else {
        document.getElementById("dash-delivery").textContent = "Add " + formatPrice(1999 - subtotal) + " for free delivery";
    }
}

// ---------- 5. CHECKOUT ----------
document.getElementById("checkout-btn").addEventListener("click", function () {
    if (cart.length === 0) {
        showMessage("Your cart is empty");
    } else {
        orders = orders + 1;
        cart = [];
        showCart();
        alert("Thank you! Your order has been placed.");
    }
});

// ---------- 6. SEARCH ----------
// While typing, the products are filtered and the page scrolls smoothly to the first match
document.getElementById("search").addEventListener("input", function () {
    let text = this.value.toLowerCase().trim();
    let firstSection = null;             // first section that has a matching product

    document.querySelectorAll(".products").forEach(function (list) {
        let shown = 0;

        list.querySelectorAll(".card").forEach(function (card) {
            let match = card.dataset.name.toLowerCase().includes(text);
            card.style.display = match ? "" : "none";
            if (match) {
                shown = shown + 1;
            }
        });

        // show "No products found." when nothing matches in this section
        list.nextElementSibling.style.display = shown === 0 ? "block" : "none";

        if (shown > 0 && firstSection === null) {
            firstSection = list.parentElement;
        }
    });

    // smooth scrolling is turned on in style.css (scroll-behavior: smooth)
    if (text === "") {
        window.scrollTo({ top: 0, behavior: "smooth" });                  // search cleared: go back to the top
    } else if (firstSection !== null) {
        firstSection.scrollIntoView({ behavior: "smooth", block: "start" });  // go to the matching products
    }
});

// ---------- 7. FORMS ----------
// Stop the page from reloading and show a thank-you message instead
document.querySelectorAll("form").forEach(function (form) {
    form.addEventListener("submit", function (event) {
        event.preventDefault();
        showMessage("Thank you! Your details were received.");
        form.reset();
    });
});

// Show the starting values
showCart();


