function getEnvVar(name: string): string {
  const value = process.env[name];
  if (!value) {
    throw new Error(`${name} 환경변수가 설정되지 않았습니다`);
  }
  return value;
}

export function getJwtSecret(): string {
  return getEnvVar('JWT_SECRET');
}
