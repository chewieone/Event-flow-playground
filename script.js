const clickBtn = document.querySelector(".clkMe");
const parentEle = document.querySelector(".parent");
const grandEle = document.querySelector(".Grandparent");
const logEle = document.querySelector(".logged");

function log(textt) {
  const li = document.createElement("li");
  li.textContent = textt;
  logEle.prepend(li);
  
}
//target
clickBtn.addEventListener( 
  "click",
  () => {
    console.log("btn clicked");
    log("button Target");
  },
  false,
);
//bubbling
parentEle.addEventListener(
  "click",
  () => {
    log("Parent Bubble");
  },
  false,
);
grandEle.addEventListener(
  "click",
  () => {
    log("Grandparent Bubble");
  },
  false,
);
//capturing
grandEle.addEventListener(
  "click",
  () => {
    log("Grandparent Capture");
  },
  true,
);

parentEle.addEventListener(
  "click",
  () => {
    log("Parent Capture");
  },
  true,
);

clearBtn = document.querySelector(".CBtn");
clearBtn.addEventListener("click", () => {
  logEle.innerHTML = "";
});
