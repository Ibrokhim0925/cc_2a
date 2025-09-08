// Coding Challenge 00

// Code goes here

/* Step 1: variables */

let ProductName = "Lemonade Refresher";

let CostPerUnit = 9;
let BasePrice = 15.99; 
let DiscountRate = 0.2; 
let SalesTaxRate = 0.12; 
let FixedMonthlyCosts = 2200; 

/* Step 2: Price and Profit Metrics Calculation */

let DiscountedPrice = BasePrice * (1-DiscountRate); 
let FinalPricewithTax = DiscountedPrice * (1+ SalesTaxRate); 
let ProfitPerUnit = FinalPricewithTax - CostPerUnit; 
let BreakEvenUnits = Math.ceil(FixedMonthlyCosts/ ProfitPerUnit); 
let isProfitablePerUnit = ProfitPerUnit > 0; 

/*Step 3: Print to Console */

console.log("Product Name:", ProductName);
console.log("Discounted Price (before tax): $", DiscountedPrice.toFixed(2));
console.log("Final Price with Tax: $", FinalPricewithTax.toFixed(2));
console.log("Profit per Unit: $", ProfitPerUnit.toFixed(2));
console.log("Break-even Units:", BreakEvenUnits);
console.log("Per-unit Profitability:", isProfitablePerUnit);

