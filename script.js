const form = document.getElementById('signup-form');
const message = document.getElementById('message');

let signups = JSON.parse(localStorage.getItem('flowday-signups') || '[]');

form.addEventListener('submit', function (event) {
  event.preventDefault();
  const email = document.getElementById('email').value;
  signups.push(email);
  localStorage.setItem('flowday-signups', JSON.stringify(signups));
  message.textContent = 'Thanks for joining Flowday, ' + email + ' 💜 Total signups: ' + signups.length;
  form.reset();
});
