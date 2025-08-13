const choices = ["rock", "paper", "scissors"]; 
const playerdisplay=document.getElementById("playerdisplay");
const compdisplay=document.getElementById("compdisplay");
const resultdisplay=document.getElementById("resultdisplay");
const playerscoredisplay=document.getElementById("playerscoredisplay");
const compscoredisplay=document.getElementById("compscoredisplay");
let playerscore=0;
let compscore=0;


function playgame(Playerchoices){
    const compchoice=choices[Math.floor(Math.random()*3)];
    let result="";
    if(Playerchoices===compchoice){
        result="IT'S A TIE!";
    }
    else{
        switch(Playerchoices){
            case "rock":
               result= (compchoice==="scissors")?"YOU WIN":"YOU LOSE";
               break;
               case "paper":
                result=(compchoice==="rock")?"YOU WIN":"YOU LOSE";
                break;
                case "scissors":
                result = (compchoice === "paper") ? "YOU WIN" : "YOU LOSE";
                break;

        }
    }
    playerdisplay.textContent=`PLAYER: ${Playerchoices}`;
    compdisplay.textContent=`COMPUTER: ${compchoice}`;
    resultdisplay.textContent=result;
    resultdisplay.classList.remove("redtext","colortext");

    switch(result){
        case "YOU WIN":
            resultdisplay.classList.add("redtext");
            playerscore++;
            playerscoredisplay.textContent=playerscore;
            break;
            case "YOU LOSE":
                resultdisplay.classList.add("colortext");
                compscore++;
                compscoredisplay.textContent=compscore;
                break;
    }

}

