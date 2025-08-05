let p=fetch("https://goweather.xyz/weather/india")  // fetch returns a Promise

/*  Why fetch() returns a Promise:

Because the network request takes time (it’s asynchronous), and JavaScript doesn’t block the main thread. So fetch() gives you a promise to say:

    "I'll let you know when the data is ready!" */

p.then((response)=>{

    // This 'response' is the HTTP response object from the fetch request
/* response is a Response object.

It does NOT contain the actual data yet — you must call .json(), .text(), etc. to read it.

You can think of it as the "envelope" — you need to open it to get the data. */

console.log(response.status)
console.log(response.ok)
console.log(response.headers) //It’s a Headers object that contains metadata sent by the server in the response.
 
/*  🧾 Breakdown:

Part	Type	Meaning
The JSON data =>	Data	This is the actual useful weather info
The headers => above	Metadata	Info about the response: format, size, date, etc.  */

// n web development, it refers to extra information that describes the main content of a message (like an HTTP request or response), but is not the actual content itself.

/* ✅ Why is metadata important?

Because:

    It helps the browser know how to handle the data.

    It tells developers how to interpret, cache, or secure the response.

    It allows efficient and smart communication between client and server.

    */

// console.log(response.text())

    return response.json()  // Onlu use one .json( ) yaa .text()
    // return response.text()

    /* Reads the response body from the server.



Parses it as JSON (JavaScript Object Notation).

Returns a promise that resolves to a JavaScript object.

*/


}).then((response)=>{
    console.log(response)
})