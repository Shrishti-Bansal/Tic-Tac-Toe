let boxes=document.querySelectorAll(".box");
let resetBtn=document.querySelector("#reset-btn");

let turnO= true;

const winPatterns=[
    [0,1,2],
    [1,3,6],
    [0,4,8],
    [1,4,7],
    [2,5,8],
    [2,4,6],
    [3,4,5],
    [6,7,8],
];

boxes.forEach((box) => {
    box.addEventListener("click",()=>{
        
        if(turnO){

            box.innerText="0";
            turnO=false;

        }
        else{
            box.innerText="X";
            turnO=true;
        }
        box.disabled=true;

        checkWinner();
    
    });
    
});
function checkWinner() {
  for (let pattern of winPatterns) {
    let [a, b, c] = pattern;
    let val1 = boxes[a].innerText;
    let val2 = boxes[b].innerText;
    let val3 = boxes[c].innerText;

    if (val1 !== "" && val1 === val2 && val2 === val3) {
      
      disableAllBoxes();
      return alert(`${val1} wins! 🎉`);
    }
   
  }
}

// Disable all boxes after win
function disableAllBoxes() {
  boxes.forEach(box => box.disabled = true);
}

// Reset game
resetBtn.addEventListener("click", () => {
  boxes.forEach((box) => {
    box.innerText = "";
    box.disabled = false;
  });
  turnO = true;
});