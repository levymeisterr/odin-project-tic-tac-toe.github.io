const Gameboard = (() =>{
    const gameboard = [
        ["","",""],
        ["","",""],
        ["","",""]
    ]

    const putMarker = (col,row,marker) => {
        if(gameboard[col][row]!==""){
            return null
        }else{
            gameboard[col][row] = marker
        }
    }

    const resetBoard = () => gameboard.fill("")

    const getBoard = () => gameboard

    return {putMarker,resetBoard,getBoard}
})

function createPlayer(name,sign){
    let active = false

    const getActive = () => active

    const toggleActive = () => active = !active

    return {name,sign,getActive,toggleActive}
}

const GameController = (() => {
    let player1
    let player2
    let currentPlayer

    const setPlayers = (name1,name2) => {
        player1 = new createPlayer(name1, "X")
        player2 = new createPlayer(name2, "O")
    }

    const setStartingPlayer = () => {
        let rnd = Math.random()
        console.log(rnd)
        if(rnd>0.5){
            player1.toggleActive()
            currentPlayer = player1
        }else{
            player2.toggleActive()
            currentPlayer = player2
        }
    }

    const changeCurrentPlayer = () => {
        if(player1.getActive()){
            player1.toggleActive()
            player2.toggleActive()
            currentPlayer = player2
        }else{
            player1.toggleActive()
            player2.toggleActive()
            currentPlayer = player1
        }
        console.log(currentPlayer)
    }

    setPlayers("A","B")
    setStartingPlayer()
    console.log(currentPlayer)
    return {setPlayers,setStartingPlayer, changeCurrentPlayer}
} )

const game = GameController()