const SCRIPT_URL =
"https://script.google.com/macros/s/AKfycbyhZmS6ffMwguHmguKlh1CGgvMqmr8jSaAHrbN_yI7INtj5rOSmkk_YbT2MN6oAHq4r/exec";

document
.getElementById("wishForm")
.addEventListener("submit", async (e) => {

  e.preventDefault();

  const data = {
    name: document.getElementById("name").value,
    message: document.getElementById("message").value
  };

  await fetch(SCRIPT_URL, {
    method: "POST",
    body: JSON.stringify(data)
  });

  alert("Wish Submitted ❤️");

  e.target.reset();
});