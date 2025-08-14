let gameSeq=[];
let userSeq=[];
let btns=[
  "yellow","red","purple","green"
];

let started=false;
let level=0;
let h2=document.querySelector("h2");
document.addEventListener("keypress",function(){
    if(started==false){
        console.log("Game Started!");
        started=true;
        levelup();
    }
});
function gameFlash(btn){
    btn.classList.add("flash");
    //remove white background after 1sec
    setTimeout(function(){
        btn.classList.remove("flash");
    },300)
}
function userFlash(btn){
    btn.classList.add("userflash");
    //remove white background after 1sec
    setTimeout(function(){
        btn.classList.remove("userflash");
    },300)
}
function levelup(){
    userSeq=[];
    level++;
    h2.innerText=`level ${level}`;
    //generate random color
    let randomIndex=Math.floor(Math.random()*3);
    let randColor=btns[randomIndex];
    let randbtn=document.querySelector(`.${randColor}`);
    //after random color is generated push it in gameSeq
    gameSeq.push(randColor);
    console.log(gameSeq);
    gameFlash (randbtn);
}
function checkAns(idx){
    // console.log("curr level: ",level);
    // //jo current level vahi size hoga game sequence and user sequesnce
    // let idx=level-1;
    if(userSeq[idx]===gameSeq[idx]){
         if(userSeq.length==gameSeq.length){
            // levelup();
            setTimeout(levelup,1000);
        }
    }else{
       h2.innerHTML=`Game Over! Your score was <b>${level}</b> <br> Press any key to Restart.`
       document.querySelector("body").style.backgroundcolor="red";
       setTimeout(function(){
        document.querySelector("body").style.backgroundcolor="white";
       },150);
       reset();
    }
}
function btnPress(){
    console.log(this);//btn konsa press kiya
    let btn=this;
    userFlash(btn);//press kiya hova button flash hoga
    //user id from html to get color
    userColor=btn.getAttribute("id");
    console.log(userColor);
    userSeq.push(userColor);

    checkAns(userSeq.length-1);
} 
//if any btn is pressed btnPress function will be called
let allBtns=document.querySelectorAll(".btn");
for(btn of allBtns){
    btn.addEventListener("click",btnPress);
}
function reset(){
    started=false;
    gameSeq=[];
    userSeq=[];
    level=0;
}