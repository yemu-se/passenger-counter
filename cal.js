 
 let saveEl = document.getElementById("save-el")

 let countEl = document.getElementById("count-el")
console.log(countEl)
let count = 0
console.log(saveEl)

function increment() {
    count +=1
    //countEl.innerContent = count //
     countEl.textContent = count
}

// Save function
function save() {
    let countStr =count + "-"
    //saveEl.innerContent +=countStr  //yyou can also innerHtml =innercontent
    saveEl.textContent += countStr
    countEl.textContent=0
    count = 0
    
    console.log(count) 
    
    
}/*
let welcomeEl = document.getElementById("welcome-el")
  
let name = "Yemane Chekole"
let greating= "hi everybody I am  "
welcomeEl.innerHTML = greating + name + "👍"*/

