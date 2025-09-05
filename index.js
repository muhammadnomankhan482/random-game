function start(){
    var restart = "yes"
    while(restart == "yes"){
    var random = Math.floor(Math.random()*6)+1 ;
    var guessNum = prompt("Guess & Enter the number between 1 to 6");
    if(parseInt(guessNum) === random){
        alert("Congratulations You Win!!");
        // restart = "true"
    }else{
        alert(`oops!! Better luck Next Time. The number was ${random}`);
    }
    restart = prompt("Do you want to restart game?? (yes/no)");

    }
    alert("Thank's for playing");
}


