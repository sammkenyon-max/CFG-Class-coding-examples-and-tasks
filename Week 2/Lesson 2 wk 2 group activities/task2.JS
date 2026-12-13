//Create Array
let basketItems = ['apples', 'eggs', 'milk']

//Calculate and Output the length of the Array
console.log(`${basketItems.length}`);

//Add 1 more item and show the addition in the basket total
basketItems.push('bread');

console.log(basketItems)
console.log(`You have ${basketItems.length} items in your basket.`);

//Remove the last Item and show the output in the basket total
basketItems.pop();

console.log(basketItems)
console.log(`You have ${basketItems.length} items in your basket.`);