// Smooth scroll for anchors
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', function(e){
    const target = document.querySelector(this.getAttribute('href'));
    if(target){e.preventDefault(); target.scrollIntoView({behavior:'smooth', block:'start'});}
  });
});

// Modal open/close
document.querySelectorAll('[data-modal]').forEach(btn => {
  btn.addEventListener('click', () => {
    const id = btn.getAttribute('data-modal');
    const modal = document.getElementById(id);
    if(modal){ modal.setAttribute('aria-hidden','false'); document.body.style.overflow='hidden'; }
  });
});
document.querySelectorAll('[data-close]').forEach(btn => {
  btn.addEventListener('click', () => {
    const modal = btn.closest('.modal');
    modal.setAttribute('aria-hidden','true'); document.body.style.overflow='';
  });
});
document.addEventListener('keydown', (e)=>{ if(e.key==='Escape'){ document.querySelectorAll('.modal').forEach(m=>m.setAttribute('aria-hidden','true')); document.body.style.overflow=''; }});

// Form submit via Formspree (simple)
const form = document.getElementById('contactForm');
if(form){
  form.addEventListener('submit', async (e)=>{
    e.preventDefault();
    const endpoint = form.dataset.formspree; // set your Formspree ID in data-formspree
    if(!endpoint){ alert('Configura tu Formspree en el formulario.'); return; }
    const data = new FormData(form);
    try{
      const res = await fetch(`https://formspree.io/f/xldpjeeq`, {
        method:'POST', body: data, headers: { 'Accept': 'application/json' }
      });
      if(res.ok){
        alert('Gracias — tu mensaje se envió. Te contactaré pronto.');
        form.reset();
      } else {
        alert('Ocurrió un error. Intenta por WhatsApp: 302 8306090');
      }
    } catch(err){
      alert('Error de conexión. Intenta por WhatsApp: 302 8306090');
    }
  });
}
