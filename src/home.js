import "./home.css";
import heroImage from "./images/ebcbc6aaa9deca9d6efc1efc93b66945.jpg";

export default function () {
  const content = document.getElementById("content");
  content.classList.add("homeContent");

  const mainText = document.createElement("div");
  mainText.classList.add("mainText");
  const title = document.createElement("h1");
  title.textContent = "Rocky Burger";

  const restaurantInfo = document.createElement("p");
  restaurantInfo.textContent =
    "We smash 100% fresh, locally sourced beef onto a ripping-hot grill every time you order. Topped with house-made sauce and tucked into a toasted brioche bun, it’s the burger you’ve been craving all week.";

  mainText.append(title, restaurantInfo);

  const image = document.createElement("img");
  image.src = heroImage;

  content.append(mainText, image);
}
