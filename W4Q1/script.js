// is "f" inside ?  " dfkgjl".indexof("p") == -1
// email --> @  && .
// if email.indexof("@") === -1 && email.indexof(".") === -1
// alert ()
function validateForm() {
  var name = document.getElementById("name").value;
  var email = document.getElementById("email").value;
  var subject = document.getElementById("subject").value;
  var message = document.getElementById("message").value;

  if (name === "" || email === "" || subject === "" || message === "") {
    alert("All fields should be filled");
    return false;
  }

  if (email.indexOf("@") === -1 || email.indexOf(".") === -1) {
    alert("Enter valid email ");
  }
}
