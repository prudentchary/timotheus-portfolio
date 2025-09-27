const counters = document.querySelectorAll('.counter');
const speed = 200; // higher = slower

counters.forEach((counter) => {
  const updateCount = () => {
    const target = +counter.getAttribute('data-target');
    const count = +counter.innerText;
    const increment = Math.ceil(target / speed);

    if (count < target) {
      counter.innerText = count + increment;
      setTimeout(updateCount, 80); // bigger delay = slower
    } else {
      counter.innerText = target + '+'; // stop at final number
    }
  };

  updateCount();
});

// book nor form js

document.addEventListener('DOMContentLoaded', function () {
  const form = document.querySelector('form');
  const nameInput = document.getElementById('nameInput');
  const emailInput = document.getElementById('EmailInput');
  const submitBtn = form.querySelector('button');

  // Ensure button is disabled on load
  submitBtn.setAttribute('disabled', 'true');
  submitBtn.classList.add('disabled');

  function checkForm() {
    if (nameInput.value.trim() !== '' && emailInput.value.trim() !== '') {
      submitBtn.removeAttribute('disabled');
      submitBtn.classList.remove('disabled');
      submitBtn.classList.add('enableButton'); // your custom CSS
    } else {
      submitBtn.setAttribute('disabled', 'true');
      submitBtn.classList.add('disabled');
      submitBtn.classList.remove('enableButton');
    }
  }

  // Watch both fields
  nameInput.addEventListener('input', checkForm);
  emailInput.addEventListener('input', checkForm);

  // Handle submit
  form.addEventListener('submit', function (e) {
    e.preventDefault();
    alert('Form submitted successfully!');
  });
});

function displayOtherProjectS() {
    const projectLink = document.getElementById('openOtherProject');
    const noDisplayProject = document.getElementById('hiddenProject');

    projectLink.onclick = function () {
      noDisplayProject.style.display = "block"; // show it
    };
  }

  window.onload = displayOtherProjectS
//  function displayOtherProjectS() {
//  const projectLink = document.getElementById('openOtherProject');
//   const noDisplayProject = document.getElementById('hiddenProject');

//   projectLink.onclick(noDisplayProject.style.display="block")
// }once i reload the page the hiden id is displaying and i only want it to display onl;y when i click the id, what am i doing wromg
