function injectPaleoDecor() {
  const crestHost = document.getElementById('paleoCrest');
  if (!crestHost) return;

  const crestPrompt = encodeURIComponent(
    "circular vintage museum paleontology medallion emblem, detailed realistic Spinosaurus skull fossil in center, brass compass rose, botanical prehistoric ferns, dark obsidian and deep teal background, gold filigree border, editorial natural history illustration"
  );
  const crestUrl = `https://pollinations.ai{crestPrompt}?width=260&height=260&nologo=true&seed=42`;

  crestHost.innerHTML = `
    <img src="${crestUrl}" alt="Spinosaurus Paleontology Crest"
      style="width:124px; height:124px; border-radius:50%; border:3px solid #84764f; object-fit:cover; box-shadow:0 6px 16px rgba(0,0,0,0.55); background:#1c1f1d;"
      onerror="this.style.display='none'" />
  `;
}
