'use client';

import { useState, FormEvent } from 'react';
import Link from 'next/link';
import { Input, Button } from '@/feature/components';

export default function SignupPage() {
  const [formData, setFormData] = useState({
    username: '',
    password: '',
    passwordConfirm: '',
    nickname: '',
  });
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [isLoading, setIsLoading] = useState(false);

  const validate = () => {
    const newErrors: Record<string, string> = {};

    if (formData.username.length < 4) {
      newErrors.username = '아이디는 4자 이상이어야 합니다';
    }
    if (formData.password.length < 8) {
      newErrors.password = '비밀번호는 8자 이상이어야 합니다';
    }
    if (formData.password !== formData.passwordConfirm) {
      newErrors.passwordConfirm = '비밀번호가 일치하지 않습니다';
    }
    if (!formData.nickname.trim()) {
      newErrors.nickname = '닉네임을 입력해주세요';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (!validate()) return;

    setIsLoading(true);
    try {
      const res = await fetch('/api/auth/signup', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          username: formData.username,
          password: formData.password,
          nickname: formData.nickname,
        }),
      });

      if (res.ok) {
        window.location.href = '/login';
      } else {
        const data = await res.json();
        setErrors({ username: data.message || '회원가입에 실패했습니다' });
      }
    } catch {
      setErrors({ username: '서버 오류가 발생했습니다' });
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-500 to-purple-600 flex items-center justify-center p-4">
      <div className="w-full max-w-sm bg-white rounded-2xl shadow-xl p-6">
        <div className="text-center mb-8">
          <h1 className="text-2xl font-bold text-indigo-600 mb-2">ChatApp</h1>
          <p className="text-gray-500 text-sm">새로운 계정을 만들어보세요</p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          <Input
            label="아이디"
            type="text"
            placeholder="영문, 숫자 4~20자"
            value={formData.username}
            onChange={(e) => setFormData({ ...formData, username: e.target.value })}
            error={errors.username}
            hint="로그인 시 사용할 아이디입니다"
          />

          <Input
            label="비밀번호"
            type="password"
            placeholder="8자 이상 입력"
            value={formData.password}
            onChange={(e) => setFormData({ ...formData, password: e.target.value })}
            error={errors.password}
            hint="영문, 숫자를 포함해주세요"
          />

          <Input
            label="비밀번호 확인"
            type="password"
            placeholder="비밀번호를 다시 입력"
            value={formData.passwordConfirm}
            onChange={(e) => setFormData({ ...formData, passwordConfirm: e.target.value })}
            error={errors.passwordConfirm}
          />

          <Input
            label="닉네임"
            type="text"
            placeholder="채팅에서 표시될 이름"
            value={formData.nickname}
            onChange={(e) => setFormData({ ...formData, nickname: e.target.value })}
            error={errors.nickname}
            hint="다른 사용자에게 보여지는 이름입니다"
          />

          <div className="pt-2">
            <Button type="submit" fullWidth disabled={isLoading}>
              {isLoading ? '가입 중...' : '회원가입'}
            </Button>
          </div>
        </form>

        <p className="text-center text-sm text-gray-500 mt-6">
          이미 계정이 있으신가요?{' '}
          <Link href="/login" className="text-indigo-600 font-semibold">
            로그인
          </Link>
        </p>
      </div>
    </div>
  );
}
