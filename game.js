let userScore =0;
let compScore =0;


const choices =document.querySelectorAll(".choice");
const msg=document.querySelector("#msg");
const userScorepara=document.querySelector("#user-score");
const compScorepara=document.querySelector("#comp-score");

const genCompchoice=()=>{
    const option=["Rock","Paper","Scissor"];
    const randomIdx=Math.floor(Math.random()*3);
    return option[randomIdx];
}
const drawGame=()=>{
    console.log("game was draw.");
    msg.innerText="Game Draw. Play Again !";
    msg.style.backgroundColor="gray";
}
const showWiner=(userwin,userchoice,compchoice)=>{
    if(userwin){
        userScore++;
        userScorepara.innerText=userScore;
        console.log("you win !");
        msg.innerText=`You Win ! Your ${userchoice} beats ${compchoice}`;
        msg.style.backgroundColor="green";
    }
    else{
        compScore++;
        compScorepara.innerText=compScore;
        console.log("you lose");
        msg.innerText=`You Lose ${compchoice} beats Your ${userchoice}`;
        msg.style.backgroundColor="red";
    }
}
const playGame=(userchoice)=>{
    console.log("user choice =",userchoice);
    // genrate computer choice
    const compchoice=genCompchoice();
    console.log("computer choice=",compchoice);

    if(userchoice === compchoice){
       drawGame();
    }else{
        let userwin=true;
        if(userchoice==="Rock"){
            //scissor or paper
        userwin=compchoice==="Paper"? false:true;
        }else if(userchoice==="Paper"){
            //scissor or rock
        userwin=compchoice==="Scissor"? false:true;
        }else{
            //rock, paper
        userwin=compchoice==="Rock"? false:true;
        }
    showWiner(userwin,userchoice,compchoice);
    }
}
choices.forEach((choice)=>{
    choice.addEventListener("click",()=>{
        const userchoice=choice.getAttribute("id");
        playGame(userchoice);
    })
})