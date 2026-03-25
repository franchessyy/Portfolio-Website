document.addEventListener("DOMContentLoaded", () => {
  const toggleButton = document.getElementById("darkToggle");
  const canvas = document.getElementById("backgroundCanvas");
  const ctx = canvas ? canvas.getContext("2d") : null;
  const savedTheme = localStorage.getItem("theme");

  if (savedTheme === "dark") {
    document.body.classList.add("dark");
  } else if (savedTheme === "light") {
    document.body.classList.remove("dark");
  } else {
    document.body.classList.add("dark");
  }

  let width = 0;
  let height = 0;
  let circles = [];

  function bubbleColor() {
    const isDark = document.body.classList.contains("dark");
    if (isDark) {
      return `rgba(138, 180, 248, ${0.12 + Math.random() * 0.25})`;
    }
    return `rgba(233, 78, 119, ${0.1 + Math.random() * 0.3})`;
  }

  function initCanvas() {
    if (!canvas || !ctx) return;

    width = window.innerWidth;
    height = window.innerHeight;
    canvas.width = width;
    canvas.height = height;

    circles = [];
    const circleCount = 30;

    for (let i = 0; i < circleCount; i++) {
      circles.push({
        x: Math.random() * width,
        y: Math.random() * height,
        radius: 10 + Math.random() * 20,
        dx: (Math.random() - 0.5) * 0.8,
        dy: (Math.random() - 0.5) * 0.8,
        color: bubbleColor(),
      });
    }
  }

  function refreshBubbleColors() {
    circles.forEach((circle) => {
      circle.color = bubbleColor();
    });
  }

  function animateBubbles() {
    if (!canvas || !ctx) return;

    ctx.clearRect(0, 0, width, height);

    circles.forEach((circle) => {
      ctx.beginPath();
      ctx.arc(circle.x, circle.y, circle.radius, 0, Math.PI * 2);
      ctx.fillStyle = circle.color;
      ctx.fill();

      circle.x += circle.dx;
      circle.y += circle.dy;

      if (circle.x < circle.radius || circle.x > width - circle.radius) {
        circle.dx = -circle.dx;
      }
      if (circle.y < circle.radius || circle.y > height - circle.radius) {
        circle.dy = -circle.dy;
      }
    });

    requestAnimationFrame(animateBubbles);
  }

  if (toggleButton) {
    toggleButton.textContent = document.body.classList.contains("dark")
      ? "Light Mode"
      : "Dark Mode";

    toggleButton.addEventListener("click", () => {
      document.body.classList.toggle("dark");
      toggleButton.textContent = document.body.classList.contains("dark")
        ? "Light Mode"
        : "Dark Mode";
      localStorage.setItem(
        "theme",
        document.body.classList.contains("dark") ? "dark" : "light"
      );
      refreshBubbleColors();
    });
  }

  window.addEventListener("resize", initCanvas);

  initCanvas();
  animateBubbles();
});
