import { z } from "zod";
export const RoleSchema = z.enum(["viewer","operator","admin"]);
export type Role = z.infer<typeof RoleSchema>;
export type Session = { userId: string; role: Role };
export function getSessionFromHeaders(headers: Headers): Session { return { userId: headers.get("x-user-id") ?? "anonymous", role: RoleSchema.catch("viewer").parse(headers.get("x-role")) }; }
export function requireRole(session: Session, allowed: Role[]) { return allowed.includes(session.role); }
