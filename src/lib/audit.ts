export type AuditEvent={actor:string;action:string;resource:string;status:"ok"|"denied"};
const events: AuditEvent[]=[];
export function audit(e:AuditEvent){ events.unshift(e); if(events.length>200) events.pop(); }
export function listAudit(){ return events; }
