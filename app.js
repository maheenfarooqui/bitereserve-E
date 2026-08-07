function AllProducts(a,b,c,d){
    this.name = a;
    this.desc = b;
    this.img = c;
    this.price = d;

}
var burgers=[
     new AllProducts("Signature Beef Burger","Juicy beef patty with premium cheese and secret sauce.","https://images.unsplash.com/photo-1512152272829-e3139592d56f?q=80&w=150","12.99")
,new AllProducts("Classic Cheese Burger", "Hand-pressed patty with cheddar cheese and pickles.", "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?q=80&w=150", "10.50")
,new AllProducts("Crispy Chicken Burger", "Golden fried chicken breast with spicy mayo.", "https://images.unsplash.com/photo-1550547660-d9450f859349?q=80&w=150", "11.99")
,new AllProducts("Mushroom Swiss Burger", "Beef patty topped with sautéed mushrooms and swiss cheese.", "https://images.unsplash.com/photo-1594212699903-ec8a3eca50f5?q=80&w=150", "13.50")
,new AllProducts("Double Decker Burger", "Double beef patty with extra bacon and egg.", "https://images.unsplash.com/photo-1586190848861-99aa4a171e90?q=80&w=150", "15.99"),

]
var pizzas = [
    new AllProducts("Margherita Pizza", "Fresh mozzarella, basil, and tomato sauce.", "https://images.unsplash.com/photo-1513104890138-7c749659a591?q=80&w=150", "14.00"),
    new AllProducts("Pepperoni Feast", "Loaded with pepperoni and extra mozzarella.", "https://images.unsplash.com/photo-1628840042765-356cda07504e?q=80&w=150", "16.50"),
    new AllProducts("BBQ Chicken Pizza", "Grilled chicken, red onions, and smoky BBQ sauce.", "https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?q=80&w=150", "17.00"),
    new AllProducts("Veggie Supreme", "Bell peppers, olives, onions, and mushrooms.", "https://images.unsplash.com/photo-1571407970349-bc81e7e96d47?q=80&w=150", "15.00"),
    new AllProducts("Four Cheese Pizza", "Mozzarella, parmesan, blue cheese, and cheddar.", "assets/piza.jpg", "18.00")
];
var cakes = [
    new AllProducts("Chocolate Lava Cake", "Warm chocolate cake with a molten center.", "https://images.unsplash.com/photo-1551024601-bec78aea704b?q=80&w=150", "7.50"),
    new AllProducts("Red Velvet", "Classic red velvet with cream cheese frosting.", "https://images.unsplash.com/photo-1586788680434-30d324b2d46f?q=80&w=150", "8.99"),
    new AllProducts("New York Cheesecake", "Creamy cheesecake with a graham cracker crust.", "https://images.unsplash.com/photo-1533134242443-d4fd215305ad?q=80&w=150", "9.50"),
    new AllProducts("Tiramisu", "Coffee-soaked ladyfingers with mascarpone cream.", "https://images.unsplash.com/photo-1571877227200-a0d98ea607e9?q=80&w=150", "8.00"),
    new AllProducts("Blueberry Muffin", "Fluffy cake loaded with fresh blueberries.", "https://images.unsplash.com/photo-1607920591413-4ec007e70023?q=80&w=150", "6.50")
];
var salads = [
    new AllProducts("Greek Salad", "Cucumber, tomatoes, olives, and feta cheese.", "https://images.unsplash.com/photo-1540189549336-e6e99c3679fe?q=80&w=150", "9.00"),
    new AllProducts("Caesar Salad", "Romaine lettuce with croutons and parmesan.", "https://images.unsplash.com/photo-1550304943-4f24f54ddde9?q=80&w=150", "10.00"),
    new AllProducts("Quinoa Bowl", "Healthy quinoa with avocado and chickpeas.", "https://images.unsplash.com/photo-1512621776951-a57141f2eefd?q=80&w=150", "11.50"),
    new AllProducts("Avocado Garden", "Mixed greens with sliced avocado and nuts.", "https://images.unsplash.com/photo-1543339308-43e59d6b73a6?q=80&w=150", "12.00"),
    new AllProducts("Fruit Salad", "Fresh seasonal fruits with honey dressing.", "https://images.unsplash.com/photo-1519996529931-28324d5a630e?q=80&w=150", "8.50")
];
var coffees = [
    new AllProducts("Cappuccino", "Espresso with steamed milk and thick foam.", "https://images.unsplash.com/photo-1572442388796-11668a67e53d?q=80&w=150", "4.50"),
    new AllProducts("Caramel Macchiato", "Espresso with vanilla syrup and caramel drizzle.", "assets/caramel.jpg", "5.50"),
    new AllProducts("Iced Americano", "Double shot of espresso over cold water and ice.", "assets/iced.jpg","5.00"),
    new AllProducts("Cafe Latte", "Smooth espresso with steamed milk.", "assets/late.jpg", "5.00"),
    new AllProducts("Hot Mocha", "Espresso with chocolate sauce and whipped cream.", "assets/mocha.jpg", "5.75")
];
AllProducts.prototype.renderCard = function(){
    return`<div class="col-md-6 col-lg-3 menu-card">
                <div class="card h-100 border-0 shadow-sm selling-card">
                    <div class="position-relative overflow-hidden rounded-top-4">
                        <img src="${this.img}" class="card-img-top item-img" alt="Burger">
                        
                    </div>
                    <div class="card-body p-4">
                        <h5 class="card-title fw-bold">${this.name}</h5>
                        <p class="card-text text-muted small">${this.desc}</p>
                        <div class="d-flex justify-content-between align-items-center mt-3">
                            <span class="h5 fw-bold mb-0 text-red">$${this.price}</span>
                            <button class="btn btn-outline-dark btn-sm rounded-pill px-3">Add to Cart</button>
                        </div>
                    </div>
                </div>
            </div>`
}


var ourMenu = document.getElementById("ourMenu");
for(var item of burgers){
    ourMenu.innerHTML += item.renderCard();
}
for(var item of pizzas){
    ourMenu.innerHTML += item.renderCard();
}
for(var item of cakes){
    ourMenu.innerHTML += item.renderCard();
}
for(var item of coffees){
    ourMenu.innerHTML += item.renderCard();
}
for(var item of salads){
    ourMenu.innerHTML += item.renderCard();
}

function displayCat(cat){
ourMenu.innerHTML ="" ;
for(item of cat){
    ourMenu.innerHTML += item.renderCard();
}
}
function displayAll(){
  var ourMenu = document.getElementById("ourMenu");
  ourMenu.innerHTML ="" ;
for(var item of burgers){
    ourMenu.innerHTML += item.renderCard();
}
for(var item of pizzas){
    ourMenu.innerHTML += item.renderCard();
}
for(var item of cakes){
    ourMenu.innerHTML += item.renderCard();
}
for(var item of coffees){
    ourMenu.innerHTML += item.renderCard();
}
for(var item of salads){
    ourMenu.innerHTML += item.renderCard();
}  
}
