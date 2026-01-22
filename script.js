const neurons = document.querySelectorAll(".neuron");
const popup = document.getElementById("popup");
const popupImage = document.getElementById("popup-image");
const popupTitle = document.getElementById("popup-title");
const popupText = document.getElementById("popup-text");
const closeBtn = document.querySelector(".close");

neurons.forEach(neuron => {
  neuron.addEventListener("click", () => {
    popupImage.src = neuron.dataset.image;
    popupTitle.textContent = neuron.dataset.title;
    popupText.textContent = neuron.dataset.text;
    popup.style.display = "flex";
  });
});

closeBtn.addEventListener("click", () => {
  popup.style.display = "none";
});

popup.addEventListener("click", (e) => {
  if (e.target === popup) {
    popup.style.display = "none";
  }
});