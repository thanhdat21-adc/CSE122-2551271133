(function () {
  'use strict';

  var forms = document.querySelectorAll('.needs-validation');

  Array.prototype.slice.call(forms).forEach(function (form) {
    form.addEventListener('submit', function (event) {
      var alert = document.getElementById('successAlert');

      if (!form.checkValidity()) {
        event.preventDefault();
        event.stopPropagation();
        if (alert) {
          alert.classList.add('d-none');
        }
      } else {
        event.preventDefault();
        if (alert) {
          alert.classList.remove('d-none');
        }
      }

      form.classList.add('was-validated');
    }, false);

    form.addEventListener('reset', function () {
      form.classList.remove('was-validated');
      var alert = document.getElementById('successAlert');
      if (alert) {
        alert.classList.add('d-none');
      }
    }, false);
  });
})();
