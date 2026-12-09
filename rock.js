

function getComputerChoice(){

    let rand = (Math.floor(Math.random() * 90) + 1);

    //console.log(rand);
    
    if (rand < 30){
        return "Scissors";
    }
    else if (30 <= rand >= 60) {
        return "Paper";
    }
    else{
        return "Rock"
    }
}

vee = getComputerChoice();

console.log(vee);