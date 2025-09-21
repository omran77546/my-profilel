
function showToast() {
  let toast = document.getElementById("toastSignin");
  toast.classList.add("show");
  setTimeout(() => toast.classList.remove("show"), 3000);
}


function togglePassword() {
  let pass = document.getElementById("signinPassword");
  pass.type = (pass.type === "password") ? "text" : "password";
}

document.getElementById("signinForm").onsubmit = function(e) {
  e.preventDefault(); 
  let email = document.getElementById("signinEmail").value.trim();
  let password = document.getElementById("signinPassword").value.trim();

  if (email === "" || password === "") {
    alert(" يرجى ملء جميع الحقول!");
  } else {
    showToast();
  }
};