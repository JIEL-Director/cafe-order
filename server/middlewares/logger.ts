// server/middlewares/logger.ts — 요청 로그 미들웨어 (DAY51)
// 요청마다 메서드 · 주소 · 상태 코드 · 걸린 시간을 서버 터미널에 찍음
import type { Request, Response, NextFunction } from 'express';

export default function logger(req: Request, res: Response, next: NextFunction) {
  const start = Date.now();
  // 응답을 다 보낸 뒤에 실행 — 이때 상태 코드와 걸린 시간을 앎
  res.on('finish', () => {
    const ms = Date.now() - start;
    console.log(`${req.method} ${req.originalUrl} ${res.statusCode} ${ms}ms`);
  });
  next(); // 다음 미들웨어로
}
