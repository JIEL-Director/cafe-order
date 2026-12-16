// server/app.ts — 오즈 카페 API : 라우터 · MySQL 연결 (DAY53)
import express from 'express';
import type { Request, Response, NextFunction } from 'express';
import cors from 'cors';
import { sequelize } from './db.ts';
import logger from './middlewares/logger.ts';
import menusRouter from './routes/menus.ts';
import ordersRouter from './routes/orders.ts';

const app = express();
const PORT = Number(process.env.PORT || 8081);

// 응답 헤더에서 X-Powered-By: Express를 빼기
app.disable('x-powered-by');

// ① 요청 로그 — 모든 요청이 맨 먼저 지나감
app.use(logger);

// ② CORS — 카페 앱 개발 서버(npm run dev)의 JavaScript만 응답을 읽게
app.use(cors({ origin: 'http://localhost:5173' }));

// ③ JSON 본문을 읽어 req.body에 — 10kb보다 크면 413
app.use(express.json({ limit: '10kb' }));

// ④ 서버 확인 — GET /
app.get('/', (req, res) => {
  res.json({ data: '오즈 카페 API' });
});

// ⑤ /menus는 메뉴 라우터, /orders는 주문 라우터로
app.use('/menus', menusRouter);
app.use('/orders', ordersRouter);

// ⑥ 위에서 아무도 응답하지 않은 요청 — 없는 주소
app.use((req, res) => {
  res.status(404).json({ error: { message: '없는 주소입니다' } });
});

// 오류의 모양 — express.json이 만든 오류는 status(400 · 413)를 가짐
interface HttpError extends Error {
  status?: number;
}

// ⑦ 오류 처리 — 매개변수 넷, 스택은 서버 터미널에만
app.use((err: HttpError, req: Request, res: Response, next: NextFunction) => {
  console.error(err.stack);
  const status = err.status || 500;
  const message =
    status < 500 ? err.message : '서버에서 오류가 났습니다';
  res.status(status).json({ error: { message } });
});

// ⑧ 데이터베이스 연결을 확인한 뒤 요청 받기 — 실패하면 여기서 멈춤
await sequelize.authenticate();
console.log('데이터베이스에 연결했습니다');

app.listen(PORT, (error) => {
  if (error) throw error; // 포트를 이미 쓰는 중이면 여기서 멈춤
  console.log(`http://localhost:${PORT} 에서 요청을 기다립니다`);
});
