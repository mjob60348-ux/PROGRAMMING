const allCarts = document.querySelectorAll(".cart");

allCarts.forEach(button=>{
    button.addEventListener("click",function(){
    this.innerHTML = "Added to cart successfully";
})
})