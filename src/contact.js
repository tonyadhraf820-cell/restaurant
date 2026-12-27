export default function () {
  const content = document.getElementById("content");
  content.classList.add("contactContent");

  const divContainer = document.createElement("div");
  divContainer.style =
    "position:absolute; top:50%; left:50%; font-size: 30px; font-weight:bold";
  const email = document.createElement("div");
  email.textContent = "tonyashraf@gmail.com";
  const phone = document.createElement("div");
  phone.textContent = "123423457890";
  divContainer.append(email, phone);
  content.append(divContainer);
}
