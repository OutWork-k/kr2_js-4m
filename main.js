const extractNumbers = (str) => {
  return (str.match(/\d/g) || []).map(Number);
}
console.log(extractNumbers("a1fg5hj6")); 



const fibonachiNum = (a = 0, b = 1) => {
  if (a > 144) return; 

  console.log(a);

  setTimeout(() => {
    fibonachiNum(b, a + b); 
  }, 1000);
};
fibonachiNum();



const container = document.querySelector("#btns");

container.addEventListener("click", (event) => {
  if (event.target.tagName === "BUTTON") {
    const color = event.target.textContent;
    document.body.style.backgroundColor = color;
  }
});



const counterEl = document.querySelector("#counter");

let count = 0;

const interval = setInterval(() => {
  count++;
  counterEl.textContent = count;

  if (count >= 100) {
    clearInterval(interval);
  }
}, 1);




const btn = document.querySelector("#toggleBtn");
const box = document.querySelector("#box");

btn.addEventListener("click", () => {
  if (box.style.display === "none") {
    box.style.display = "block";
    btn.textContent = "Скрыть";
  } else {
    box.style.display = "none";
    btn.textContent = "Показать";
  }
});