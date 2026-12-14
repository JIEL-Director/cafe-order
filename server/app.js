// server/app.js — 오즈 카페 API : 미들웨어 · CORS · 라우터 (DAY51)
import express from 'express';
import cors from 'cors';
import logger from './middlewares/logger.js';
import menusRouter from './routes/menus.js';
import ordersRouter from './routes/orders.js';

const app = express();
const PORT = process.env.PORT || 8081;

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

// ⑦ 오류 처리 — 매개변수 넷, 스택은 서버 터미널에만
app.use((err, req, res, next) => {
  console.error(err.stack);
  const status = err.status || 500;
  const message =
    status < 500 ? err.message : '서버에서 오류가 났습니다';
  res.status(status).json({ error: { message } });
});

app.listen(PORT, (error) => {
  if (error) throw error; // 포트를 이미 쓰는 중이면 여기서 멈춤
  console.log(`http://localhost:${PORT} 에서 요청을 기다립니다`);
});
