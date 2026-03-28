let buttonEle=document.getElementById("roll-button")

let diceEl=document.getElementById("dice")
let rollHis=document.getElementById("roll-history")


let historyList=[]

function rollDice(){
    let rollResult=Math.floor(Math.random() *6)+1
    let diceFace=getDiceface(rollResult)

    diceEl.innerHTML=diceFace

    historyList.push(rollResult)

    // console.log(rollResult);
    // console.log(diceFace);
    rollUpdate()
    
    
}

function rollUpdate(){
    rollHis.innerHTML=""
    for(let i=1;i<historyList.length;i++){
        let listItem=document.createElement("li")

        listItem.innerHTML=`Roll ${i} : <span>${getDiceface(historyList[i]) }</span>`
        rollHis.appendChild(listItem)
    }

}

function getDiceface(rollResult){
    switch(rollResult){
        case 1:
            return "&#9856"
        case 2:
            return "&#9857"
        case 3:
            return "&#9858"
        case 4:
            return "&#9859"
        case 5:
            return "&#9860"
        case 6:
            return "&#9861"
        default:
            return ""
    }

}


buttonEle.addEventListener("click", () => {
    diceEl.classList.add("roll-animation")
    // console.log("click");
    setTimeout(()=>{
        diceEl.classList.remove("roll-animation")
        rollDice()
    },1000)
})