let age = Number(prompt("What is your age"));
if (age >= 18) {
  alert("Congratulation,You are eligible to vote");
} else {
  alert(`sorry, Your ${age}  did not meet the requirement`);
}

const score = +prompt("input your score");

if (score >= 70) {
  console.log("A")
} else if (score >= 60 && score < 70) {
  console.log("B")
} else if (score >= 50 && score < 60) {
  console.log("C")
} else if (score >= 40 && score < 50) {
  console.log("D")
} else if (score >= 30 && score < 40) {
  console.log("E")
} else if (score >= 0 && score < 30) {
  console.log("F")
}
