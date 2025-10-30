import { Request, Response, NextFunction } from 'express';

export function logger(req: Request, res: Response, next: NextFunction) {
  console.log(`━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━`);
  console.log(`📡 ${req.method} ${req.url}`);
  console.log(`🌐 Origin: ${req.headers.origin || 'N/A'}`);
  console.log(`🔗 Referer: ${req.headers.referer || 'N/A'}`);
  console.log(`━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━`);
  next();
}
