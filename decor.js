function injectPaleoDecor() {
  const crestHost = document.getElementById('paleoCrest');
  if (!crestHost) return;
  crestHost.innerHTML = `
    <img src="crest.png" alt="Paleontología Exploradores Crest"
      style="width:100%; max-width:440px; height:auto; border-radius:12px; border:2px solid #84764f; box-shadow:0 8px 22px rgba(0,0,0,0.65); margin-bottom:6px;" />
  `;
}
