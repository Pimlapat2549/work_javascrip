let fruits =["มะม่วง", "ทุเรียน", "มังคุด", "เงาะ"]

// ใช้ method includes() ตรวจสอบ ว่าใน fruits มี "ทุเรียน" หรือไม่
console.log(fruits.includes("ทุเรียน"));
console.log(fruits.includes("ส้ม"));
console.log(fruits.join("/"));

console.log(fruits.reverse());
console.log(fruits.slice(0, 2));
console.log(fruits.slice(0, 4));

let prices = [250, 45, 1200, 80, 300]
let sortDefault = prices.sort();
console.log(sortDefault);

let sortPricesAsc = prices.sort((a, b) => a - b);
console.log(sortPricesAsc);
let PricesDesc = prices.sort((a, b) => b - a);
console.log(sortPricesAsc);