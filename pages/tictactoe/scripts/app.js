let vezDe = 0;
let vezJogadas = 0;

let occupiedCells = {
  player: [],
  ia: [],
};

let winPattern = [
  ["bt01", "bt02", "bt03"],
  ["bt04", "bt05", "bt06"],
  ["bt07", "bt08", "bt09"],
  ["bt01", "bt04", "bt07"],
  ["bt02", "bt05", "bt08"],
  ["bt03", "bt06", "bt09"],
  ["bt01", "bt05", "bt09"],
  ["bt03", "bt05", "bt07"],
];

let gameCell = document.querySelectorAll(".padrao");

gameCell.forEach((cell) => {
  cell.addEventListener("click", () => {
    vezDe++;
    vezJogadas++;
    if (vezDe == 1) {
      turno.jogador(cell);
    }
  });
});

let turno = {
  jogador: function (x) {
    console.log(x.id);

    x.disabled = true;
    occupiedCells.player.push(x.id);
    let image = document.createElement("img");
    image.src = "img/Circle.svg";
    image.style.cssText = "width: 100%;";
    x.appendChild(image);

    if (!(vezJogadas > 4)) {
      setTimeout(function () {
        turno.ia(x);
      }, 1000);
    } else {
      console.log(occupiedCells);
    }

    ganharVerif(0);
  },
  ia: function (x) {
    let cellId = "bt0" + (parseInt(Math.random() * 9) + 1).toString();

    while (cellId == x.id) {
      cellId = "bt0" + (parseInt(Math.random() * 9) + 1).toString();
    }

    let selectedCell = document.getElementById(cellId);

    while (selectedCell.hasChildNodes()) {
      cellId = "bt0" + (parseInt(Math.random() * 9) + 1).toString();
      selectedCell = document.getElementById(cellId);
    }

    let image = document.createElement("img");
    image.src = "img/X.svg";
    image.style.cssText = "width: 100%;";
    selectedCell.appendChild(image);
    selectedCell.disabled = 1;

    occupiedCells.ia.push(selectedCell.id);
    vezDe = 0;

    ganharVerif(1);
  },
};

function ganharVerif(x) {
  let arr1 = Object.values(occupiedCells)[x];
  console.log(arr1);
  for (let i = 0; i < winPattern.length; i++) {
    if (mesmosElementos(arr1, winPattern[i])) {
      setTimeout(() => {
        gameCell.forEach((cell) => {
          cell.parentElement.remove();
        });

        // create winner window
        let winnerWindow = document.createElement("div");
        winnerWindow.setAttribute("id", "winner-window");
        document.getElementById("content").appendChild(winnerWindow);
        winnerWindow.style.cssText =
          " margin-left: auto; margin-right: auto; margin-top: 15vh";

        let windowElements = {
          title: document.createElement("h3"),
          text: document.createElement("p"),
          button: document.createElement("button"),
        };
        if (x == 0) {
          windowElements.title.innerHTML = "🏆 Congratulations! 🏆";
        } else if (x == 1) {
          windowElements.title.innerHTML = "😭 What a Pity! 😭";
        }

        windowElements.text.innerHTML = `${
          Object.keys(occupiedCells)[x]
        } wins!`;
        windowElements.button.innerHTML = "Play Again?";

        windowElements.button.addEventListener("click", () => {
          window.location.reload();
        });

        for (let i = 0; i < Object.keys(windowElements).length; i++) {
          Object.values(windowElements)[i].setAttribute(
            "id",
            `winner-window-${Object.keys(windowElements)[i].toString()}`
          );
          winnerWindow.appendChild(Object.values(windowElements)[i]);
          console.log(i);
        }
      }, 500);

      break;
    }
  }
}

function mesmosElementos(a, b) {
  return b.every((item) => a.includes(item));
}
