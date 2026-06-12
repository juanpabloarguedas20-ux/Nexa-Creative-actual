(function () {
  var form = document.getElementById("leadForm");
  var thanks = document.getElementById("gracias");

  function getFieldControl(field) {
    return field.querySelector("input, select, textarea");
  }

  function setFieldState(control) {
    var field = control.closest(".field");
    if (!field) {
      return true;
    }

    var isValid = control.checkValidity();
    field.classList.toggle("invalid", !isValid);
    return isValid;
  }

  function validateForm() {
    var controls = form.querySelectorAll("input, select");
    var firstInvalid = null;
    var isFormValid = true;

    controls.forEach(function (control) {
      var fieldIsValid = setFieldState(control);
      if (!fieldIsValid && !firstInvalid) {
        firstInvalid = control;
      }
      isFormValid = isFormValid && fieldIsValid;
    });

    if (firstInvalid) {
      firstInvalid.focus();
    }

    return isFormValid;
  }

  function saveLeadLocally() {
    var formData = new FormData(form);
    var lead = {};

    formData.forEach(function (value, key) {
      lead[key] = value;
    });

    lead.fecha = new Date().toISOString();

    try {
      var stored = JSON.parse(localStorage.getItem("nexaCreativeLeads") || "[]");
      stored.push(lead);
      localStorage.setItem("nexaCreativeLeads", JSON.stringify(stored));
    } catch (error) {
      return false;
    }

    return true;
  }

  if (!form || !thanks) {
    return;
  }

  form.addEventListener("input", function (event) {
    var control = event.target;
    if (getFieldControl(control.closest(".field") || document.createElement("div")) === control) {
      setFieldState(control);
    }
  });

  form.addEventListener("submit", function (event) {
    event.preventDefault();

    if (!validateForm()) {
      return;
    }

    saveLeadLocally();
    thanks.hidden = false;
    form.reset();

    thanks.scrollIntoView({
      behavior: "smooth",
      block: "start"
    });
  });
})();
