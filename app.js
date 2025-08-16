 let userscore=0;
 let compscore=0;

 let choices = document.querySelectorAll(".choice");
 const msg= document.querySelector("#msg");
const userscorepara= document.querySelector("#user-score");
const comscorepara= document.querySelector("#comp-score");

const gencompchoice= ()=>{
    const option= ["rock", "paper", "scissors"]; 
   const randIdx=   Math.floor(Math.random()*3);
   return option[randIdx]; 
}
const  drawgame=()=>{ console.log("game was draw"); 
msg.innerText="it's a draw"}

const showwinner= (userWin)=>{
    if (userWin){userscore++;
        userscorepara.innerText=userscore;
         console.log("you win!");
          msg.innerText= "you win!";
        msg.style.backgroundcolor="green";}
     else{compscore++;
        comscorepara.innerText=compscore; 
         console.log("you lost");
         msg.innerText="you lost!";
         msg.style.backgroundcolor="red"}
}

 const playGame= (userchoice)=> {
     console.log("user choice", userchoice); 
const compchoice = gencompchoice();
console.log( "comp choice", compchoice); 

if(userchoice=== compchoice){ drawgame();

}
else {
    let userWin= true; 
    if (userchoice==="rock"){ //scissors, paper
     userWin= compchoice=== "paper"?false:true;
 
}
else if(userchoice==="paper"){ //rock, scissors
userWin= compchoice==="rock"?true:false; }

else{ userWin= compchoice==="rock"?false:true;

}
showwinner(userWin, userchoice, compchoice);
 }
};

 choices.forEach((choice) => { 
     console.log(choice);
     choice.addEventListener("click", ()=>{
         const userchoice = choice.getAttribute("id"); 
        
         playGame(userchoice);  
     })
  })