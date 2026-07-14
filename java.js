let cart = JSON.parse(localStorage.getItem("cart")) || [];

const items = document.querySelectorAll(".menu-item");
const categories = document.querySelectorAll(".category");
const footerItems = document.querySelectorAll(".footer-item");

items.forEach(item => {
    item.addEventListener("click", function (e) {
        e.preventDefault();

        items.forEach(i => i.classList.remove("active"));
        this.classList.add("active");

        categories.forEach(category => {
            category.classList.add("hidden");
        });

        const target = this.dataset.category;
        document.getElementById(target).classList.remove("hidden");
    });
});


footerItems.forEach(item => {
    item.addEventListener("click", function () {
        footerItems.forEach(i => i.classList.remove("active"));
        this.classList.add("active");
    });
});


const cartButton = document.querySelector(".cart-button");
const cartPanel = document.querySelector(".cart-panel");
const closeCart = document.querySelector(".close-cart");
const cartItems = document.querySelector(".cart-items");
const cartCount = document.querySelector(".cart-count");


cartButton.onclick = () => {
    cartPanel.classList.add("active");
};


closeCart.onclick = () => {
    cartPanel.classList.remove("active");
};


function saveCart(){
    localStorage.setItem("cart", JSON.stringify(cart));
}

const totalPrice = document.getElementById("total-price");

function renderCart(){

    cartItems.innerHTML = "";

    let totalCount = 0;
    let total = 0;


    cart.forEach((item,index)=>{

        totalCount += item.quantity;
        total += item.price * item.quantity;

        cartItems.innerHTML += `
        <div class="cart-item">
            <div>
                <h4>${item.name}</h4>
                <span>${item.price.toLocaleString()} تومان</span>
            </div>
            <div class="quantity">
                <button onclick="minus(${index})">-</button>
                <span>${item.quantity}</span>
                <button onclick="plus(${index})">+</button>
            </div>
        </div>`
    });

    cartCount.innerText = totalCount;
    totalPrice.innerText = total.toLocaleString();
}


function plus(index){
    cart[index].quantity++;
    saveCart();
    renderCart();
}



function minus(index){

    if(cart[index].quantity > 1){
        cart[index].quantity--;
    }else{
        cart.splice(index,1);
    }
    saveCart();
    renderCart();
}


const checkoutBtn = document.querySelector(".checkout");
checkoutBtn.addEventListener("click",()=>{
    if(cart.length === 0){
        alert("سبد خرید خالی است.");
        return;
    }
    alert("سفارش شما ثبت شد.");
    cart = [];
    localStorage.removeItem("cart");
    renderCart();
});
renderCart();



fetch("products.json")
.then(res => res.json())
.then(products => {

    products.forEach(product => {
        const container = document.getElementById(`${product.category}-cards`);
        if(!container) return;

        container.innerHTML += `<div class="card"
             data-name="${product.name}"
             data-price="${product.price}">

            <div class="card-img">
                <img src="${product.image}" alt="${product.name}">
            </div>
            <div class="card-body">
                <div class="card-header">
                    <h3>${product.name}</h3>
                    <span class="price">
                        ${product.price.toLocaleString()} تومان
                    </span>
                </div>
                <p class="description">
                    ${product.description}
                </p>
                <button class="order-btn">
                    سفارش
                </button>
            </div>
        </div>`;
    });
    addCartEvents();
});


function addCartEvents(){
    const orderBtns = document.querySelectorAll(".order-btn");

    orderBtns.forEach(btn=>{
        btn.addEventListener("click",function(){
            const card = this.closest(".card");
            const name = card.dataset.name;
            const price = Number(card.dataset.price);
            const product = cart.find(item=>item.name===name);
            if(product){
                product.quantity++;
            }else{
                cart.push({
                    name:name,
                    price:price,
                    quantity:1
                });
            }
            saveCart();
            renderCart();
        });
    });

}