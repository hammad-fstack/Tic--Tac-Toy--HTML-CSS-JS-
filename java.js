let boxes = document.querySelectorAll(".btn");
let resetbtn = document.querySelector(".reset");
let newgamebtn = document.querySelector("#new");
let msgcont = document.querySelector(".msg-container");
let msg =document.querySelector("#msg");

let turn0 =true;
let values =
[[0,1,2],
[0,3,6],
[0,4,8],
[1,4,7],
[2,5,8],
[2,4,6],
[3,4,5],
[6,7,8]];
boxes.forEach((btn)=>{
btn.addEventListener("click", ()=>{
if(turn0){
    btn.innerHTML="0"
    turn0=false;
}else{
    btn.innerHTML="X"
    turn0=true
}
btn.disabled=true

checkWinner(); 
});
});
let checkWinner = () => {
for(let val of values){
    let pos1 =boxes[val[0]].innerHTML;
    let pos2 =boxes[val[1]].innerHTML;
    let pos3 =boxes[val[2]].innerHTML;

    if(pos1 != "", pos2 != "", pos3 != "" ){
        if(pos1 ===pos2 && pos2 ===pos3){
showWinner(pos1)
}};
}};
const showWinner =(winner) =>{
msg.innerText=`CONGRATULATIONS, THE WINNER IS ${winner}`
msgcont.classList.remove("hide");
disableBoxes()
}
const disableBoxes =()=>{
    for(let box of boxes){
        box.disabled=true
    }
}
const enableBoxes=()=>{
    for(let box of boxes){
        box.disabled=false
        box.innerText=""
    }
}
const resetGame =()=>{
    turn0=true
    enableBoxes();
    msgcont.classList.add("hide")
}
newgamebtn.addEventListener("click", resetGame)
resetbtn.addEventListener("click", resetGame)
