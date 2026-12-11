const fields = ["firstName", "lastName", "email", "phone", "location", "linkedin"];
const form = document.getElementById("profile-form");

async function loadProfile() {
  const { profile = {} } = await chrome.storage.local.get("profile");
  for (const key of fields) form.elements.namedItem(key).value = profile[key] || "";
}

form.addEventListener("submit", async (event) => {
  event.preventDefault();
  const profile = Object.fromEntries(fields.map((key) => [key, form.elements.namedItem(key).value.trim()]));
  await chrome.storage.local.set({ profile });
  document.getElementById("status").textContent = "Profile saved on this device.";
});

document.getElementById("clear").addEventListener("click", async () => {
  await chrome.storage.local.remove("profile");
  form.reset();
  document.getElementById("status").textContent = "Saved profile cleared.";
});

loadProfile();
