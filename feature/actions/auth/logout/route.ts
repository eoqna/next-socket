import { NextRequest, NextResponse } from 'next/server';
import jwt from 'jsonwebtoken';
import { prisma } from '@/lib/prisma';
import { getJwtSecret } from '@/lib/env';

export async function POST(request: NextRequest) {
  try {
    const token = request.cookies.get('token')?.value;

    if (token) {
      try {
        const decoded = jwt.verify(token, getJwtSecret()) as { userId: string };

        // 오프라인 상태로 업데이트
        await prisma.user.update({
          where: { id: decoded.userId },
          data: { isOnline: false },
        });
      } catch {
        // 토큰이 유효하지 않아도 로그아웃 진행
      }
    }

    const response = NextResponse.json(
      { message: '로그아웃 되었습니다' },
      { status: 200 }
    );

    // 쿠키 삭제
    response.cookies.delete('token');

    return response;
  } catch (error) {
    console.error('Logout error:', error);
    return NextResponse.json(
      { message: '서버 오류가 발생했습니다' },
      { status: 500 }
    );
  }
}
