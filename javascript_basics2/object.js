/*let person = {
    firstName: "John",
    lastName: "Lennon",
    age: 20,
    isStudent: true,
  };
  console.log(person.firstName);
  console.log(person.isStudent);
  console.log(person["lastName"]);
  console.log(person); 

function multiples(num) {
  const arr = [];
  for (let i = 1; i <= 12; i++) {
    const result = num * i;
    arr.push(result);
  }
  return arr;
}
console.log(multiples(2));
console.log(multiples(3));

function multiples_square(arr) {
  const arra = { arr };
  return arra ** 2;
}
console.log(multiples_square(arr));*/

const frenchNumbers = [
  "un",
  "deux",
  " trois",
  "quarte",
  "cinq",
  "six",
  " sept",
  "huit",
];

const upperCaseNumbers = [];

function upper(str) {
 const result= str.toUpperCase();
  upperCaseNumbers.push(result);
}
frenchNumbers.forEach(upper);

console.log(upperCaseNumbers);
