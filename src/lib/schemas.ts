import { z } from "zod";
export const taskSchema=z.object({title:z.string().min(1),status:z.enum(["todo","doing","done"]).default("todo")});
export const cronSchema=z.object({name:z.string().min(1),schedule:z.string().min(1),enabled:z.boolean().default(true)});
export const chatSchema=z.object({message:z.string().min(1)});
