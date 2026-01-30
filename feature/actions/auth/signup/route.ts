import { NextRequest, NextResponse } from 'next/server';
import bcrypt from 'bcryptjs';
import { prisma } from '@/lib/prisma';

export async function POST(request: NextRequest) {
  try {
    const { username, password, nickname } = await request.json();

    // 유효성 검사
    if (!username || !password || !nickname) {
      return NextResponse.json(
        { message: '모든 필드를 입력해주세요' },
        { status: 400 }
      );
    }

    if (username.length < 4) {
      return NextResponse.json(
        { message: '아이디는 4자 이상이어야 합니다' },
        { status: 400 }
      );
    }

    if (password.length < 8) {
      return NextResponse.json(
        { message: '비밀번호는 8자 이상이어야 합니다' },
        { status: 400 }
      );
    }

    // 기존 사용자 확인
    const existingUser = await prisma.user.findUnique({
      where: { username },
    });

    if (existingUser) {
      return NextResponse.json(
        { message: '이미 사용 중인 아이디입니다' },
        { status: 400 }
      );
    }

    // 비밀번호 해시
    const hashedPassword = await bcrypt.hash(password, 10);

    // 사용자 생성
    const user = await prisma.user.create({
      data: {
        username,
        password: hashedPassword,
        nickname,
      },
    });

    return NextResponse.json(
      { message: '회원가입이 완료되었습니다', userId: user.id },
      { status: 201 }
    );
  } catch (error) {
    console.error('Signup error:', error);
    return NextResponse.json(
      { message: '서버 오류가 발생했습니다' },
      { status: 500 }
    );
  }
}
