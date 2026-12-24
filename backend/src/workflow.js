export const priorities=['Low','Medium','High','Critical'];
export const hours={Low:72,Medium:24,High:8,Critical:4};
export function allowed(role,status){if(role==='employee')return {Open:['Cancelled'],Resolved:['Closed','Assigned']}[status]||[];if(role==='technician'||role==='admin')return {Assigned:['In progress'], 'In progress':['Resolved']}[status]||[];return [];}
