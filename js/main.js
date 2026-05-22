/* =========================================================================
   JHY GROUP — Site scripts
   ========================================================================= */
(function () {
  "use strict";

  /* ---- Mobile navigation toggle ---- */
  var toggle = document.querySelector(".nav-toggle");
  var nav = document.querySelector(".nav");
  if (toggle && nav) {
    toggle.addEventListener("click", function () {
      var open = nav.classList.toggle("is-open");
      toggle.setAttribute("aria-expanded", open ? "true" : "false");
    });
  }

  /* ---- Reveal on scroll ---- */
  var revealEls = document.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window && revealEls.length) {
    var io = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            io.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: "0px 0px -40px 0px" }
    );
    revealEls.forEach(function (el) { io.observe(el); });
  } else {
    revealEls.forEach(function (el) { el.classList.add("is-visible"); });
  }

  /* ---- Footer year ---- */
  var yearEl = document.getElementById("year");
  if (yearEl) { yearEl.textContent = new Date().getFullYear(); }

  /* =======================================================================
     CONTACT FORM
     -----------------------------------------------------------------------
     Wired to submit to a backend endpoint. By default it posts to a
     Formspree endpoint — replace FORM_ENDPOINT below with your own:
       • Formspree:  https://formspree.io/f/your_id
       • Web3Forms:  https://api.web3forms.com/submit  (+ access_key field)
       • Your own API route / serverless function
     If no real endpoint is set, it falls back to a graceful demo success
     state so the form is testable locally without sending data anywhere.
     ======================================================================= */
  var FORM_ENDPOINT = "https://formspree.io/f/your_form_id"; // <-- REPLACE
  var form = document.getElementById("contact-form");

  if (form) {
    var status = form.querySelector(".form-status");
    var submitBtn = form.querySelector('button[type="submit"]');

    form.addEventListener("submit", function (e) {
      e.preventDefault();

      // Basic client-side validation
      if (!form.checkValidity()) {
        form.reportValidity();
        return;
      }

      var data = new FormData(form);
      var submitLabel = submitBtn ? submitBtn.innerHTML : "";
      if (submitBtn) { submitBtn.disabled = true; submitBtn.innerHTML = "Sending…"; }
      if (status) { status.className = "form-status"; }

      var isPlaceholder = FORM_ENDPOINT.indexOf("your_form_id") !== -1;

      if (isPlaceholder) {
        // Local demo mode — no endpoint configured yet.
        setTimeout(function () {
          showStatus(
            "success",
            "Demo mode: form is valid and ready. Add your endpoint in js/main.js to send live."
          );
          form.reset();
          restoreBtn();
        }, 700);
        return;
      }

      fetch(FORM_ENDPOINT, {
        method: "POST",
        body: data,
        headers: { Accept: "application/json" }
      })
        .then(function (res) {
          if (res.ok) {
            showStatus("success", "Thank you. Your enquiry has been received — our team will respond within one business day.");
            form.reset();
          } else {
            return res.json().then(function (d) {
              throw new Error((d && d.error) || "Submission failed.");
            });
          }
        })
        .catch(function () {
          showStatus("error", "Something went wrong. Please email us directly at sales@jhygroup.net.");
        })
        .finally(restoreBtn);

      function restoreBtn() {
        if (submitBtn) { submitBtn.disabled = false; submitBtn.innerHTML = submitLabel; }
      }
    });

    function showStatus(type, msg) {
      if (!status) return;
      status.className = "form-status is-" + type;
      status.textContent = msg;
      status.scrollIntoView({ behavior: "smooth", block: "nearest" });
    }
  }
})();
