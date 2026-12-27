let drink ="chai";

let cups = Math.random() > 0.5 ? 10 : 5;

let channleName = "no one"

const Order = ["12","29","27","1212"];
 
let currentOrder :string | undefined;

for(let order of Order){
   if(order === "27"){
      currentOrder = order
      break
   }
   currentOrder = "11";  
}

console.log(currentOrder)