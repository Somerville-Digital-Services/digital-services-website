const toHttpsUrl = (input) => {
  if (/\s/.test(input)) return null;
  try {
    const url = new URL("https://" + input.replace(/^https?:\/\//i, ""));
    return url.hostname.includes(".") && !url.username && !url.password ? url.href : null;
  } catch {
    return null;
  }
};

window.addEventListener("load", () => {
  const _showStatus = (message) => {
    const statusDiv = document.getElementById("status");
    statusDiv.style.display = message ? "block" : "none";
    if (statusDiv) statusDiv.textContent = message;
  };

  document.getElementById("regularData").addEventListener("submit", (e) => {
    _showStatus(false);
    e.preventDefault();
    const input = document.getElementById("text-input");
    const url = toHttpsUrl(input.value.trim());
    if (!url) {
      App.onClearDisplay();
      _showStatus("Enter a valid URL, like somervillema.gov");
      return;
    }
    input.value = url;
    App.generate(url);
  });
});
