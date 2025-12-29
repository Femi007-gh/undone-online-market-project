const products = Array.from(
  { length: 8 },
  (_, i) => `
  <div class="product">
    <img src="https://via.placeholder.com/200">
    <h4>Product ${i + 1}</h4>
    <p>₦${(Math.random() * 400000).toFixed(0)}</p>
  </div>
`
).join("");

["flash", "recommended", "deals"].forEach((id) => {
  document.getElementById(id).innerHTML = products;
});
