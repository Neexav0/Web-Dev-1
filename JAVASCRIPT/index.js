console.log("Welcome to External Javascript");
console.warn("This is an external warning message");
console.error("this is an external error message");
const personName = "Rahul";
const age = 25;
const phone = "1234567890";
const city = "New Delhi";
console.log("************ Person Details ************");
console.log("Name : ", personName);
console.log("Age : ", age);
console.log("Phone : ", phone);
console.log("City : ", city);
console.log("*****************************************");
const person = {
  name: "John Doe",
  age: 30,
  weight: "70kgs"
};
console.log(person);
console.log("Name : ", person.name);
console.log("Age : ", person.age);
console.log("Weight : ", person.weight);
console.log("*****************************************");
console.log("--------Square Notation--------");
console.log("Name : ", person["name"]);
console.log("Age : ", person["age"]);
console.log("Weight : ", person["weight"]);
console.log("*****************************************");
console.log("--------Employee Details--------");
const employee = {
  id: 1,
  name: "Alice",
  salary: 50000
};
console.log(employee);
console.log("ID : ", employee.id);
console.log("Name : ", employee.name);
console.log("Salary : ", employee.salary);  
console.log("*****************************************");

const product = {
  name: "Laptop",
  price: 1000
};
console.log("Product Details : ", product);
product.quantity = 5;   
console.log("After adding quantity : ", product);
product.price = 1200;
console.log("After updating price : ", product);
console.log("Product Name : ", product.name);
delete product.quantity;
console.log("After deleting quantity : ", product);
console.log("Final Product Details : ", product);
console.log("*****************************************");
const calculator = {
    subtract: function(a, b) {
        return a - b;
    },
    divide: function(a, b) {
        return a / b;
    },
};
console.log("Calculator Operations : ", calculator);
console.log("Subtraction : ", calculator.subtract(10, 5));
console.log("Division : ", calculator.divide(10, 2));
console.log("*****************************************");




console.log("----------VOTE ELIGIBILITY----------");
const age1 = 20;
if(age1 >= 18){
    console.log("You Are Eligible To Vote");
}
else{
    console.log("You Are Not Eligible To Vote");
}
console.log("*****************************************");




/** js program to find positive or negative number or zero */
const num = 5;
console.log("----------POSITIVE OR NEGATIVE NUMBER----------");
if(num > 0){
    console.log("The number is positive");
}
else if(num < 0){
    console.log("The number is negative");
}
else{
    console.log("The number is zero");
}
console.log("*****************************************");



/** js program to determine student's grade */
const marks = 995;
console.log("----------STUDENT GRADE----------");
if(marks >100){
    console.log("Oh My God! You are the 6th child of Albert Einstein. You deserve your parents love because it's clear you didn't get any. ");
}
else if(marks >= 90){
    console.log("Grade: A+");
}
else if(marks >= 80){
    console.log("Grade: A");
}
else if(marks >= 70){
    console.log("Grade: B");
}
else if(marks >= 60){
    console.log("Grade: C");
}
else if(marks >= 50){
    console.log("Grade: D");
}
else{
    console.log("Fail Hogaya Dalla");
}
console.log("*****************************************");




const students = [ "Makima", "Power", "Denji", "Aki", "Kishibe" ];
console.log("Students");
console.log(students);
console.log(students.length);
console.log(students[2]);
console.log(students[students.length - 1]);
console.log("*****************************************");




