console.log("สวัสดี");

const name = "kanoon"
console.log(`i am ${name}`);
console.log(`i am ${name}
    and 400 years old `);
    
function addTwo(num1,num2) {
    return num1 + num2;
}


// const plusTwo = function (num1,num2)  {
//     return num1 + num2
// }


// const plusTwo =  (num1,num2) => {
//     return num1 + num2
// }


// const plusTwoVersion2 = (num1,num2) => num1 + num2;

// // ฟังชันแบบคูณ 4 รูปแบบ version1 - 4
// function KoonTwo(num1,num2) {
//     return num1 * num2;
// }


//  const KoonTwo = function (num1,num2)  {
//      return num1 * num2
//  }


// const KoonTwo =  (num1,num2) => {
//     return num1 + num2
// }


// const KoonTwoVersion2 = (num1,num2) => num1 * num2;


let mx = Math.max(2,4,6,8)
let mn = Math.min(2,4,6,8)

console.log(mx);
console.log(mn);

const numbers = [100,200,400];

console.log(Math.max(numbers))
console.log(Math.max(...numbers))

const numOne = [10,20,30];
const numTwo = [40,50,60];
const total = [...numOne,...numTwo];
console.log(total);

function user (...userData){
    console.log(userData);
}

user("kanoon","400","techer","playing","watchinh")

function person(fname,lname,...hobbies) {
    console.log("fname:",fname);
    console.log("lname:",lname);
    console.log("hobbies:",hobbies);
}

person("Pimlapat","Mettapacharak","sleep","game")

const foo = ["one","two","three"];
const [red,yellow,green] = foo

console.log(red);
console.log(yellow);
console.log(green);

const student = {
    names: "Pimlapat",
    position: "student",
    age: 400,
}
console.log(student);

const {names,position,age} = student
console.log(names);
console.log(position);
console.log(age);

// map() การสร้าง array ใฟม่ จาก array เดิม
const numberss = [1,2,3];

// const double = numberss.map( (num) => {return num*2} )
const double = numberss.map( (num) => num*2 )

console.log(double);
console.log(numberss);

const computers =[
    {ram: 4, hdd: 100},
    {ram: 8, hdd: 200},
    {ram: 16, hdd: 300},
    {ram: 32, hdd: 400},
];

const newCom = computers.filter(
    (com) => com.ram > 16,
);
const iHaveCpu = computers.filter( (computers) => computers.ram ===32 )
console.log(iHaveCpu);

const newComm = computers.filter(
    (com) => com.ram > 16,
 );

 