console.log("Hello world")

//Nodelist object
const el = document.querySelectorAll(".red-square")
//convert Nodelist ot array
const elArray = Array.from(el);

console.log(el);
console.log(elArray);

//loop over and change the backgroundcolor of each element
for ( let index = 0; index< el.length; index++) {
    const element = el[index];
    element.style.backgroundColor = "limegreen";
}

const md = document.querySelectorAll (".modified")

// const mdArray = Array.from(md);

for ( let index = 0; index < md.length; index++){
    const element = md [index]
    element.textContent = "Modified by Javascript"
}

const p = document.querySelector("myP")
const demo = document.querySelector("#demo")
//console.log (mdArray)

console.log(p.textContent)
console.log(p.innerText)

demo.textContent = p.textContent

