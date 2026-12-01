const quiz = document.querySelector("#bible-trivia");
const result = document.querySelector("#trivia-result");

quiz.addEventListener("submit", event => {
  event.preventDefault();
  const answers = new FormData(quiz);
  const correct = Number(answers.get("gospel") === "luke") + Number(answers.get("prophet") === "jonah");
  result.textContent = `${correct} of 2 correct. See Luke 15:11–32 and Jonah 1:17.`;
});
quiz.addEventListener("input", () => { result.textContent = ""; });
quiz.addEventListener("reset", () => { result.textContent = ""; });
