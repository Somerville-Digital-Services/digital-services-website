window.App = {
  generate: async (text) => {
    try {
      const dataUrl = await QRCode.toDataURL(text, {
        errorCorrectionLevel: "H",
        margin: 1,
        width: 1000
      });
      document.getElementById("qrcode").dataset.url = text;
      document.getElementById("qrText").textContent = text;
      _showResult(dataUrl);
    } catch (err) {
      _showError(err.message || "Failed to generate QR code");
    }
  },

  onClearDisplay: () => {
    document.getElementById("qrCodeDisplay").style.display = "none";
    document.getElementById("qrcode").src = "";
  },

  onDownloadImage: async () => {
    try {
      const src = document.getElementById("qrcode").src;
      const res = await fetch(src);
      if (!res.ok) throw new Error(`Fetch failed: ${res.status}`);
      const blob = await res.blob();
      const url = URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = url;
      const name = document.getElementById("qrcode").dataset.url
        .replace(/^https:\/\//, "")
        .replace(/[^a-z0-9]+/gi, "-")
        .slice(0, 100)
        .replace(/^-+|-+$/g, "");
      a.download = `qr-${name}.png`;
      document.body.appendChild(a);
      a.click();
      a.remove();
      URL.revokeObjectURL(url);
    } catch (err) {
      console.error(err);
      alert("Download failed: " + err.message);
    }
  }
};

function _showResult(dataUrl) {
  document.getElementById("qrCodeDisplay").style.display = "flex";
  document.getElementById("qrcode").src = dataUrl;
}

function _showError(msg) {
  const statusDiv = document.getElementById("status");
  statusDiv.style.display = "block";
  statusDiv.textContent = msg;
}
