// sessionStorage.setItem("name","harry")
// undefined
// sessionStorage.getItem("name")
// "harry"
// sessionStorage.clear()
// undefined
// sessionStorage.removeItem()
// sessionStorage.setItem("name","harry")
// undefined
// sessionStorage.removeItem()
// sessionStorage.removeItem("name")
// undefined
// sessionStorage.setItem("name","harry")
// undefined
// sessionStorage.removeItem("name")
// undefined 

window.onstorage=(e)=>{
    alert("changed")
    console.log(e)
}
// localStorage.setItem("name", "rohit");
// localStorage.setItem("name", "mohit2");
