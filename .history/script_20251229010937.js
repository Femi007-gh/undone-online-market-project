const products = Array.from(
  { length: 6 },
  (_, i) => `
  <div class="product">
    <img src="https://via.placeholder.com/200">
    <h4>Product ${i + 1}</h4>
    <p>₦${(Math.random() * 500000).toFixed(0)}</p>
  </div>
`
).join("");

document.getElementById("hot-deals").innerHTML = products;
