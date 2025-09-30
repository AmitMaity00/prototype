document.addEventListener("DOMContentLoaded", () => {
  const links = document.querySelectorAll(".sidebar a");
  const sections = document.querySelectorAll(".main .view");
  const pageTitle = document.getElementById("page-title");

  links.forEach(link => {
    link.addEventListener("click", e => {
      e.preventDefault();
      const targetId = link.getAttribute("data-view");
      const targetSection = document.getElementById(targetId);

      // Update active link
      links.forEach(l => l.classList.remove("active"));
      link.classList.add("active");

      // Fade out all sections
      sections.forEach(sec => {
        if (sec === targetSection) return;
        sec.style.opacity = 1;
        sec.style.transition = "opacity 0.3s";
        sec.style.opacity = 0;
        setTimeout(() => {
          sec.classList.add("hidden");
        }, 300);
      });

      // Fade in target section
      if (targetSection.classList.contains("hidden")) {
        targetSection.classList.remove("hidden");
        targetSection.style.opacity = 0;
        targetSection.style.transition = "opacity 0.3s";
        setTimeout(() => {
          targetSection.style.opacity = 1;
        }, 10); // slight delay to trigger transition
      }

      // Update page title
      pageTitle.textContent = link.textContent.trim();
    });
  });
});
