// submit.js
document.querySelector(".report-form").addEventListener("submit", function () {
  const type = document.getElementById("issueType").value;
  const desc = document.getElementById("description").value;
  const loc = document.getElementById("location").value;

  if (!type || !desc || !loc) {
    alert("Please fill in all required fields!");
    return;
  }

  // Get existing issues (if any)
  const issues = JSON.parse(localStorage.getItem("issues")) || [];

  // Create new issue
  const newIssue = {
    id: Date.now(), // unique ID
    type: type.charAt(0).toUpperCase() + type.slice(1),
    desc,
    loc,
    status: "Pending",
    user: "Anonymous Citizen",
    lat: 22.57, // optional demo coords
    lng: 88.36
  };

  // Add to list and save
  issues.push(newIssue);
  localStorage.setItem("issues", JSON.stringify(issues));

  alert("✅ Issue submitted successfully!");
  document.querySelector(".report-form").reset();
});
