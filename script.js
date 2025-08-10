/*
  script.js
  - Handles contact form submission (Formspree fallback to mailto)
  - Theme toggle (persisted to localStorage)
  - Hero image load handling (blur placeholder -> full image)

  IMPORTANT: please update the following values before publishing:
    - SITE_FORMSPREE_ENDPOINT: If you use Formspree, paste your endpoint here (e.g. https://formspree.io/f/xyz)
    - SITE_CONTACT_EMAIL: fallback recipient used for mailto fallback (and shown in noscript). If you prefer not to expose email, configure a form provider instead.
*/

/* === CONFIG - Update these values === */
const SITE_FORMSPREE_ENDPOINT = ''; // e.g. 'https://formspree.io/f/mblkqkka' - OPTIONAL, recommended instead of exposing email
 // Fallback mailto recipient. Change if you want a different address.
const RESUME_FILENAME = 'Tanmay_Kadlag_Resume.pdf'; // If you rename the resume file update this.

/* === Utility & DOM helpers === */
function el(q){return document.querySelector(q)}
function els(q){return Array.from(document.querySelectorAll(q))}

/* Theme toggle */
(function(){
  const toggle = el('#theme-toggle');
  const root = document.documentElement;
  const stored = localStorage.getItem('site-theme');
  const prefersDark = window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches;
  const initial = stored || (prefersDark ? 'dark' : 'light');
  root.setAttribute('data-theme', initial);
  toggle.setAttribute('aria-pressed', initial === 'dark');
  toggle.textContent = initial === 'dark' ? '☀️' : '🌙';

  toggle.addEventListener('click', () => {
    const current = root.getAttribute('data-theme') === 'dark' ? 'dark' : 'light';
    const next = current === 'dark' ? 'light' : 'dark';
    root.setAttribute('data-theme', next);
    toggle.setAttribute('aria-pressed', next === 'dark');
    toggle.textContent = next === 'dark' ? '☀️' : '🌙';
    localStorage.setItem('site-theme', next);
  });
})();

/* Hero photo: swap from blurred placeholder to full-quality on load */
(function(){
  const wrapper = el('.hero__photo-wrapper');
  const img = el('#hero-photo');
  if(!img) return;
  if(img.complete){
    wrapper.classList.remove('is-loading');
    wrapper.classList.add('loaded');
  } else {
    img.addEventListener('load', ()=>{
      wrapper.classList.remove('is-loading');
      wrapper.classList.add('loaded');
    });
    img.addEventListener('error', ()=>{
      wrapper.classList.remove('is-loading');
      wrapper.classList.add('loaded');
    })
  }
})();

/* Contact form handling */
(function(){
  const form = el('#contact-form');
  const feedback = el('#form-feedback');
  const downloadBtn = el('#download-resume');
  // Ensure the resume download uses the filename from config (helps if you rename file)
  if(downloadBtn) downloadBtn.setAttribute('href', RESUME_FILENAME);

  function showMessage(msg, isError){
    if(feedback){
      feedback.className = '';
      feedback.textContent = msg;
      if(isError) feedback.classList.add('error');
    }
  }

  function validateEmail(value){
    // Basic client-side email validation (HTML also validates type=email)
    const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return re.test(value);
  }

  if(!form) return;

  form.addEventListener('submit', async (e)=>{
    e.preventDefault();

    const formData = new FormData(form);
    const name = formData.get('name') || '';
    const email = formData.get('email') || '';
    const message = formData.get('message') || '';
    const subject = formData.get('subject') || 'Contact from portfolio';

    // Basic validation
    if(!name.trim() || !message.trim() || !validateEmail(email)){
      showMessage('Please complete the form and use a valid email address.', true);
      return;
    }

    // Decide where to send: Formspree endpoint (recommended) or mailto fallback
    const endpoint = SITE_FORMSPREE_ENDPOINT || form.dataset.formEndpoint || '';

    if(endpoint){
      // POST form as form-data to the endpoint
      try{
        showMessage('Sending...', false);
        const resp = await fetch(endpoint, {
          method: 'POST',
          body: formData,
          headers: {
            'Accept': 'application/json'
          }
        });
        if(resp.ok){
          form.reset();
          showMessage('Thank you — your message was sent. I will get back shortly.', false);
        } else {
          const data = await resp.json().catch(()=>({}));
          showMessage('There was a problem sending your message. Please try again or email directly.', true);
        }
      }catch(err){
        console.error(err);
        showMessage('Network error: unable to send message. Please try again later or email directly.', true);
      }
    } else {
      // Fallback: open user's email client with prefilled subject/body (mail-to)
      const mail = SITE_CONTACT_EMAIL;
      if(!mail){
        showMessage('No contact endpoint configured. Please configure a form provider or add a contact email to script.js.', true);
        return;
      }
      const body = encodeURIComponent(`${message}\n\n---\nName: ${name}\nEmail: ${email}`);
      const mailto = `mailto:${mail}?subject=${encodeURIComponent(subject)}&body=${body}`;
      // Open mail client
      window.location.href = mailto;
    }
  });

})();

/* Misc: set copyright year */
(function(){
  const y = new Date().getFullYear();
  const elYear = document.getElementById('year');
  if(elYear) elYear.textContent = y;
})();

/* End of script.js */
