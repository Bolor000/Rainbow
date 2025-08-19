const boxes = document.getElementsByClassName("box");
const body = document.getElementsByTagName("body");
console.log(body);
const newElement = document.createElement("div");
body[0].appendChild(newElement);
console.log(boxes);

boxes[0].innerHTML = "red-ulaan";
boxes[1].innerHTML = "orange-urlbarshar";
boxes[2].innerHTML = "yellow-shar";
boxes[3].innerHTML = "green-nogoon";
boxes[4].innerHTML = "blue-tsenher";
boxes[5].innerHTML = "pink-ygaan";
boxes[6].innerHTML = "purple-uzmenygaan";

boxes[0].style = "background-color: red; width:400px; height:30px; color: grey";
boxes[1].style =
  "background-color: orange; width:400px; height:30px; color: grey";
boxes[2].style =
  "background-color: yellow; width:400px; height:30px; color: grey";
boxes[3].style =
  "background-color: green; width:400px; height:30px; color: grey";
boxes[4].style =
  "background-color: blue; width:400px; height:30px; color: grey";
boxes[5].style =
  "background-color: pink; width:400px; height:30px; color: grey";
boxes[6].style =
  "background-color: purple; width:400px; height:30px; color: grey";
