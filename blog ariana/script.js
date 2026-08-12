const menu = document.getElementById("menu");
const links = document.getElementById("links");


// MENU MOBILE

menu.addEventListener("click", () => {

  links.classList.toggle("open");

});


// FECHAR MENU AO CLICAR EM UM LINK

document.querySelectorAll(".links a").forEach((link) => {

  link.addEventListener("click", () => {

    links.classList.remove("open");

  });

});


// SOMBRA NO HEADER AO ROLAR

window.addEventListener("scroll", () => {

  const header = document.querySelector("header");

  if (window.scrollY > 15) {

    header.style.boxShadow =
      "0 8px 30px rgba(44,32,41,.08)";

  } else {

    header.style.boxShadow = "none";

  }

});
