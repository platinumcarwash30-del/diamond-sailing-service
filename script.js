(function () {
  var year = document.getElementById('year');
  if (year) year.textContent = new Date().getFullYear();

  var form = document.getElementById('contact-form');
  var note = document.getElementById('form-note');
  if (!form || !note) return;

  form.addEventListener('submit', function (event) {
    event.preventDefault();
    var data = new FormData(form);
    var subject = encodeURIComponent('Diamond Sailing Service enquiry');
    var body = encodeURIComponent(
      'Name: ' + data.get('name') + '\n' +
      'Email: ' + data.get('email') + '\n\n' +
      data.get('message')
    );
    note.textContent = 'Opening your email app…';
    window.location.href = 'mailto:diamondsailingservice@gmail.com?subject=' + subject + '&body=' + body;
  });
}());
