
const Gameboard = (function(){

let board = ["","","","","","","","",""];

const getBoard = () => board;

const placeMark = (index, mark) => {
if(board[index] !== "") return false;
board[index] = mark;
return true;
};

const reset = () => {
board = ["","","","","","","","",""];
};

return {getBoard, placeMark, reset};

})();



const Player = (name, marker) => {
return {name, marker};
};



const GameController = (function(){

let player1;
let player2;

let currentPlayer;
let gameOver = false;

const startGame = (name1,name2) => {

player1 = Player(name1 || "Player 1","X");
player2 = Player(name2 || "Player 2","O");

currentPlayer = player1;
gameOver = false;

Gameboard.reset();
DisplayController.render();

DisplayController.setMessage(currentPlayer.name + "'s turn");

};


const switchPlayer = () => {
currentPlayer = currentPlayer === player1 ? player2 : player1;
};


const checkWinner = () => {

const board = Gameboard.getBoard();

const combos = [
[0,1,2],
[3,4,5],
[6,7,8],
[0,3,6],
[1,4,7],
[2,5,8],
[0,4,8],
[2,4,6]
];

for(let combo of combos){

const [a,b,c] = combo;

if(board[a] && board[a] === board[b] && board[a] === board[c]){
return true;
}

}

return false;

};


const checkTie = () => {

return Gameboard.getBoard().every(cell => cell !== "");

};


const playRound = (index) => {

if(gameOver) return;

const success = Gameboard.placeMark(index,currentPlayer.marker);

if(!success) return;

DisplayController.render();

if(checkWinner()){

DisplayController.setMessage(currentPlayer.name + " wins!");
gameOver = true;
return;

}

if(checkTie()){

DisplayController.setMessage("Tie game!");
gameOver = true;
return;

}

switchPlayer();

DisplayController.setMessage(currentPlayer.name + "'s turn");

};


return {startGame,playRound};

})();



const DisplayController = (function(){

const cells = document.querySelectorAll(".cell");
const message = document.getElementById("message");

const render = () => {

const board = Gameboard.getBoard();

cells.forEach((cell,index)=>{
cell.textContent = board[index];
});

};

const setMessage = (msg)=>{
message.textContent = msg;
};

cells.forEach(cell => {

cell.addEventListener("click",()=>{

const index = cell.dataset.index;
GameController.playRound(index);

});

});

document.getElementById("start").addEventListener("click",()=>{

const p1 = document.getElementById("player1").value;
const p2 = document.getElementById("player2").value;

GameController.startGame(p1,p2);

});

document.getElementById("restart").addEventListener("click",()=>{

GameController.startGame();

});

return {render,setMessage};

})();