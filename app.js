let gameseq = [];
let userseq =[];
let started = false;
let level =0;
let h2 = document.querySelector("h2");
let h3 = document.querySelector("h3");
let btns =["pink","red","purple","green"];


document.addEventListener("keypress",function(){
    if(started==false){
        console.log("game has satrted");
        started=true;

        levelUp();
    }
});
function btnFlash(btn){
    btn.classList.add("flash");
    setTimeout(function(){
        btn.classList.remove("flash");
    },200)
};
function Userflash(btn){
    btn.classList.add("Userflash");
    setTimeout(function(){
        btn.classList.remove("Userflash");
    },200)
};

function levelUp(){
    userseq=[];
    level++;
    h2.innerText=`LEVEL ${level}`;
    let randInx =Math.floor(Math.random()*3);
    let randcolor = btns[randInx];
    let ranbtn =document.querySelector(`.${randcolor}`);
    // console.log(ranbtn);
    // console.log(randInx);  
    // console.log(randcolor);
    gameseq.push(randcolor);
    btnFlash(ranbtn);


}
 function highest(){
    h3.innerHTML=`Highest score ${level}`;
 }

function check(idx){
    // idx = level-1;
    
    if(userseq[idx]===gameseq[idx]){
        if(userseq.length===gameseq.length){
            setTimeout(levelUp,1000);
        }

    }else{
        h2.innerHTML=`Game over ! Your score <b>@${level}</b> Press any key to satrt again!`;
        document.querySelector("body").style.backgroundColor="red";
        setTimeout(function() {
             document.querySelector("body").style.backgroundColor="white";
            
        }, 200);
        highest();
        resetfn();
    }
     

}
function btnPress(){

    let btn =this;
    
    Userflash(btn);
    userColor=btn.getAttribute("id");
    userseq.push(userColor);
    check(userseq.length-1);
}
 let allBtns = document.querySelectorAll(".btn");
 for(btn of allBtns){
    btn.addEventListener("click",btnPress);
 }
 function resetfn(){
    started=false;
    userseq=[];
    gameseq=[];
    level=0;
 }