const createTodo=async(todo)=>{


let options={
    method:"Post",
    headers: {
        "Content-type": "application/json"
    },
    // body:JSON.stringify({
        // title: 'Harry',
        // body: 'bhai',
        // userId: 1100,
    // }),
    body:JSON.stringify(todo)
}
let p=await fetch("https://jsonplaceholder.typicode.com/posts", options)
let response= await p.json()
//.json() reads and parses the stream into a usable JavaScript object.
return response

// fetch("https://jsonplaceholder.typicode.com/posts", options)
// .then((response)=>response.json())
// .then((json)=>(console.log(json)))
}

// let todo=createTodo()
// console.log(todo)
/*❓ Why todo is Promise { <pending> }

Because:

    createTodo() is an async function, so it always returns a promise.

    The promise will resolve to the final result (response) later, once the awaits inside are done.

    But when you do console.log(todo), you're logging immediately, before the promise resolves — so you see:

Promise { <pending> }
*/
const getTodo=async(id)=>{
    let response= await fetch(`https://jsonplaceholder.typicode.com/posts/${id}`)
 let r=await response.json()
return r
}

const mainFunc=async()=>{

    let todo={
        title:'Harry2',
        body:'bhai2',
        userId:1000,
    }
    let todor=await createTodo(todo)
    console.log(todor)
    console.log(await (getTodo(2)))
    // console.table(await (getTodo(2)))
}
mainFunc()
// .then((response)=>{
//    return response.json()
// }).then((json)=>{
//     console.log(json)
// })

/*
This returns the result of response.json() implicitly.

It's a shorthand arrow function — when using ()=>expression, the return is automatic

() => expression	Implicit return of the expression
() => { statement; }	Requires return manually if needed
() => (expression)	Also implicit return
✅ That’s why your code works:

Both .then() callbacks are using arrow function shorthand, which is totally valid and works perfectly here.

Let me know if you'd like to see how this looks using async/await instead!  */


/* Code breakdown
method: "Post"
→ This tells the server you're making a POST request (to send data).

headers: { "Content-type": "application/json" }
→ Tells the server you're sending JSON in the body.

body: JSON.stringify({...})
→ Converts your JavaScript object to a JSON string, required for sending via HTTP.\

This sends the POST request to the fake API endpoint.

fetch() returns a Promise, which resolves to a Response object.
This reads the response body as JSON.

response.json() is asynchronous — it returns a Promise that resolves to the parsed JavaScript object.

json contains the parsed response data (like title, body, userId, and a fake id).

It logs the response to the console.
🔎 Note: The id is fake because jsonplaceholder is a testing API. It doesn't actually store the data — just pretends.

Part	Purpose
options	Configures the POST request
fetch(url, options)	Sends the POST request
.then(response => response.json())	Parses the server response as JSON
.then(json => console.log(json))	Logs the result 


h`eaders: {
  "Content-type": "application/json"
}

Let’s break it down:
✅ What does this line do?

It sets the HTTP request header called:

Content-Type: application/json -> It’s an HTTP header that tells the server:

    “The body of this request is in JSON format.”

This tells the server:

    "Hey, I’m sending you data, and that data is in JSON format."

📦 Why is it important?

When you're sending data using fetch() with POST, PUT, or PATCH, you usually include a body like this:

body: JSON.stringify({ name: "Abhay", age: 20 })

 Why do we need Content-Type: application/json?

Because servers need to know how to read the body.

Without this header:

    The server may not parse the body correctly.

    You may get errors like 400 Bad Request. dont understand remove the header and check it

options (optional): An object that tells fetch how to make the request — e.g., what method to use (GET, POST, etc.), headers, request body, etc.

You pass options to fetch() to customize the request — like changing the method from GET to POST, sending data, or adding headers.

*/

