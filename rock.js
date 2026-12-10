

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

/*vee = getComputerChoice();

console.log(vee);*/

function getHumanChoice(){

    let choice = prompt("What is your choice? (1-Rock 2-Scissors 3 - Paper");

    let chosen = parseInt (choice);

    if (chosen == 1){
        return "Rock";
    }
    else if (chosen == 2){
        return "Scissors";
    }
    else{
        return "Paper";
    }
}

vee = getHumanChoice();

console.log(vee);