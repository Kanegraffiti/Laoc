const quiz = document.querySelector("#study-quiz");
const result = document.querySelector("#quiz-result");
const answers = [
  { field: "vine", value: "jesus", reference: "Jesus calls himself the true vine in verse 1." },
  { field: "fruit", value: "abide", reference: "Jesus says the branch must remain in the vine in verse 4." },
];

quiz.addEventListener("submit", event => {
  event.preventDefault();
  const responses = new FormData(quiz);
  const missed = answers.filter(answer => responses.get(answer.field) !== answer.value);
  const score = answers.length - missed.length;
  const feedback = missed.map(answer => answer.reference).join(" ");
  result.textContent = [`${score} of ${answers.length} correct.`, feedback || "You remembered both parts of the passage."].join(" ");
});
quiz.addEventListener("input", () => { result.textContent = ""; });
quiz.addEventListener("reset", () => { result.textContent = ""; });
