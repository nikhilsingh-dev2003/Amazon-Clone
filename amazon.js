function searchProduct(){
    let input = document.getElementById("search").value.toLowerCase();
    let products = document.querySelectorAll(".product");
    products.forEach(function(item){
        let text = item.innerText.toLowerCase();

        if(text.includes(input)){
            item.style.display = "block";
        }
        else{
            item.style.display = "none";
        }
    });
}
// function for filter
function filterCategory(){
    let category = document.getElementById("category").value;
    let products = document.querySelectorAll(".product");

    products.forEach(function(item){
        if(category === "all"){
            item.style.display = "block";
        }
        else if(item.classList.contains(category)){
            item.style.display = "block";
        }
        else{
            item.style.display = "none";
        }
    });
}


let cart = [];

function addToCart(productName){

cart.push(productName);

document.getElementById("cart-count").innerText = cart.length;

alert(productName + " added to cart");

}

