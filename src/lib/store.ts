import type { Agent, Channel, Cron, MemoryItem, Model, Task } from '@/lib/types';
export const store:{agents:Agent[];tasks:Task[];cron:Cron[];models:Model[];channels:Channel[];memory:MemoryItem[]}={
agents:[{id:'main',status:'online'}],tasks:[],cron:[],models:[{id:'gpt-5.3-codex',provider:'openai-codex'}],channels:[{name:'whatsapp',enabled:true}],memory:[{id:'m1',text:'NorthStar context'}]
};
