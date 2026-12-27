const form = document.getElementById('signup-form');
const message = document.getElementById('message');

form.addEventListener('submit', function (event) {
  event.preventDefault();
  const email = document.getElementById('email').value;
  message.textContent = 'Thanks for joining Flowday, ' + email + ' 💜';
  form.reset();
});
