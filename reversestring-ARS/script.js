function reverseString() {
  const input = document.getElementById("inputString");
  const resultBox = document.getElementById("resultBox");
  const resultText = document.getElementById("resultText");
  const resultLabel = document.getElementById("resultLabel");

  const value = input.value.trim();

  if (!value) {
    input.classList.add("error-input");
    resultBox.className = "result-box error";
    resultLabel.textContent = "Error";
    resultText.textContent = "Please enter a string to reverse";
    return;
  }

  const reversed = value.split("").reverse().join("");

  input.classList.remove("error-input");
  resultBox.className = "result-box success";
  resultLabel.textContent = "Reversed";
  resultText.textContent = reversed;

  input.value = "";
  input.focus();
}

// Allow pressing Enter to trigger the reverse
document.addEventListener("DOMContentLoaded", function () {
  document.getElementById("inputString").addEventListener("keydown", function (e) {
    if (e.key === "Enter") {
      reverseString();
    }
  });
});
