/*
 * „Adószám másolása” (front page Támogatás, Egyesület): a button with data-copy puts its
 * value on the clipboard; its label (.button_text, or the button itself) says „Másolva”
 * for 2 s, and a [data-copy-status] next to it tells screen readers.
 */
document.querySelectorAll<HTMLButtonElement>("[data-copy]").forEach((button) => {
  const label = button.querySelector<HTMLElement>(".button_text") ?? button;
  const status = button.parentElement?.querySelector<HTMLElement>("[data-copy-status]");
  const original = label.textContent ?? "";
  button.addEventListener("click", async () => {
    try {
      await navigator.clipboard.writeText(button.dataset.copy ?? "");
      label.textContent = "Másolva";
      if (status) status.textContent = "Az adószám a vágólapra került.";
      setTimeout(() => {
        label.textContent = original;
      }, 2000);
    } catch {
      if (status) status.textContent = "A másolás nem sikerült.";
    }
  });
});
