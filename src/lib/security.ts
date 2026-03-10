const SECRET_KEYS=["apiKey","token","secret","webhookUrl"];
export function maskSecret(v:string){ if(!v) return v; return `${v.slice(0,4)}***${v.slice(-2)}`; }
export function maskObject<T extends Record<string,unknown>>(o:T):T{ const c={...o} as Record<string,unknown>; for(const k of Object.keys(c)){ if(SECRET_KEYS.some(s=>k.toLowerCase().includes(s.toLowerCase())) && typeof c[k]==='string') c[k]=maskSecret(c[k] as string);} return c as T; }
export function isTerminalCommandAllowed(cmd:string){ return /^(ls|pwd|whoami|date|uptime|df -h|free -m)(\s|$)/.test(cmd.trim()); }
