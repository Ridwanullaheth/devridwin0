/*let input = prompt("Input an alphabet")
if (["a", "e", "i", "o", "u"].includes(input)) {
    alert(`${input} is a vowel`)
} else [alert(`${input} is a consonant`)]

let amount= prompt("total purchase amount")
const discountpercentage10=(amount * 0.1)
const discountpercentage20= (amount * 0.2)


if (amount < 50) { alert("No discount")}

if (amount >= 50 && amount < 100) 
    alert(`your discount price is$ ${amount - discountpercentage10 }`)
else if (amount >= 100)
    alert (`your discount price is$ ${amount - discountpercentage20 }`)*/


let bodyweight =prompt("Input your body weight in Kg")

let height = prompt("Your height in m")
alert (`BMI = ${bodyweight / (height^2)}`)

if (BMI <18.5)
    alert(`underage`)
if (BMI <=18.5 && BMI > 24.9)
    alert(`Normal Weight`)
if (BMI <25 && BMI>= 29.9)
    alert(`Overweight`)
if (BMI >=30 )
    alert(`obese`)