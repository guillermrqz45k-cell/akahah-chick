// Logger local para eventos no sensibles de la demo.
export function logDemoEvent(type,detail=''){const entry={time:new Date().toISOString(),type:String(type),detail:String(detail)};const rows=JSON.parse(localStorage.getItem('aka_demo_logs')||'[]');rows.unshift(entry);localStorage.setItem('aka_demo_logs',JSON.stringify(rows.slice(0,100)));return entry;}
