function getAverage(scores) {
  let sum = 0;
  for (const score of scores) {
    sum += score;
  }
  return sum / scores.length;
}

function getGrade(score) {
switch(true) {
  case (score === 100): 
    score = "A+";
    break;
  case (score >= 90): 
    return "A";
    break;
  case (score >= 80):
    return "B";
    break;
  case (score >= 70):
    return "C";
    break;
  case (score >= 60):
    return "D";
    break;
  default:
    return "F";
    
  }
}

function hasPassingGrade(score) {
  return getGrade(score) !== "F";
}

function studentMsg(totalScores, studentScore) {
  const average = getAverage(totalScores);
  const grade = getGrade(studentScore);
  const passed = hasPassingGrade(studentScore);

  if (passed) {
    return ("Class average: " + average + ". Your grade: " + grade + ". You passed the course.");
  } else {
    return("Class average: " + average + ". Your grade: " + grade + ". You failed the course.");
  }
}
console.log(studentMsg([92, 88, 12, 77, 57, 100, 67, 38, 97, 89], 80));