// server/env.ts — .env.local에 적은 값 꺼내기 (DAY53)
// process.env의 값은 string | undefined
// 없으면 이름을 알려 주고 멈춤(db/orm/env.ts와 같음)
export function env(name: string): string {
  const value = process.env[name];
  if (value === undefined) {
    throw new Error(`.env.local에서 ${name} 값을 찾지 못함`);
  }
  return value;
}
