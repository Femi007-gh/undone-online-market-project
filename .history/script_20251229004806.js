const data = [
  "iPhone 14",
  "Smart TV",
  "Sneakers",
  "Laptop",
  "Headphones",
  "Gaming Pad",
  "Air Fryer",
  "Power Bank",
];

function render(id) {
  document.getElementById(id).innerHTML = data
    .map(
      (item) => `
    <div class="product">
      <img src="https://via.placeholder.com/200">
      <h4>${item}</h4>
      <p>₦${Math.floor(Math.random() * 500000)}</p>
      <button>Add to Cart</button>
    </div>
  `
    )
    .join("");
}

["flash", "featured", "daily", "recommended"].forEach(render);
