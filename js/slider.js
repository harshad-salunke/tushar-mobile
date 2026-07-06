// Small dependency-free slider for testimonials.
document.querySelectorAll("[data-slider]").forEach((slider) => {
  const track = slider.querySelector(".slider-track");
  const slides = [...slider.querySelectorAll(".slide")];
  if (!track || slides.length < 2) return;

  let index = 0;
  const move = () => {
    index = (index + 1) % slides.length;
    track.style.transform = `translateX(-${index * 100}%)`;
  };

  setInterval(move, Number(slider.dataset.interval || 4200));
});
