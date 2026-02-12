let secretNumber = Math.floor(Math.random() * 10) + 1;

function checknumber() {
  let userGuess = Number(document.getElementById("userNumber").value);

  if (userGuess === secretNumber) {
    document.getElementById("result").innerHTML = "🎉 Correct! You Win!";
  } else {
    document.getElementById("result").innerHTML = "❌ Wrong! Try Again";
  }
}
