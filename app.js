//let input = document.querySelector(".inp")


//let button = document.querySelector(".btn")
//button.onclick = function(){
 //console.log(input.value)
//}
let input = document.querySelector(".inp")
let button = document.querySelector(".btn")
let out = document.querySelector(".out")

button.onclick =  function(){
    out.style.color = "blue"
    out.style.fontSize = "35px"
    out.style.backgraundColor = "#ddd"
    out.style.width = "200px"



   if( out.innerHTML = input.value){
    alert("Ви нічого не ввели!")
   }else{
      out.innerHTML = input.value
   }
}

let count = 0
document.querySelector(".clickerBtn").onclick = function(){
count ++ //додати +1 - сокрочено
if(count > 50){
    out.style.color = "green"
}
if(count > 150){
    out.style.color = "orange"
    

}
if(count > 500){
    out.style.color = "red"
    
}
if(count > 1000){
    out.style.color = "black"
    out.innerHTML = "Game over!"
    return
}
out.innerHTML = count
}


