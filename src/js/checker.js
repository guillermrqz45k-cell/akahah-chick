// Módulo reservado para funciones legítimas de QA sobre datos ficticios.
// No incluye comprobación masiva de tarjetas, credenciales ni cuentas.
export function runDemoCheck(sample){return {status:'demo',inputLength:String(sample??'').length,message:'Validación visual de ejemplo; no se contactó ningún servicio.'};}
