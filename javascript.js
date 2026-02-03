document.getElementById("akanForm").addEventListener("submit", function (e) {
  e.preventDefault();

  const day = parseInt(document.getElementById("day").value);
  const month = parseInt(document.getElementById("month").value);
  const year = parseInt(document.getElementById("year").value);
  const gender = document.querySelector('input[name="gender"]:checked');

  // Validation
  if (!day || !month || !year || !gender) {
    alert("Please fill in all fields.");
    return;
  
  }

  if (day < 1 || day > 31 || month < 1 || month > 12) {
    alert("Please enter a valid date.");
    return;
  }

  const CC = Math.floor(year / 100);
  const YY = year % 100;

  // Formula
  const dayOfWeek =
    Math.floor(
      ( (4 * CC - 2 * CC - 1) +
        (5 * YY / 4) +
        (26 * (month + 1) / 10) +
        day
      ) % 7
    );

  const days = [
    "Sunday",
    "Monday",
    "Tuesday",
    "Wednesday",
    "Thursday",
    "Friday",
    "Saturday"
  ];

  const maleNames = [
    "Kwasi",
    "Kwadwo",
    "Kwabena",
    "Kwaku",
    "Yaw",
    "Kofi",
    "Kwame"
  ];

  const femaleNames = [
    "Akosua",
    "Adwoa",
    "Abenaa",
    "Akua",
    "Yaa",
    "Afua",
    "Ama"
  ];

  let akanName = "";

  if (gender.value === "male") {
    akanName = maleNames[dayOfWeek];
  } else {
    akanName = femaleNames[dayOfWeek];
  }

  document.getElementById("result").textContent =
    "You were born on a " + days[dayOfWeek] +
    ". Your Akan name is " + akanName + ".";
});
