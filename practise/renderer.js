const board = document.getElementById('board');
let currentPlayer = 'X';
let cells = Array(9).fill(null);

function createBoard() {
  board.innerHTML = '';
  cells.forEach((cell, i) => {
    const div = document.createElement('div');
    div.classList.add('cell');
    div.addEventListener('click', () => makeMove(i));
    div.textContent = cell || '';
    board.appendChild(div);
  });
}

function makeMove(i) {
  if (!cells[i]) {
    cells[i] = currentPlayer;
    currentPlayer = currentPlayer === 'X' ? 'O' : 'X';
    createBoard();
    checkWinner();
  }
}

function checkWinner() {
  const lines = [
    [0,1,2],[3,4,5],[6,7,8], // rows
    [0,3,6],[1,4,7],[2,5,8], // cols
    [0,4,8],[2,4,6]          // diagonals
  ];
  for (let [a,b,c] of lines) {
    if (cells[a] && cells[a] === cells[b] && cells[a] === cells[c]) {
      alert(`${cells[a]} wins!`);
      cells = Array(9).fill(null);
      createBoard();
    }
  }
}

createBoard();
