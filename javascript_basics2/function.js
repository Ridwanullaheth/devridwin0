function sum(a, b) {
  return a + b;
}

const result = sum(4, 5);
console.log(result);


function diff(Num1, Num2) {
  const diff =(Num2 - Num1);
  return diff;
}
console.log( diff(2,4))


function square(Num1) {
  return Num1 ** 2;
}
console.log(square(4))

const final_res = square(difference(4, 10));
console.log(final_res);

function difference(a, b) {
  let result;
  if (a > b) {
    return a - b;
  } else {
    return b - a;
  }

  return result;

}
console.log(diff(2, 8));
console.log(diff(8, 2));


const product = (a, b) => {
  const res = a * b;

  return res;
};

console.log(product(4, 8));
console.log(product(16, 2));

const division = (a, b) => a / b;

console.log(division(10, 2));
