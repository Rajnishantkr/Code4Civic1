document.getElementById("loginForm").addEventListener("submit", function (e) {
  e.preventDefault();

  const email = document.getElementById("email").value.trim();
  const password = document.getElementById("password").value.trim();

  
  if (email === "rajnishant@gmail.com" && password === "raj") {
    alert("✅ Login Successful! Redirecting...");
    window.location.href = "report.html"; 
  } else {
    alert("❌ Invalid email or password!");
  }
});