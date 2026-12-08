// Write your code here
let products = ["laptop","phone","Headphones","Monitor"];
console.log(products);

function logFirstProduct() {
  console.log("First product:",products[0]);
}

function addProduct(productName) {
  products.push(productName);
  console.log("Product added:", productName);
}

function updateProductName(position, newName) {
  products[position] = newName;
  console.log("Updated products:", products);
}

function removeLastProduct() {
  let removedProduct = products.pop();
  console.log("Removed product:", removedProduct);
  console.log("Updated products:", products);
}

logFirstProduct();

addProduct("Keyboard");

updateProductName(1, "Smartphone");

removeLastProduct();





// Export the necessary parts for testing
module.exports = {
  logFirstProduct: typeof logFirstProduct !== 'undefined' ? logFirstProduct : undefined,
  addProduct: typeof addProduct !== 'undefined' ? addProduct : undefined,
  updateProductName: typeof updateProductName !== 'undefined' ? updateProductName : undefined,
  removeLastProduct: typeof removeLastProduct !== 'undefined' ? removeLastProduct : undefined,
  products
};
