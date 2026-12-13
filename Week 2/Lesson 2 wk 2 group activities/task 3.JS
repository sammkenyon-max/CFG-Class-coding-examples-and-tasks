//Add Shipping fee variable and basket total 
let basketTotal = 100;
let userName = "Sam";
const shippingFee = 5.99;
let finalTotal = basketTotal + shippingFee;

//Create Array
let basketItems = ['apples', 'eggs', 'milk']

//print a message to confirm the first Item

console.log(`The first item in your basket is ${basketItems[0]}`);

//Output a message with first item in your basket and the total shipping

console.log(`Hi ${userName}, you have ${basketItems.length} items in your basket. Your final total including shipping is £${finalTotal}`);