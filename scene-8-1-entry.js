const scene = document.querySelector(".scene-8-1");

if (scene && "IntersectionObserver" in window) {
  scene.classList.add("is-fade-ready");

  const observer = new IntersectionObserver((entries) => {
    if (entries.some((entry) => entry.isIntersecting)) {
      scene.classList.add("is-fade-visible");
      observer.unobserve(scene);
    }
  }, { threshold: 0.1 });

  observer.observe(scene);
}
