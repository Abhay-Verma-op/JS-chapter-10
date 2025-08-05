// In JavaScript, cookies are used to store small pieces of data (like user preferences, session data, etc.) on the user's browser.

console.log(document.cookie);
document.cookie = "name=harry12123212";
document.cookie = "name2=harry1212321255";
document.cookie = "name=harry";

let key = prompt("Enter your key");
let value = prompt("Enter your value");
document.cookie = `${encodeURIComponent(key)}=${encodeURIComponent(value)}`;
//decodeURIComponent
console.log(document.cookie);


