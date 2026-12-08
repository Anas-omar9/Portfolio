var contactForm = document.getElementById("contact-form");

contactForm.addEventListener("submit", function (event) {
  event.preventDefault();

  var name = document.getElementById("name").value.trim();
  var email = document.getElementById("email").value.trim();
  var subject = document.getElementById("subject").value.trim();
  var message = document.getElementById("message").value.trim();

  // Prepare an email with the visitor's message and contact details.
  var emailBody = message + "\n\n— " + name + " (" + email + ")";
  var emailLink = "mailto:anasamor909@gmail.com";
  emailLink += "?subject=" + encodeURIComponent(subject);
  emailLink += "&body=" + encodeURIComponent(emailBody);

  window.location.href = emailLink;

  document.getElementById("form-status").textContent =
    "Ton application de messagerie va s'ouvrir avec le message prêt à envoyer.";
});
