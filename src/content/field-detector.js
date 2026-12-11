(() => {
  const ignoredTypes = new Set(["hidden", "password", "file", "submit", "button", "reset", "image"]);

  function labelFor(element) {
    const labels = element.labels ? [...element.labels].map((label) => label.innerText) : [];
    const wrappingLabel = element.closest("label")?.innerText;
    const describedBy = element.getAttribute("aria-describedby");
    const description = describedBy
      ? describedBy.split(/\s+/).map((id) => document.getElementById(id)?.innerText || "").join(" ")
      : "";
    return [
      ...labels,
      wrappingLabel,
      element.getAttribute("aria-label"),
      element.getAttribute("placeholder"),
      element.getAttribute("name"),
      element.id,
      description
    ].filter(Boolean).join(" ").replace(/\s+/g, " ").trim();
  }

  function detectFields() {
    const elements = [...document.querySelectorAll("input, textarea, select")];
    return elements
      .filter((element) => {
        const type = (element.type || "text").toLowerCase();
        const style = getComputedStyle(element);
        return !ignoredTypes.has(type) && !element.disabled && style.display !== "none" && style.visibility !== "hidden";
      })
      .map((element, index) => {
        const key = `applypilot-${index}`;
        element.dataset.applypilotTarget = key;
        return {
          key,
          label: labelFor(element) || `Form field ${index + 1}`,
          type: element.type || element.tagName.toLowerCase(),
          value: element.value || "",
          required: element.required || element.getAttribute("aria-required") === "true"
        };
      });
  }

  window.ApplyPilot = window.ApplyPilot || {};
  window.ApplyPilot.detectFields = detectFields;
})();
