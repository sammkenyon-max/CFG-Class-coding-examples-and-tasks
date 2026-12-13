
//Instructor Demo
//const customerAge = prompt("What is your age?")

//if(customerAge >= 18) {
//    message = "Welcome to the website!"
//} else if(customerAge <= 13){
 //   message:"You are under age to use the platform"
//} else {
  //  message = "You are too young to buy anything"
//}

//console.log(message)

//Group Task

//const customerAge = prompt("What is your age?")


//if(customerAge >= 17) {
  //  message = "Welcome to the website!"
//} else if (customerAge >=12 && customerAge<= 16){
    // Ask for parental concent for this age range
 //  const hasParentalConsent = prompt("Do you have parental concent? (yes/no")
   
   //if (hasParentalConsent ==="yes"){
   // message = "You are permitted to use the shop";
 //  }
//}
//else if(customerAge <= 13){
   // message = "You are under age to use the platform"
//} else {
  //  message = "You are too young to buy anything"
//}

//console.log(message)

//let groceryList = ["Butter", "Eggs", "Sugar"]

//for(let i=0; i < groceryList.length; i++){
  //  console.log(`${i+1}. ${groceryList[i]}`);
//}

let budget = 20
//let goal = 10
let itemCost = 2

while (budget >= itemCost) {
    console.log(budget)
    budget -= itemCost
}