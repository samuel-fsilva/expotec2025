let pagesMenu = document.getElementById("pages-options");
let menu;
let header = document.getElementById("header");

let linksSRC = [
  "pages/basquete.html",
  "pages/volei.html",
  "pages/corinthians.html",
];

let linksNames = ["Basquete", "Volêi", "Corinthians"];
let clicks = 1;

pagesMenu.addEventListener("click", () => {
  clicks++;

  if (clicks % 2 == 0) {
    menu = document.createElement("div");
    let links = [
      document.createElement("a"),
      document.createElement("a"),
      document.createElement("a"),
    ];

    for (let i = 0; i < linksSRC.length; i++) {
      links[i].setAttribute("href", linksSRC[i]);
      links[i].innerHTML = linksNames[i];
      links[i].setAttribute("class", "pages-links")
      menu.appendChild(links[i]);
      menu.setAttribute("id", "pages-menu");
    }
    header.appendChild(menu);

    console.log(menu);
  } else {
    menu = null;
    let m = document.getElementById("pages-menu");
    header.removeChild(m);
  }
});
