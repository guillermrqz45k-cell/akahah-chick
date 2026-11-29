// Acceso demostrativo local. No es autenticación segura para producción.
const form=document.getElementById('loginForm');
form?.addEventListener('submit',e=>{e.preventDefault();const u=document.getElementById('username').value.trim();const p=document.getElementById('password').value;const msg=document.getElementById('loginMessage');if(u==='admin'&&p==='demo1234'){sessionStorage.setItem('aka_demo_session','1');location.href='dashboard/index.html';}else{msg.textContent='Credenciales demo incorrectas. Prueba admin / demo1234.';}});
