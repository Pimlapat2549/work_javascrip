// Step 1: สร้าง object
const car = {
  brand: "Toyota",
  year: 2024,
  colors: ["White", "Black", "Red"],
  isElectric: false
};
console.log(car);

// Step 2: เข้าถึงข้อมูล
console.log(typeof car);
console.log(car.colors[0]);
console.log(car["isElectric"]);

// Step 3: แก้ไขค่า property เดิม
console.log(car.brand);
console.log((car.brand = "Honda"));

// Step 4: เพิ่ม property ใหม่
car.model = "Civic";
console.log(car);