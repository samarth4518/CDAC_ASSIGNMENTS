let count = 0;

let decrement = document.querySelector(".b1")
let increment = document.querySelector(".b2")
let reset = document.querySelector(".b3");

let middle = document.querySelector(".middle");


let positive = document.querySelector(".pos");
let negative = document.querySelector(".neg");
let zero = document.querySelector(".zer");

let positive_count=0,negative_count=0,zero_count = 0;



decrement.addEventListener("click",()=>{
    
    count-=1;
    middle.innerHTML=count;
    negative_count= negative_count - 1;
    negative.innerHTML=negative_count;
});

increment.addEventListener("click",()=>{
    count++;
    middle.innerHTML=count;
    positive_count+=1;
    positive.innerHTML=positive_count;
})
reset.addEventListener("click",()=>{
   count=0;
   middle.innerHTML=count;
   zero_count+=1;
   zero.innerHTML=zero_count;
})








