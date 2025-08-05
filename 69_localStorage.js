let Key = prompt("Enter Key you want to set");
let Value = prompt("Enter Value you want to set");

localStorage.setItem(Key, Value);
console.log(`the value at ${Key} is ${localStorage.getItem(Key)}`);
if (Key === "red" || Key === "blue") {
  localStorage.removeItem(Key);
   console.log(`${Key} was removed from localStorage.`);
}
 else {
  console.log(`${Key} was NOT removed.`);
}

if(Key==0){
    localStorage.clear()
}