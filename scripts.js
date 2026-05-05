const scores = [88, 72, 95, 60, 78];

const gradeScale = [
  { letter: "A", minScore: 90 },
  { letter: "B", minScore: 80 },
  { letter: "C", minScore: 70 },
  { letter: "D", minScore: 60 },
  { letter: "F", minScore: 0 }
];


// TODO 1: Calculate and return the average of all scores.
// Step 1: Create a variable called "total" and set it to 0.
// Step 2: Use a for loop to go through each item in the scores array.
//         Inside the loop, add scores[i] to total.
// Step 3: After the loop, return total divided by scores.length.
function calcAverage(scores) {

}


// TODO 2: Return the letter grade that matches the given average.
// The gradeScale array at the top of this file holds each grade and its minimum score.
// Step 1: Use a for loop to go through each item in the gradeScale array.
// Step 2: Inside the loop, check if average is greater than or equal to gradeScale[i].minScore.
// Step 3: If it is, return gradeScale[i].letter right away.
//         (gradeScale is sorted from highest to lowest, so the first match is always correct.)
function getLetterGrade(average) {

}


// TODO 3: Return an array containing only the scores that are below 60.
// Step 1: Create an empty array (e.g. var failing = []).
// Step 2: Use a for loop to go through each item in the scores array.
// Step 3: Inside the loop, if scores[i] is less than 60, push it into your array.
// Step 4: After the loop, return the array.
function getFailingScores(scores) {

}


// TODO 4: Build and return a report object by calling your three functions above.
// Step 1: Call calcAverage(scores) and store the result in a variable called "average".
// Step 2: Call getLetterGrade(average) using the result from Step 1. Store it in "grade".
// Step 3: Call getFailingScores(scores) and store the result in "failingScores".
// Step 4: Return an object with all three variables as properties.
//         Example: { average: 78.6, grade: "C", failingScores: [55] }
function generateReport(scores) {

}


function displayReport(scores) {
  var report = generateReport(scores);

  for (var i = 0; i < scores.length; i++) {
    var li = document.createElement("li");
    li.textContent = scores[i];
    document.getElementById("scores-list").appendChild(li);
  }

  document.getElementById("average-display").textContent = "Average: " + report.average.toFixed(1);
  document.getElementById("grade-display").textContent = "Grade: " + report.grade;

  var failing = report.failingScores;
  document.getElementById("failing-display").textContent = failing.length > 0
    ? "Failing Scores: " + failing.join(", ")
    : "Failing Scores: None";
}


document.getElementById("generate-btn").addEventListener("click", function () {
  document.getElementById("scores-list").innerHTML = "";
  displayReport(scores);
});
