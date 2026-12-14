// Read More / Read Less: each button controls only its own paragraph
function toggleInfo(button) {
  // aria-controls holds the id of the paragraph for this button
  var info = document.getElementById(button.getAttribute("aria-controls"));

  info.hidden = !info.hidden;
  button.textContent = info.hidden ? "Read More" : "Read Less";
  button.setAttribute("aria-expanded", !info.hidden);
}

// Attach the function to every Read More button
var buttons = document.querySelectorAll(".read-more");
buttons.forEach(function (button) {
  button.addEventListener("click", function () {
    toggleInfo(button);
  });
});

// Hide missing images so the placeholder label can be read
var images = document.querySelectorAll(".photo img");
images.forEach(function (image) {
  function hideImage() {
    image.style.visibility = "hidden";
  }
  image.addEventListener("error", hideImage);
  // The image may have failed before this script ran
  if (image.complete && image.naturalWidth === 0) {
    hideImage();
  }
});
