# Grade Report Generator

## Overview

In this assignment you will build a grade report generator using JavaScript. You will practice three core programming concepts:

- **Arrays** — reading from arrays and building new ones
- **Loops** — iterating through data with `for` loops
- **Functions** — writing reusable functions and calling them inside each other

The page is already wired up. Once you complete all four functions, clicking **Generate Report** will display the average score, letter grade, and any failing scores on the page.

---

## Getting Started

Open `index.html` in your browser and `scripts.js` in your editor. All of your work will be done inside `scripts.js`.

At the top of the file you will find two arrays that are already provided:

- `scores` — a list of test scores for the student
- `gradeScale` — a list of objects that map letter grades to their minimum score

Do not modify either of these arrays. Everything else is up to you.

---

## Your Tasks

Complete the four functions below **in order**. Each function is used by the next one, so getting them right one at a time is the best approach.

### TODO 1 — `calcAverage(scores)`

Calculate and return the average of all scores in the array.

1. Create a variable called `total` and set it to `0`
2. Use a `for` loop to go through each item in `scores` and add it to `total`
3. After the loop, return `total` divided by `scores.length`

### TODO 2 — `getLetterGrade(average)`

Look up and return the correct letter grade for a given average.

1. Use a `for` loop to go through each item in the `gradeScale` array
2. Inside the loop, check if `average` is greater than or equal to `gradeScale[i].minScore`
3. If it is, return `gradeScale[i].letter` right away

> `gradeScale` is sorted from highest to lowest, so the first match will always be the correct grade.

### TODO 3 — `getFailingScores(scores)`

Return a new array containing only the scores that are below 60.

1. Create an empty array (e.g. `var failing = []`)
2. Use a `for` loop to go through each item in `scores`
3. Inside the loop, if `scores[i]` is less than `60`, push it into your array
4. After the loop, return the array

### TODO 4 — `generateReport(scores)`

Call your three functions and return the results bundled together as an object.

1. Call `calcAverage(scores)` and store the result in a variable called `average`
2. Call `getLetterGrade(average)` using the result from step 1 and store it in `grade`
3. Call `getFailingScores(scores)` and store the result in `failingScores`
4. Return an object with all three as properties — for example:
   ```js
   { average: 78.6, grade: "C", failingScores: [55] }
   ```

---

## What You Should See

After completing all four functions, open `index.html` in your browser and click **Generate Report**. The page should show:

- Each score listed individually
- The calculated average
- The letter grade
- Any scores below 60 (or "None" if there are none)

---

## Testing Your Work

Try changing the `scores` array at the top of `scripts.js` to test different cases:

| Scores | Expected Average | Expected Grade | Failing |
|--------|-----------------|----------------|---------|
| `[95, 98, 92]` | 95.0 | A | None |
| `[88, 72, 95, 60, 78]` | 78.6 | C | None |
| `[50, 45, 70, 80]` | 61.3 | D | 50, 45 |
| `[40, 35, 55]` | 43.3 | F | 40, 35, 55 |
