export default function Winning(gameBoard) {
  let winner = null;
  if (
    gameBoard[0][0] && gameBoard[0][0] === gameBoard[0][1] &&gameBoard[0][1] === gameBoard[0][2]
  ) {
    winner = gameBoard[0][0];
  }
else if (
    gameBoard[1][0] && gameBoard[1][0] === gameBoard[1][1] &&gameBoard[1][1] === gameBoard[1][2]
  ) 
  {
    winner = gameBoard[1][1];
  }
  else if (
    gameBoard[2][0] && gameBoard[2][0] === gameBoard[2][1] &&gameBoard[2][1] === gameBoard[2][2]
  ) 
  {
    winner = gameBoard[2][2];
  }
 if (
  gameBoard[0][0] && gameBoard[0][0] === gameBoard[1][1] &&gameBoard[1][1] === gameBoard[2][2]
) {
  winner = gameBoard[0][0];
}
if (
  gameBoard[0][2] &&gameBoard[0][2] === gameBoard[1][1] &&gameBoard[1][1] === gameBoard[2][0]
) {
  winner = gameBoard[0][2];
}
if (
  gameBoard[0][2] &&
  gameBoard[0][2] === gameBoard[1][2] &&
  gameBoard[1][2] === gameBoard[2][2]
) {
  winner = gameBoard[0][2];
}
if (
  gameBoard[0][1] &&
  gameBoard[0][1] === gameBoard[1][1] &&
  gameBoard[1][1] === gameBoard[2][1]
) {
  winner = gameBoard[0][1];
}if (
  gameBoard[0][0] &&
  gameBoard[0][0] === gameBoard[1][0] &&
  gameBoard[1][0] === gameBoard[2][0]
) {
  winner = gameBoard[0][0];
}

  return winner;
}
  

  
