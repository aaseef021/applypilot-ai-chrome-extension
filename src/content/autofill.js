(() => {
  function fillFields(fields) {
    let filled = 0;
    for (const field of fields) {
      const element = document.querySelector(`[data-applypilot-target="${CSS.escape(field.key)}"]`);
      if (!element || element.disabled || !field.value) continue;
      const prototype = element instanceof HTMLTextAreaElement
        ? HTMLTextAreaElement.prototype
        : element instanceof HTMLSelectElement
          ? HTMLSelectElement.prototype
          : HTMLInputElement.prototype;
      const setter = Object.getOwnPropertyDescriptor(prototype, "value")?.set;
      if (setter) setter.call(element, field.value);
      else element.value = field.value;
      element.dispatchEvent(new Event("input", { bubbles: true }));
      element.dispatchEvent(new Event("change", { bubbles: true }));
      element.dispatchEvent(new Event("blur", { bubbles: true }));
      filled += 1;
    }
    return filled;
  }

  window.ApplyPilot = window.ApplyPilot || {};
  window.ApplyPilot.fillFields = fillFields;
})();
