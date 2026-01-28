// Get all zoomable images
const zoomableImages = document.querySelectorAll(".zoomable-image");
const zoomOverlay = document.getElementById("zoomOverlay");
const zoomedImage = document.getElementById("zoomedImage");

const tooltipTriggerList = document.querySelectorAll(
  '[data-bs-toggle="tooltip"]'
);
const tooltipList = [...tooltipTriggerList].map(
  (tooltipTriggerEl) => new bootstrap.Tooltip(tooltipTriggerEl)
);

let isZoomed = false;

zoomableImages.forEach((img) => {
  // Mouse events
  img.addEventListener("mousedown", (e) => {
    showZoom(img.src);
  });

  img.addEventListener("mouseup", () => {
    clearTimeout(pressTimer);
  });

  img.addEventListener("mouseleave", () => {
    clearTimeout(pressTimer);
  });
});

function showZoom(imageSrc) {
  zoomedImage.src = imageSrc;
  zoomOverlay.style.display = "flex";
}

// Close zoom on click/release
zoomOverlay.addEventListener("click", () => {
  zoomOverlay.style.display = "none";
});

zoomOverlay.addEventListener("touchstart", () => {
  zoomOverlay.style.display = "none";
});
