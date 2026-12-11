# ApplyPilot AI — Chrome Extension

ApplyPilot is an AI-powered job application assistant in development. This repository starts with a privacy-conscious Manifest V3 Chrome extension that lets a job seeker review and autofill a small set of saved profile fields.

## Current scope

- Save first name, last name, email, phone, location, and LinkedIn URL in Chrome local extension storage.
- Scan the active page only after the user opens the extension and clicks **Scan this page**.
- Suggest matching fields, show the values, and let the user deselect any field before filling.
- Dispatch input and change events for common framework-controlled form elements.
- Leave application review and submission to the user.

The current starter does not connect to a backend, send data to an AI service, upload resumes, or submit applications. Greenhouse and Lever are initial target sites from the product plan; the first pass uses user-invoked generic form detection to avoid broad site access and can be extended with ATS-specific adapters.

## Load the extension in Chrome

1. Clone this repository.
2. Open `chrome://extensions`.
3. Turn on **Developer mode**.
4. Select **Load unpacked** and choose this repository directory (the one containing `manifest.json`).
5. Open the extension, choose **Edit saved profile**, and save your details.
6. Open a job application form, click the ApplyPilot icon, choose **Scan this page**, review suggestions, then select **Fill selected fields**.

## Project layout

```text
manifest.json
src/
  content/   Field detection, field mapping, and page filling
  options/   Local profile editor
  popup/     Scan, review, and fill interface
```

## Permissions

The extension requests `activeTab` and `scripting` to inspect and fill the page only after the user invokes it, plus `storage` for the saved profile. It does not request persistent access to every website. Profile data is stored with `chrome.storage.local` and is not sent to a server.

## Roadmap

1. Harden field matching and add tested Greenhouse and Lever adapters.
2. Add an opt-in, short-lived account connection to the ApplyPilot API.
3. Add job description analysis, resume matching, and application tracking.
4. Add AI-generated drafts with evidence links and a user review step.

## Contributing

This project is an early prototype. Issues and pull requests are welcome; please do not include real resumes, personal profile data, or credentials in examples.

## License

MIT. See [LICENSE](LICENSE).
