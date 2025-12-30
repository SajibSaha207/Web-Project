const menuIcon = document.getElementById("menu-icon");
const menu = document.getElementById("menu");

menuIcon.addEventListener("click", () => {
  if (menu.className === "hidden") {
    menu.classList.remove("hidden");
  } else {
    menu.classList.add("hidden");
  }
});

// Add to Cart alert
document.querySelectorAll(".add-cart-btn").forEach(button => {
  button.addEventListener("click", () => {
    alert("Product added to cart!");
  });
});

// Buy Now alert
document.querySelectorAll(".buy-now-btn").forEach(button => {
  button.addEventListener("click", () => {
    alert("Proceeding to checkout!");
  });
});
