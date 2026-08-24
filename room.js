let lmtPlayers = 2;
let playerId;

function matchmaking(username){
    database.ref("matchmakeroom/players").once("value",function(data){
        let players = data.val()
        let qtd = 0;
        if (players !== null){
            qtd = Object.keys(players).length;
        }
        if (qtd >= lmtPlayers){
            alert("packed room");
            return
        }
        playerId = database.ref("matchmakeroom/players").push().key;
        database.ref("matchmakeroom/players/"+playerId).set({
            name:username 
        })
        if(qtd+1<lmtPlayers){
            stateGame = "waiting"
        }
    })
} 