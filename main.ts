/*
Name: Ketia
Date: 2025-12-10
Assignment: Shopping Cart Program
Calculates subtotal, discount, tax, and total
*/

const numItems = +prompt("Enter the number of items:")!;

const itemNames: string[] = [];
const itemPrices: number[] = [];

let subtotal = 0;

for (let i = 0; i < numItems; i++) {
  const name = prompt("Enter item name:")!;
  const price = +prompt("Enter item price:")!;

  itemNames.push(name);
  itemPrices.push(price);

  subtotal = subtotal + price;
}

// DISCOUNT
let discount = 0;
if (subtotal > 350) {
  discount = subtotal * 0.10;
}

// TAX AND TOTAL
const tax = (subtotal - discount) * 0.13;
const total = subtotal - discount + tax;

console.log("Your shopping cart includes: " + itemNames.join(", "));
console.log("The total amount of items in your shopping cart is " + numItems);

console.log("\nThe subtotal cost of your shopping trip was $" + subtotal.toFixed(2));
console.log("You are eligible for a discount of $" + discount.toFixed(2));
console.log("The HST is $" + tax.toFixed(2));
console.log("The total is $" + total.toFixed(2));