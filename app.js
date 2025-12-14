// Reusable Slider Function
function createSlider({ wrapperId, prevBtnId, nextBtnId }) {
  const wrapper = document.getElementById(wrapperId);
  const prevBtn = document.getElementById(prevBtnId);
  const nextBtn = document.getElementById(nextBtnId);

  if (!wrapper) {
    console.error("Wrapper not found:", wrapperId);
    return;
  }

  let index = 0;
  const totalSlides = wrapper.children.length;

  // Smooth animation
  wrapper.style.transition = "transform 0.7s cubic-bezier(0.25, 0.1, 0.25, 1)";

  function updateSlide() {
    wrapper.style.transform = `translateX(-${index * 100}%)`;
  }

  function next() {
    index = (index + 1) % totalSlides;
    updateSlide();
  }

  function prev() {
    index = (index - 1 + totalSlides) % totalSlides;
    updateSlide();
  }

  if (nextBtn) nextBtn.addEventListener("click", next);
  if (prevBtn) prevBtn.addEventListener("click", prev);

  return { next, prev };
}

// Initialize Sliders
createSlider({
    wrapperId: "gallerySlider",
    prevBtnId: "prevBtnGallery",
    nextBtnId: "nextBtnGallery",
    });