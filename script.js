function checkPassword() {
  let input = document.getElementById("passwordInput").value;
  if (input === "open123") {
    alert("✅ Door Opened!");
    console.log("Door unlocked with correct password.");
  } else {
    alert("❌ Wrong password! Try again.");
  }
}

function mathPuzzle() {
  let answer = prompt("What's 3 × 7 + 1?");
  if (answer == 22) {
    alert("🎉 Correct! You solved the riddle!");
  } else {
    alert("❌ Incorrect! Try again.");
  }
}
