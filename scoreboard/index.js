
let homescore = document.getElementById("count-scoreH")
let guestscore = document.getElementById("count-scoreG")

let count = 0
let count2 =0


function scoreplus1(){
 count= count+1
 homescore.innerText = count
  
}
function scoreplus2(){
 count= count+2
 homescore.innerText = count
  
}
function scoreplus3(){
 count= count+3
 homescore.innerText = count
  
}


function scoreplus1G(){
 count2= count2+1
 guestscore.innerText = count2
  
}

function scoreplus2G(){
 count2= count2+2
 guestscore.innerText = count2
  
}
function scoreplus3G(){
 count2= count2+3
 guestscore.innerText = count2
  
}


