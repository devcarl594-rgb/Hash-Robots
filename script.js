const robotContainer = document.getElementById("robot-container");
particlesJS("particles-js", {
  particles: {
    number: { value: 50 },
    size: { value: 3 },
    color: { value: "#FFF" },
    line_linked: {
      enable: true,
      distance: 150,
      color: "#FFF",
      opacity: 0.4,
      width: 1,
    },
    move: { enable: true, speed: 2 },
  },
  interactivity: {
    events: {
      onhover: { enable: true, mode: "repulse" },
    },
  },
});

for (let i = 0; i < 100; i++) {
  const robot = document.createElement("img");
  robot.src = `https://robohash.org/${i}?size=150x150`;
  const robotLink = document.createElement("a");
  robotLink.href = robot.src;
  robotLink.append(robot);
  robotLink.addEventListener("click", (e) => {
    e.preventDefault();
    window.open(robotLink.href, "popup", "width=200, height=200, resizable=no");
  });
  robotContainer.append(robotLink);
}
