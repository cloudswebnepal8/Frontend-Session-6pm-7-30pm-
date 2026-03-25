let button = document.getElementById("button");
button.addEventListener("dblclick", function () {
    alert("Hello");
    console.log("Hello, we are learning addEventListener")

})

// let para=document.getElementById("para");
// para.addEventListener("mouseover",function(){
//     para.style.backgroundColor="yellow"
// })

let input=document.getElementById("keypress");
input.addEventListener("keypress",function(){
    console.log("Key was pressed")
    alert("key was pressed.")
})