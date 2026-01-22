 let min = 1;
 let max = 3;




function getComputerChoice(){
    let num = Math.floor(Math.random()*(max-min + 1)+ min);
    

    if (num == 1 ){
        return "Rock";

    }
    else if (num == 2){
         return "Paper";
    }

    else{
        return "Scissors";
    }
}



 function getHumanChoice(){
    let answer = prompt("Rock, Paper, Scissors?")
    console.log(answer);
    return answer;
 }

 getHumanChoice();

 let humanScore = 0;
 let computerScore =0;

 function playRound(humanChoice, computerChoice){
    if(humanChoice === computerChoice){
        console.log(`it's a tie you both chose ${humanChoice}!!! ` );
    }
    else if(
        (humanChoice === 'Paper ' && computerChoice === "Rock") ||
        (humanChoice === 'Rock' && computerChoice === "Scissors") ||
        (humanChoice === 'Scissors' && computerChoice === "Paper") ){
            console.log(`${humanChoice} beats ${computerChoice}. You win!!`)
        }
    else{
        console.log(`${computerChoice} beats ${humanChoice}. You lose!!!!`)
    }
 }

const humanSelection = getHumanChoice();
const computerSelection = getComputerChoice();

 playRound(humanSelection, computerSelection);


 function game(){
    for( let i = 1 ; i <= 5; i++)
    {   
        let playerChoice = prompt("Rock,Paper,Scissors?");
        let computerChoice = getComputerChoice;

     console.log(`Round ${i}:`)

     playRound(humanSelection, computerSelection);

    }
 }


 game()