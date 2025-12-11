document.addEventListener("DOMContentLoaded", function () {
  // Puzzle 1
  const unlockBtn = document.getElementById("unlockBtn");
  if (unlockBtn) {
    unlockBtn.addEventListener("click", () => {
      const val = document.getElementById("password").value;
      if (val === "open123") {
        window.location.href = "puzzle2.html";
      } else {
        alert("❌ Wrong password. Try again!");
      }
    });
  }

  // Puzzle 2
  const mathBtn = document.getElementById("mathBtn");
  if (mathBtn) {
    mathBtn.addEventListener("click", () => {
      const answer = parseInt(document.getElementById("mathInput").value);
      if (answer === 22) { // 3 × 7 + 1
        window.location.href = "puzzle3.html";
      } else {
        alert("❌ Wrong answer. Try again!");
      }
    });
  }

  // Puzzle 3
  const mathBtn2 = document.getElementById("mathBtn2");
  if (mathBtn2) {
    mathBtn2.addEventListener("click", () => {
      const answer2 = parseInt(document.getElementById("mathInput2").value);
      if (answer2 === 30) { // 8 × 5 - 10
        window.location.href = "puzzle4.html";
      } else {
        alert("❌ Incorrect! Try again.");
      }
    });
  }

  // Puzzle 4
  const mathBtn3 = document.getElementById("mathBtn3");
  if (mathBtn3) {
    mathBtn3.addEventListener("click", () => {
      const answer3 = parseInt(document.getElementById("mathInput3").value);
      if (answer3 === 14) { 
        window.location.href = "puzzle5.html";
      } else {
        alert("❌ Incorrect! Try again.");
      }
    });
  }

  // Puzzle 5
  const mathBtn4 = document.getElementById("mathBtn4");
  if (mathBtn4) {
    mathBtn4.addEventListener("click", () => {
      const answer4 = parseInt(document.getElementById("mathInput4").value);
      if (answer4 === 16) { // 4 × 4
        window.location.href = "congrats.html";
      } else {
        alert("❌ Try again, wrong answer!");
      }
    });
  }
});
