// Comportamiento de la interfaz de demostración.
if(sessionStorage.getItem('aka_demo_session')!=='1'){location.replace('../index.html');}
document.getElementById('logout')?.addEventListener('click',()=>{sessionStorage.removeItem('aka_demo_session');location.href='../index.html';});
