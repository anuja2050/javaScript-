let ul = document.querySelector('ul');

ul.addEventListener('click', function (data) {
  // data.target.style.textDecoration = 'line-through';
  data.target.classList.toggle('lt'); //if we click on word line-through work and again click on work it will get removed using toggle
});
