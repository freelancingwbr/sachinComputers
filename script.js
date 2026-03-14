// Sachin Computers & Repairs - Omerga
console.log("Sachin Computers & Repairs, Omerga — website loaded");

// Your contact information
const CONTACT_INFO = {
  phone: "+919156421421",
  whatsapp: "919156421421",
  email: "sachincomputers24@gmail.com"
};

// Update contact links when page loads
document.addEventListener('DOMContentLoaded', function() {
  console.log("Website ready with contact details");
  
  // Optional: Add click tracking
  const buttons = document.querySelectorAll('.btn');
  buttons.forEach(btn => {
    btn.addEventListener('click', function() {
      const type = this.classList.contains('btn-whatsapp') ? 'WhatsApp' : 
                  this.classList.contains('btn-call') ? 'Call' : 'Email';
      console.log(`${type} button clicked`);
    });
  });
});

// Smooth scroll for any future anchor links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', function(e) {
    e.preventDefault();
    const target = document.querySelector(this.getAttribute('href'));
    if (target) {
      target.scrollIntoView({ behavior: 'smooth' });
    }
  });
});
