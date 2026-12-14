// Copy buttons: copy the text, or select it if copying is blocked
document.querySelectorAll("[data-copy]").forEach((button) => {
  const label = button.textContent;

  button.addEventListener("click", async () => {
    try {
      await navigator.clipboard.writeText(button.dataset.copy);
      button.textContent = "Copied";
      setTimeout(() => (button.textContent = label), 1500);
    } catch {
      getSelection().selectAllChildren(button.parentNode.querySelector("a"));
      button.textContent = "Selected, now copy";
    }
  });
});

// Open the resume or certificate popup
document.querySelectorAll("[data-open]").forEach((button) => {
  button.addEventListener("click", () => {
    document.getElementById(button.dataset.open).showModal();
  });
});
