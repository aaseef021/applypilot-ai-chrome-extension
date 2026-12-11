const profileFields = ["firstName", "lastName", "email", "phone", "location", "linkedin"];
let suggestions = [];

async function readProfile() {
  const { profile = {} } = await chrome.storage.local.get("profile");
  return profile;
}

function showStatus(profile) {
  const saved = profileFields.filter((key) => profile[key]?.trim()).length;
  const status = document.getElementById("profile-status");
  status.innerHTML = saved
    ? `<strong>${saved} profile fields saved.</strong> Suggestions stay on this device.`
    : `Add your details to get started. <a href="#" id="setup-link">Set up your profile</a>`;
  document.getElementById("setup-link")?.addEventListener("click", (event) => {
    event.preventDefault();
    chrome.runtime.openOptionsPage();
  });
}

async function scanPage() {
  const message = document.getElementById("message");
  message.textContent = "";
  const [tab] = await chrome.tabs.query({ active: true, currentWindow: true });
  if (!tab?.id || !/^https?:/.test(tab.url || "")) {
    message.textContent = "Open a job application page, then scan again.";
    return;
  }

  try {
    await chrome.scripting.executeScript({
      target: { tabId: tab.id },
      files: ["src/content/field-detector.js", "src/content/field-mapper.js", "src/content/autofill.js"]
    });
    const profile = await readProfile();
    const result = await chrome.scripting.executeScript({
      target: { tabId: tab.id },
      func: (savedProfile) => window.ApplyPilot.detectFields().map((field) => ({
        ...field,
        profileKey: window.ApplyPilot.suggestKey(field, savedProfile)
      })),
      args: [profile]
    });
    suggestions = (result[0]?.result || [])
      .filter((field) => field.profileKey && profile[field.profileKey]?.trim())
      .map((field) => ({ ...field, value: profile[field.profileKey] }));
    renderSuggestions();
    if (!suggestions.length) message.textContent = "No fields matched your saved profile. You can review your profile or try another page.";
  } catch {
    message.textContent = "This page does not allow form scanning. Try a regular job application page.";
  }
}

function renderSuggestions() {
  const review = document.getElementById("review");
  const container = document.getElementById("fields");
  review.hidden = false;
  container.replaceChildren();
  document.getElementById("count").textContent = `${suggestions.length} match${suggestions.length === 1 ? "" : "es"}`;
  for (const field of suggestions) {
    const item = document.createElement("div");
    item.className = "field";
    const checkbox = document.createElement("input");
    checkbox.type = "checkbox";
    checkbox.checked = true;
    checkbox.dataset.key = field.key;
    checkbox.id = `check-${field.key}`;
    const label = document.createElement("label");
    label.htmlFor = checkbox.id;
    const title = document.createElement("strong");
    title.textContent = field.label;
    const value = document.createElement("span");
    value.textContent = `${field.profileKey}: ${field.value}`;
    label.append(title, value);
    item.append(checkbox, label);
    container.append(item);
  }
  document.getElementById("fill").disabled = !suggestions.length;
}

async function fillSelected() {
  const selectedKeys = new Set([...document.querySelectorAll(".field input:checked")].map((input) => input.dataset.key));
  const fields = suggestions.filter((field) => selectedKeys.has(field.key)).map(({ key, value }) => ({ key, value }));
  const [tab] = await chrome.tabs.query({ active: true, currentWindow: true });
  try {
    const result = await chrome.scripting.executeScript({
      target: { tabId: tab.id },
      func: (items) => window.ApplyPilot.fillFields(items),
      args: [fields]
    });
    document.getElementById("message").textContent = `${result[0]?.result || 0} field(s) filled. Review the application before submitting.`;
  } catch {
    document.getElementById("message").textContent = "The page changed. Scan it again before filling.";
  }
}

document.getElementById("scan").addEventListener("click", scanPage);
document.getElementById("fill").addEventListener("click", fillSelected);
document.getElementById("edit-profile").addEventListener("click", () => chrome.runtime.openOptionsPage());
readProfile().then(showStatus);
