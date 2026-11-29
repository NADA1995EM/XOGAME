import { useState } from "react";
import Player from "./components/Player.js";
import GameBoard from "./components/GameBoard.js";
import Log from "./components/Log.js";
import Winning from "./components/Winning.js"
import GameOver  from "./components/GameOver.js";
function App() {
  const [activePlayer, setActivePlayer] = useState("X");
  const [gameTurns, setGameTurns] = useState([]);
  const gameBoard = [
  [null, null, null],
  [null, null, null],
  [null, null, null],
];

for (const turn of gameTurns) {
  const { square, player } = turn;

  gameBoard[square.row][square.col] = player;
}
const winner = Winning(gameBoard);
const hasDraw = gameTurns.length === 9 && !winner;
console.log("Winner:", winner);

  function handleSelectSquare(rowIndex, colIndex) {
    setActivePlayer((prevActivePlayer) =>
      prevActivePlayer === "X" ? "O" : "X"
    );

    setGameTurns((prevTurns) => {
      let currentPlayer = "X";
      if (prevTurns.length > 0 && prevTurns[0].player === "X") {
        currentPlayer = "O";
      }
      const updatedTurns = [
        {
          square: {
            row: rowIndex,
            col: colIndex,
          },
          player: currentPlayer,
        },
        ...prevTurns,
      ];
      console.log(updatedTurns);
      return updatedTurns;
    });
  }
  return (
    <main>
      <div id="game-container">

      {gameTurns.length === 9 && (
  <GameOver winner={winner} />
)}


        <ol id="players" className="highlight-player">
          <Player
            initialName="Player 1"
            symbol="X"
            isActive={activePlayer === "X"} 
          />
          <Player
            initialName="Player 2"
            symbol="O"
            isActive={activePlayer === "O"}
          />
        </ol>
        <GameBoard onSelectSquare={handleSelectSquare} turns={gameTurns} />
      </div>
      
      <Log turns={gameTurns} />
    </main>
  );
}

export default App;
