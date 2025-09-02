let box = document.querySelectorAll(".box");
let reset = document.querySelector("#reset");
let newgame=document.querySelector("#new-button");
let msg=document.querySelector("#msg");
let container=document.querySelector(".msg-container");
let draw=document.querySelector("#draw")

let turn0 = true;

const winpatterns = [
    [0, 1, 2],
    [0, 3, 6],
    [0, 4, 8],
    [1, 4, 7],
    [2, 5, 8],
    [2, 4, 6],
    [3, 4, 5],
    [6, 7, 8],
];

const resetgame=()=>{
    turn0=true;
    enabledBoxes();
    container.classList.add("hide");
}

box.forEach((box) => {
    box.addEventListener("click", () => {
        console.log("button was clicked");
        if (turn0) {
            box.innerText = "o";
            turn0 = false;
        } else {
            box.innerText = "x";
            turn0 = true;
        }
        box.disabled = true;

        checkWinner();
    });
});


const disabledBoxes=()=>{
    for(let boxes of box ){
        boxes.disabled=true;
    }
}

const enabledBoxes=()=>{
    for(let boxes of box ){
        boxes.disabled=false;
        boxes.innerText="";
    }
}

const showWinner=(winner)=>{
    msg.innerText=`Congratulation Winner is ${winner}`;
    container.classList.remove("hide") 
    disabledBoxes();
}

// const gameDraw=()=>{
//     draw.innerText="The game is darw";
    
// }

const checkWinner = () => {
    for (let pattern of winpatterns) {

        let pos1 = (box[pattern[0]].innerText)
        let pos2 = (box[pattern[1]].innerText)
        let pos3 = (box[pattern[2]].innerText)

        if (pos1 != "" && pos2 != "" && pos3 != "") {
            if (pos1 === pos2 && pos2 === pos3) {
                console.log("winner",pos1);
              showWinner(pos1);
            }
            if(winpatterns !== winpatterns ){
                console.log("the game is draw")
                gameDraw();
            }
        }

    }

}

newgame.addEventListener("click",resetgame);
reset.addEventListener("click",resetgame);