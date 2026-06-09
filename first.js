let boxes=document.querySelectorAll(".box");
let reset=document.querySelector("#reset");
let newGame=document.querySelector("#newgame");
let msgContainer=document.querySelector(".msgContainer");
let msg=document.querySelector("#msg");


let turnO=true;

const winPatterns=[
    [0,1,2],
    [0,3,6],
    [0,4,8],
    [1,4,7],
    [2,5,8],
    [2,4,6],
    [3,4,5],
    [6,7,8]
]

boxes.forEach((box)=>{
    box.addEventListener("click",()=>{
        if(turnO){
            box.innerText="O";
            turnO=false;
        }else{
            box.innerText="X";
            turnO=true;
        }
        box.disabled=true;
        checkWinner();
    })
})

const resetGame=()=>{
    turnO=true;
    enabledBtn();
    msgContainer.classList.add("hide");
}

const checkWinner =()=>{
    for(let pattern of winPatterns){
        let posVal1=boxes[pattern[0]].innerText;
        let posVal2=boxes[pattern[1]].innerText;
        let posVal3=boxes[pattern[2]].innerText;

        if(posVal1 !== "" && posVal2 !=="" && posVal3 !==""){
            if(posVal1 === posVal2 && posVal2 === posVal3 ){
                showWinner(posVal1);
            }
        }
    }
}

const showWinner=(winner)=>{
    msg.innerText =` Congratulations, Winner is ${winner}`;
    msgContainer.classList.remove("hide");
    disabledBtn();
}

const disabledBtn=()=>{
    for(box of boxes){
        box.disabled=true;
    }
}
const enabledBtn=()=>{
    for(box of boxes){
        box.disabled=false;
        box.innerText="";
    }
}

newGame.addEventListener("click",resetGame);
reset.addEventListener("click",resetGame);