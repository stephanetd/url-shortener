import { rateLimit } from "express-rate-limit";
import type { Express } from "express";

export function limitCreation(
    app: Express,
    limit=15
): void {

}
