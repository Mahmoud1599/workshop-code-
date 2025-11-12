function addNumbers() {
  var num1 = document.getElementById("num1").value;
  var num2 = document.getElementById("num2").value;
  var result = document.getElementById("result");
  let x = parseFloat(num1) + parseFloat(num2);

  result.innerText = `Result: ${x}`;
}
