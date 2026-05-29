const choices = document.querySelectorAll(".choice");
let playerScore = document.querySelector("#player-score");
let compScore = document.querySelector("#comp-score");
let msg = document.querySelector("#msg");
let reset = document.querySelector("#reset");

//for the player score
let player = 0;
let comp = 0;

//genarate an random choice
const compChoice = () => {
    let choice = ["rock","paper","scissors"];
    return choice[Math.floor(Math.random()*3)];
}

//an funtion to retutn who win
const playgame = (userchoice,compchoice) =>{
    if(userchoice !== compchoice){
        if(userchoice === "rock"){
            return compchoice === "paper" ? false : true;
        }
        else if(userchoice === "paper"){
            return compchoice === "scissors" ? false : true;
        }
        else{
            return compchoice === "rock" ? false : true;
        }
    }
}

//the main logic, trigger when user make a move
choices.forEach((choice) =>{
    choice.addEventListener('click',() => {
        let userchoice = choice.id;
        let compchoice = compChoice();
        let result = playgame(userchoice,compchoice);

        if(userchoice !== compchoice){
            if(result){
                player++;
                msg.innerText = `your ${userchoice} win against the ${compchoice}`;
                msg.style.backgroundColor = "green";
                playerScore.innerText = player;

            }else{
                comp++;
                msg.innerText = `your ${userchoice} lose against the ${compchoice}`;
                msg.style.backgroundColor = "red";
                compScore.innerText = comp;
            }
        }else{
            msg.innerText = 'It is an Draw';
            msg.style.backgroundColor = "gray";
        }
    })
})

//reset the whole game
reset.addEventListener("click",() => {
    player = 0;
    comp = 0;
    playerScore.innerText = player;
    compScore.innerText = comp;
    msg.style.backgroundColor = "black";
    msg.innerText = "make your move";
})