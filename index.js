function game(tiri){

    let player1 = 0;
    let player2 = 0;

    for (let i = 0; i < tiri; i++){

        let tiriplayer1 = Math.floor(Math.random() * (6 - 1) + 1);
        let tiriplayer2 = Math.floor(Math.random() * (6 - 1) + 1);

        player1 = player1 + tiriplayer1;
        player2 = player2 + tiriplayer2;

    }

    if(player1 > player2){
        return `player1 ha vinto con un punteggio di ${player1}`

    }else if (player2 > player1) {
        return `player2 ha vinto con un punteggio di ${player2}`
        
    }else {
        return `pareggio con un punteggio di ${player1}`
    }



}

 let tiri = Number(prompt ("quanti tiri vuoi effettuare?"));
    let result = game(tiri);
    console.log(result);