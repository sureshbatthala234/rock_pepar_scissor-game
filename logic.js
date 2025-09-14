
let n=Math.floor(Math.random()*3)+1;
console.log(n);
let btns=document.querySelectorAll(".suri");
console.log(btns);
let e1=document.querySelector("#you");
let e2=document.querySelector("#online");
console.log(e1.innerText);
console.log(e2.innerText);
let e3=document.querySelector("#result");
console.log(e3.innerText);
for (let i = 0; i < 3; i++) {
        btns[i].addEventListener("click", function() {
            func(i + 1);
        });
    }
function func(value){
let number=Math.floor(Math.random()*3)+1;
if((value===1&&number===1)||(value===2&&number===2)||value===2&&number===2){
e3.innerText="match draw";
}
if(value===1&&number==2){
    e1.innerText=Number(e1.innerText)+1;
    e3.innerText="you win";
}
if(value===1&&number==3){
    e2.innerText=Number(e2.innerText)+1;
    e3.innerText="computer win";
}
if(value===2&&number==3){
    e1.innerText=Number(e1.innerText)+1;
    e3.innerText="you win";
}
if(value===2&&number==1){
    e2.innerText=Number(e2.innerText)+1;
    e3.innerText="computer win";
}
if(value===3&&number==1){
    e1.innerText=Number(e1.innerText)+1;
    e3.innerText="you win";
}
if(value===3&&number==2){
    e2.innerText=Number(e2.innerText)+1;
    e3.innerText="computer win";
}
}

