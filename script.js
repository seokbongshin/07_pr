document.addEventListener("DOMContentLoaded", () => {
  const coffeeButtons = [
    document.getElementById("coffeechat-btn"),
    document.getElementById("coffeechat-btn-bottom"),
  ].filter(Boolean);

  const googleFormUrl = "https://forms.gle/6dc3dLPFnDyer5eb8";

  coffeeButtons.forEach((btn) => {
    btn.addEventListener("click", () => {
      window.open(googleFormUrl, "_blank", "noopener,noreferrer");
    });
  });

  // 섹션 스크롤 애니메이션 (Intersection Observer)
  const observed = document.querySelectorAll(".observe");

  if ("IntersectionObserver" in window) {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("visible");
            observer.unobserve(entry.target);
          }
        });
      },
      {
        threshold: 0.2,
      }
    );

    observed.forEach((el) => observer.observe(el));
  } else {
    // Fallback: 애니메이션 없이 바로 표시
    observed.forEach((el) => el.classList.add("visible"));
  }
});

