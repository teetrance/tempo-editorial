const contactForm = document.querySelector(".contact-form");
const contactStatus = contactForm.querySelector(".contact-status");
const contactButton = contactForm.querySelector('button[type="submit"]');

let submissionId = crypto.randomUUID();
if (new URLSearchParams(location.search).get("contact") === "sent") {
  contactStatus.textContent = "Thanks for reaching out. We received your message.";
}

contactForm.addEventListener("submit", async (event) => {
  event.preventDefault();
  if (contactButton.disabled) return;

  const details = Object.fromEntries(new FormData(contactForm));
  contactButton.disabled = true;
  contactStatus.textContent = "Sending…";
  contactStatus.removeAttribute("data-error");
  try {
    const response = await fetch(contactForm.action, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ ...details, submissionId }),
    });
    const result = await response.json();
    if (!response.ok) {
      contactStatus.dataset.error = "";
      contactStatus.textContent = result.message;
      return;
    }
    contactForm.reset();
    submissionId = crypto.randomUUID();
    contactStatus.textContent = result.message;
  } catch {
    contactStatus.dataset.error = "";
    contactStatus.textContent = "We couldn’t confirm your message was received. Please try again.";
  } finally {
    contactButton.disabled = false;
  }
});
