let boxes = document.querySelectorAll('.box');
let resetBtn = document.querySelector('#resetBtn');
let newGameBtn = document.querySelector('#mds-btn');
let msgContainer = document.querySelector(".msg-container");
let msg = document.querySelector("#msg");

let turnO = true; // true for O's turn, false for X's turn

const winPatterns = [
    [0, 1, 2], // Row 1
    [3, 4, 5], // Row 2
    [6, 7, 8], // Row 3
    [0, 3, 6], // Column 1
    [1, 4, 7], // Column 2
    [2, 5, 8], // Column 3
    [0, 4, 8], // Diagonal from top-left to bottom-right
    [2, 4, 6]  // Diagonal from top-right to bottom-left
];



boxes.forEach((box) => {
    box.addEventListener('click', () => {
       console.log('Box clicked');
       if (turnO) {
        box.innerText ='O'; 
        turnO = false;
       } else {
        box.innerText ='X'; 
        turnO = true;
        
        }
        box.disabled = true;
        checkWiner();
    });
});

const showWiner = (winer) => {
    msg.innerHTML = `Congratulations, Winer is  ${winer}`;
    msgContainer.classList.remove("hide");
}


const checkWiner = () => {
    for (let pattern of winPatterns) {

        let pos1Val = boxes[pattern[0]].innerText;
        let pos2Val = boxes[pattern[1]].innerText;
        let pos3Val = boxes[pattern[2]].innerText;

        if (pos1Val != "" && pos2Val != "" && pos3Val != "") {

            if (pos1Val === pos2Val && pos2Val === pos3Val) {
                console.log("Winer:", pos1Val);
                showWiner(pos1Val);
                return;
            }
        }
    }
};
