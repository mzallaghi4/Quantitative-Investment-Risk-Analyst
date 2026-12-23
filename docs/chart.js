// Both charts ship with the page. No fetch, server or analytics required.
const controls = document.querySelector(".switch");
const buttons = controls.querySelectorAll("button");
buttons.forEach((button) => {
  button.addEventListener("click", () => {
    buttons.forEach((choice) => {
      const active = choice === button;
      choice.setAttribute("aria-pressed", String(active));
      document.getElementById(choice.getAttribute("aria-controls")).hidden = !active;
    });
  });
});
controls.hidden = false;

// URL fragments select one SVG group without sending data or fetching a separate series.
const legend = document.querySelectorAll(".legend li");
legend.forEach((item) => {
  const button = document.createElement("button");
  button.type = "button";
  button.title = "Highlight this strategy. Select it again to show all.";
  button.setAttribute("aria-pressed", "false");
  button.append(...item.childNodes);
  item.append(button);
  button.addEventListener("click", () => {
    const active = button.getAttribute("aria-pressed") !== "true";
    legend.forEach((entry) => {
      entry.querySelector("button").setAttribute("aria-pressed", String(entry === item && active));
    });
    document.querySelectorAll(".chart").forEach((chart) => {
      chart.src = chart.getAttribute("src").split("#")[0] + (active ? "#" + item.dataset.series : "");
    });
  });
});
