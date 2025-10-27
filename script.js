let quotes = [
  "The quick brown fox jumps over the lazy dog.",
  "Typing fast requires practice and patience.",
  "JavaScript makes web pages interactive and fun.",
  "Success comes to those who work consistently."
];

let quoteText = document.getElementById("quote");
let input = document.getElementById("input");
let startBtn = document.getElementById("start");
let resetBtn = document.getElementById("reset");
let result = document.getElementById("result");

let startTime, endTime;
let currentQuote = "";

startBtn.onclick = function() {
  currentQuote = quotes[Math.floor(Math.random() * quotes.length)];
  quoteText.textContent = currentQuote;
  input.value = "";
  input.disabled = false;
  input.focus();
  result.textContent = "";
  startTime = null;
};

input.addEventListener("input", function() {
  if (!startTime) startTime = new Date().getTime();
  if (input.value === currentQuote) {
    endTime = new Date().getTime();
    let totalTime = (endTime - startTime) / 1000;
    let words = currentQuote.split(" ").length;
    let wpm = Math.round((words / totalTime) * 60);
    result.textContent = `Time: ${totalTime.toFixed(2)}s | Speed: ${wpm} WPM`;
    input.disabled = true;
  }
});

resetBtn.onclick = function() {
  input.value = "";
  input.disabled = true;
  quoteText.textContent = "";
  result.textContent = "";
  startTime = null;
};
