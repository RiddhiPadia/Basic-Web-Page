// Toggle navigation menu
function toggleMenu() {
  const navMenu = document.querySelector('.nav-menu');
  navMenu.classList.toggle('active');
}

// Smooth scrolling for anchor links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', function (e) {
    e.preventDefault();
    const target = document.querySelector(this.getAttribute('href'));
    if (target) {
      target.scrollIntoView({
        behavior: 'smooth'
      });
    }
  });
});

// Filter projects
function filterProjects(category) {
  const projects = document.querySelectorAll('#Projects article');
  projects.forEach(project => {
    if (category === 'all' || project.dataset.category === category) {
      project.style.display = 'block';
    } else {
      project.style.display = 'none';
    }
  });
}

// Lightbox functionality
function openLightbox(src) {
  const lightbox = document.getElementById('lightbox');
  const lightboxImg = document.getElementById('lightbox-img');
  lightboxImg.src = src;
  lightbox.style.display = 'flex';
}

document.getElementById('close').addEventListener('click', () => {
  document.getElementById('lightbox').style.display = 'none';
});

document.getElementById('lightbox').addEventListener('click', (e) => {
  if (e.target === document.getElementById('lightbox')) {
    document.getElementById('lightbox').style.display = 'none';
  }
});

// Form validation
const form = document.querySelector('#ContactMe form');
const nameInput = document.getElementById('name');
const emailInput = document.getElementById('email');
const commentInput = document.getElementById('comment');

function validateField(input, regex, message) {
  const error = input.nextElementSibling;
  if (!regex.test(input.value.trim())) {
    if (!error || !error.classList.contains('error')) {
      const errorMsg = document.createElement('div');
      errorMsg.className = 'error';
      errorMsg.style.color = 'red';
      errorMsg.textContent = message;
      input.parentNode.insertBefore(errorMsg, input.nextSibling);
    }
    return false;
  } else {
    if (error && error.classList.contains('error')) {
      error.remove();
    }
    return true;
  }
}

nameInput.addEventListener('blur', () => {
  validateField(nameInput, /.+/, 'Name is required.');
});

emailInput.addEventListener('blur', () => {
  validateField(emailInput, /^[^\s@]+@[^\s@]+\.[^\s@]+$/, 'Please enter a valid email.');
});

commentInput.addEventListener('blur', () => {
  validateField(commentInput, /.+/, 'Comment is required.');
});

form.addEventListener('submit', (e) => {
  const nameValid = validateField(nameInput, /.+/, 'Name is required.');
  const emailValid = validateField(emailInput, /^[^\s@]+@[^\s@]+\.[^\s@]+$/, 'Please enter a valid email.');
  const commentValid = validateField(commentInput, /.+/, 'Comment is required.');
  if (!nameValid || !emailValid || !commentValid) {
    e.preventDefault();
    alert('Please correct the errors before submitting.');
  }
});