import "@fortawesome/fontawesome-free/css/all.min.css";
const btnel = document.getElementById("generate-btn");
const boxesel = document.querySelectorAll(".box");

const generateRandomColor = () => {
  const charcter = "0123456789ABCDEF";
  let color = "#";
  for (let i = 0; i < 6; i++) {
    color += charcter[Math.floor(Math.random() * 16)];
  }
  return color;
};
btnel.addEventListener("click", () => {
  boxesel.forEach((element) => {
    const colorEl = element.querySelector(".color");
    const hexEl = element.querySelector(".hex");

    colorEl.style.backgroundColor = generateRandomColor();
    const copy = (hexEl.querySelector("span").textContent =
      generateRandomColor());

    element.addEventListener("click", () => {
      navigator.clipboard.writeText(copy);
    });
  });
});
