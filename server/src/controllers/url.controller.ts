import type { Request, Response } from "express";
import * as urlService from "../services/url.service.js";
import { publicBaseUrl } from "../config/env.js";
import { NotFoundError } from "../errors/NotFoundError.js";
import { isValidUrl } from "../validators/url.validator.js";
import { ValidationError } from "../errors/ValidationError.js";

interface CreateUrlBody {
  originalUrl: string;
}

export async function createUrl(
  req: Request<Record<string, string>, unknown, CreateUrlBody>,
  res: Response,
): Promise<void> {
  const { originalUrl } = req.body;

  const url = await urlService.createShortUrl(originalUrl);

  res.status(201).json({
    originalUrl: url.originalUrl,
    shortCode: url.shortCode,
    shortUrl: new URL(`/${url.shortCode}`, publicBaseUrl).href,
  });
}

export async function redirectUrl(
  req: Request<{ code: string }>,
  res: Response,
): Promise<void> {
  const { code } = req.params;

  res.set("Cache-Control", "no-store");

  let error = new ValidationError(
    "Short URL code does not match regular Base 62 regex",
  );

  if (!/^[A-Za-z0-9]{6}$/.test(code)) {
    res.status(400).json({ name: error.name, message: error.message });
    return;
  }

  const originalUrl = await urlService.getOriginalUrl(code);
  error = new NotFoundError("Short URL code not found in database");

  if (!originalUrl || !isValidUrl(originalUrl)) {
    res.status(404).json({ name: error.name, message: error.message });
    return;
  }

  res.redirect(302, originalUrl);
}
