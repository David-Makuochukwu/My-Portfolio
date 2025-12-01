// FILE: scripts.js
// Mobile-first interactive behaviours, contact form (EmailJS) integration placeholder

document.addEventListener('DOMContentLoaded', function(){
  // Year in footer
  document.getElementById('year').textContent = new Date().getFullYear();

  // Nav toggle for small screens
  const navToggle = document.querySelector('.nav-toggle');
  const navLinks = document.querySelector('.nav-links');
  navToggle.addEventListener('click', ()=>{
    const visible = navLinks.getAttribute('data-visible') === 'true';
    navLinks.setAttribute('data-visible', String(!visible));
    navToggle.textContent = visible ? '☰' : '✕';
    const menuBtn = document.querySelector('.menu-btn');
const navLinks = document.getElementById('nav-links');

menuBtn.addEventListener('click', () => {
    navLinks.classList.toggle('show');
});

  });

  // Smooth scroll for anchor links
  document.querySelectorAll('a[href^="#"]').forEach(a=>{
    a.addEventListener('click', function(e){
      const href = this.getAttribute('href');
      if(href.length>1){
        e.preventDefault();
        document.querySelector(href).scrollIntoView({behavior:'smooth', block:'start'});
      }
    })
  });

  // Contact form handling
  const form = document.getElementById('contact-form');
  const status = document.getElementById('form-status');

  form.addEventListener('submit', function(e){
    e.preventDefault();
    status.textContent = 'Sending message...';

    // Client-side validation already enforced by required attributes.
    const data = {
      name: form.name.value.trim(),
      email: form.email.value.trim(),
      message: form.message.value.trim()
    };

    // Example: EmailJS – replace the placeholders below with your account values.
    // 1) Sign up at https://www.emailjs.com/
    // 2) Create an email service and template
    // 3) Replace EMAILJS_USER_ID, EMAILJS_SERVICE_ID, EMAILJS_TEMPLATE_ID
    
    // If you choose EmailJS, uncomment the block and include the emailjs SDK via CDN or npm.
    /*
    emailjs.init('EMAILJS_USER_ID');
    emailjs.send('EMAILJS_SERVICE_ID', 'EMAILJS_TEMPLATE_ID', data)
      .then(()=>{ status.textContent = 'Message sent — thank you!'; form.reset(); })
      .catch(err=>{ console.error(err); status.textContent = 'Failed to send — try again later.'; });
    */

    // Temporary client-side simulation while you configure a real email service
    setTimeout(()=>{ status.textContent = 'Message sent (simulation). Replace with live EmailJS/Formspree setup.'; form.reset(); }, 900);
  });

  // Simple demo interactions for project buttons (local placeholders)
  document.querySelectorAll('.project-card .btn').forEach(btn=>{
    btn.addEventListener('click', function(e){
      if(this.getAttribute('href') === '#'){
        e.preventDefault();
        alert('Demo preview not linked yet. Replace `#` with your live page or repo URL.');
      }
    });
  });

});