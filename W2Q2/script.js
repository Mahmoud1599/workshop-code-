function evaluateGrade() {
  var grade = parseFloat(document.getElementById("grade").value);
  var message = "";
  if (grade >= 90) {
    message = "Excellent! Keep up the great work!";
  } else if (grade >= 80) {
    message = "Very Good! You're doing really well!";
  } else if (grade >= 70) {
    message = "Good! Keep pushing forward!";
  } else if (grade >= 60) {
    message = "Pass. You can do even better!";
  } else {
    message = "Fail. Don't give up, keep trying!";
  }
  document.getElementById("message").innerText = message;
}
