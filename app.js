(function () {
  "use strict";

  const CIRCUITS = {
    questionA: "aa-series-resistors.txt",
    questionB: "aa-parallel-resistors.txt",
    questionC: "aa-mixed-resistors.txt",
    questionD: "aa-question-d-resistors.txt",
    blank: "aa-new-circuit.txt"
  };

  const simulator = document.querySelector("[data-simulator]");
  const simOnly = document.querySelector("[data-sim-only]");
  const buttons = [...document.querySelectorAll("[data-circuit]")];
  if (!simulator || !simOnly || !buttons.length) return;

  function simulatorUrl(circuit) {
    const url = new URL("sim/circuitjs.html", window.location.href);
    url.searchParams.set("startCircuit", CIRCUITS[circuit] || CIRCUITS.questionA);
    url.searchParams.set("whiteBackground", "true");
    url.searchParams.set("conventionalCurrent", "true");
    url.searchParams.set("usResistors", "true");
    return url;
  }

  function selectCircuit(circuit, updateHistory = true) {
    if (!CIRCUITS[circuit]) circuit = "questionA";
    const url = simulatorUrl(circuit);
    simulator.src = url.toString();
    simOnly.href = url.toString();
    buttons.forEach(button => {
      button.setAttribute("aria-pressed", String(button.dataset.circuit === circuit));
    });
    if (updateHistory) {
      const pageUrl = new URL(window.location.href);
      pageUrl.searchParams.set("lesson", circuit);
      window.history.replaceState(null, "", pageUrl);
    }
  }

  buttons.forEach(button => {
    button.addEventListener("click", () => selectCircuit(button.dataset.circuit));
  });

  const initial = new URLSearchParams(window.location.search).get("lesson") || "questionA";
  selectCircuit(initial, false);
})();
