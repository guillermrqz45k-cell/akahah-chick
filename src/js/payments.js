// Preferencias locales y placeholder de pagos. No procesa pagos ni recopila datos de tarjeta.
const form=document.getElementById('settingsForm');
form?.addEventListener('submit',e=>{e.preventDefault();localStorage.setItem('aka_panel_name',document.getElementById('panelName').value);localStorage.setItem('aka_notifications',document.getElementById('notifications').checked?'1':'0');document.getElementById('settingsMessage').textContent='Preferencias guardadas en este navegador.';});
