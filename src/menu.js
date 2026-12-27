import "./menu.css";
import cheeseBurger from "./images/cheeseBurger.jpeg";
import fries from "./images/fries.jpeg";
import chickenWings from "./images/chickenWings.jpeg";
export default function () {
  const content = document.getElementById("content");
  content.classList.add("menuContent");
  const cardOne = document.createElement("div");

  const cardOneText = document.createElement("h3");
  cardOneText.textContent = "Chesse Burger";

  const imageOne = document.createElement("img");
  imageOne.src = cheeseBurger;

  cardOne.append(cardOneText, imageOne);

  const cardTwo = document.createElement("div");

  const cardTwoText = document.createElement("h3");
  cardTwoText.textContent = "Loaded Fries";

  const imageTwo = document.createElement("img");
  imageTwo.src = fries;

  cardTwo.append(cardTwoText, imageTwo);

  const cardThree = document.createElement("div");

  const cardThreeText = document.createElement("h3");
  cardThreeText.textContent = "Chicken Wings";

  const imageThree = document.createElement("img");
  imageThree.src = chickenWings;

  cardThree.append(cardThreeText, imageThree);

  content.append(cardOne, cardTwo, cardThree);
}
