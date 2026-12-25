const contactForm = document.getElementById("contactForm");
const formStatus = document.getElementById("formStatus");

if (contactForm && formStatus) {
    contactForm.addEventListener("submit", async (event) => {
        event.preventDefault();

        const isEn = document.documentElement.lang === "en";
        const submitButton = contactForm.querySelector(".submit-btn");
        const originalText = submitButton.textContent;

        submitButton.disabled = true;
        submitButton.textContent = isEn ? "SENDING..." : "ENVOI...";
        formStatus.textContent = "";
        formStatus.classList.remove("is-error", "is-success");

        try {
            const response = await fetch(contactForm.action, {
                method: "POST",
                body: new FormData(contactForm),
                headers: { Accept: "application/json" }
            });

            const data = await response.json();

            if (response.ok && data.success) {
                formStatus.textContent = isEn
                    ? "Message sent. I will get back to you soon."
                    : "Message envoyé. Je vous répondrai rapidement.";
                formStatus.classList.add("is-success");
                contactForm.reset();
            } else {
                throw new Error(data.message || "Submission failed");
            }
        } catch (error) {
            formStatus.textContent = isEn
                ? "Could not send the message. Please try again."
                : "Impossible d'envoyer le message. Réessayez dans un instant.";
            formStatus.classList.add("is-error");
        } finally {
            submitButton.disabled = false;
            submitButton.textContent = originalText;
        }
    });
}
