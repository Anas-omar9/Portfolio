var form = document.getElementById("quiz-form");
var result = document.getElementById("quiz-result");
var correctAnswers = [1, 2, 1, 0, 3, 1, 0, 2, 3, 2, 1, 3, 1];

form.addEventListener("submit", function (event) {
  event.preventDefault();
  var score = 0;

  for (var i = 0; i < correctAnswers.length; i++) {
    var checked = form.querySelector('input[name="q' + i + '"]:checked');

    if (checked && Number(checked.value) === correctAnswers[i]) {
      score++;
    }
  }

  result.textContent = "Ton score : " + score + " / " + correctAnswers.length;
  result.hidden = false;
  result.focus();
});

form.addEventListener("reset", function () {
  result.hidden = true;
  result.textContent = "";
});
