export type Agent={id:string;status:string};
export type Task={id:string;title:string;status:'todo'|'doing'|'done'};
export type Cron={id:string;name:string;schedule:string;enabled:boolean};
export type Model={id:string;provider:string;apiKey?:string};
export type Channel={name:string;enabled:boolean;webhookUrl?:string};
export type MemoryItem={id:string;text:string};
