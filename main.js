    const badgeText = document.getElementById('badgeText');
    const badgeTitle = document.getElementById('badgeTitle');

    const colorPicker = document.getElementById('colorPicker');
    const iconBox = document.getElementById('iconBox');

    const iconSelect = document.getElementById('iconSelect');

    const radiusRange = document.getElementById('radiusRange');
    const badgeCard = document.getElementById('badgeCard');

    const codeSnippet = document.getElementById('codeSnippet');

    // TEXT UPDATE
    badgeText.addEventListener('input', () => {
      badgeTitle.innerText = badgeText.value;

      updateCode();
    });

    // COLOR UPDATE
    colorPicker.addEventListener('input', () => {
      const color = colorPicker.value;

      iconBox.style.background = color + '20';
      iconBox.style.borderColor = color + '50';
      iconBox.style.color = color;

      updateCode();
    });

    // ICON UPDATE
    iconSelect.addEventListener('change', () => {
      iconBox.innerText = iconSelect.value;

      updateCode();
    });

    // RADIUS UPDATE
    radiusRange.addEventListener('input', () => {
      badgeCard.style.borderRadius = radiusRange.value + 'px';

      updateCode();
    });

    // COPY
    document.getElementById('copyBtn').addEventListener('click', () => {

      navigator.clipboard.writeText(codeSnippet.value);

      const btn = document.getElementById('copyBtn');

      btn.innerText = "Copied ✓";

      setTimeout(() => {
        btn.innerText = "Copy";
      }, 2000);

    });

    // GENERATE CODE
    function updateCode(){

      const color = colorPicker.value;
      const text = badgeText.value;
      const icon = iconSelect.value;
      const radius = radiusRange.value;

      codeSnippet.value =
`<div class="trust-badge">
  ${icon} ${text}
</div>

<style>
.trust-badge{
  background:#111;
  color:white;
  padding:16px 24px;
  border-radius:${radius}px;
  border:1px solid rgba(255,255,255,.1);
  font-family:Inter,sans-serif;
  display:inline-flex;
  align-items:center;
  gap:10px;
  box-shadow:0 0 30px ${color}40;
}
</style>`;
    }