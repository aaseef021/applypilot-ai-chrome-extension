(() => {
  const rules = [
    ["email", /\be[- ]?mail\b/],
    ["phone", /\b(phone|mobile|telephone)\b/],
    ["firstName", /\b(first|given)\s*name\b|\bfname\b/],
    ["lastName", /\b(last|family|sur)\s*name\b|\blname\b/],
    ["location", /\b(city|location|address|country|postal|zip)\b/],
    ["linkedin", /\blinked\s*in\b/]
  ];

  function suggestKey(field, profile) {
    if (field.type === "email") return "email";
    if (field.type === "tel") return "phone";
    const text = field.label.toLowerCase();
    const matches = rules.filter(([, pattern]) => pattern.test(text)).map(([key]) => key);
    const key = matches[0];
    return key && profile[key] ? key : "";
  }

  window.ApplyPilot = window.ApplyPilot || {};
  window.ApplyPilot.suggestKey = suggestKey;
})();
