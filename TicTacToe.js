let boxes = document.querySelectorAll(".box");
let resetbtn = document.querySelector("#reset-btn");
let newbtn = document.querySelector("#New-btn");
let msgcontainer = document.querySelector(".msg-container");
let msg = document.querySelector(".msg");

let TurnO = true;

let Winpattern = [
    [0,1,2],
    [0,3,6],
    [0,4,8],
    [1,4,7],
    [2,5,8],
    [2,4,6],
    [3,4,5],
    [6,7,8]
];

const resetgame = () => {
    TurnO = true;
    enableboxes();
    msgcontainer.classList.add("hide");
}

boxes.forEach((box) =>{
    box.addEventListener("click",() =>{
        if(TurnO){
            box.innerText="O";
            TurnO = false;
        }
        else{
            box.innerText="X";
            TurnO = true; 
        }
       box.disabled = true;

       checkwinner();
    });
});

const disableboxes = () => {
    for(let box of boxes){
        box.disabled = true;
    }
}
const enableboxes = () => {
    for(let box of boxes){
        box.disabled = false;
        box.innerText = "" ;
    }
}

const showwinner = (winner) => {
    msg.innerText =`Congratulation ,Winner is ${winner}`;
    msgcontainer.classList.remove("hide");
    disableboxes();
}

const checkwinner = () =>{
    let isWinner = false;

    for(let pattern of Winpattern){
        let posval1 = boxes[pattern[0]].innerText;
        let posval2 = boxes[pattern[1]].innerText;
        let posval3 = boxes[pattern[2]].innerText;

        if(posval1 !="" && posval2 !="" && posval3 != ""){
            if(posval1 === posval2 && posval2 === posval3){
                showwinner(posval1);
                isWinner = true;
                return;   // stop further checking
            }
        }
    }

    // ⭐ Draw logic
    let allFilled = true;
    boxes.forEach((box)=>{
        if(box.innerText === ""){
            allFilled = false;
        }
    });

    if(allFilled && !isWinner){
        msg.innerText = "😅 Match Draw!";
        msgcontainer.classList.remove("hide");
    }
}


newbtn.addEventListener("click",resetgame);
resetbtn.addEventListener("click",resetgame);