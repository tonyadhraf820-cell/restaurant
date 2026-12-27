import "./main.css";
import loadHome from "./home.js";
import loadMenu from "./menu.js";
import loadContact from "./contact.js";

loadHome();

const content = document.querySelector("#content");
const nav = document.querySelector("nav");
const home = document.querySelector(".home");
const menu = document.querySelector(".menu");
const contact = document.querySelector(".contact");

nav.addEventListener("click", function (event) {
  const btn = event.target.closest("button");
  if (!btn) return;
  content.replaceChildren();

  if (btn === home) loadHome();
  else if (btn === menu) loadMenu();
  else if (btn === contact) loadContact();
});
