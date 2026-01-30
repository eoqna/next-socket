'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { Header, Avatar, UserListItem } from '@/feature/components';

// Mock data - 실제로는 API에서 가져옴
const mockUsers = [
  { id: '1', nickname: '김철수', username: 'chulsu', isOnline: true },
  { id: '2', nickname: '이영희', username: 'younghee', isOnline: true },
  { id: '3', nickname: '박민수', username: 'minsu', isOnline: true },
  { id: '4', nickname: '정수진', username: 'sujin', isOnline: false },
  { id: '5', nickname: '최준혁', username: 'junhyuk', isOnline: false },
];

const currentUser = {
  nickname: '내 닉네임',
  username: 'myusername',
};

export default function UsersPage() {
  const router = useRouter();
  const [searchQuery, setSearchQuery] = useState('');

  const onlineUsers = mockUsers.filter((u) => u.isOnline);
  const offlineUsers = mockUsers.filter((u) => !u.isOnline);

  const filteredOnline = onlineUsers.filter(
    (u) =>
      u.nickname.includes(searchQuery) || u.username.includes(searchQuery)
  );
  const filteredOffline = offlineUsers.filter(
    (u) =>
      u.nickname.includes(searchQuery) || u.username.includes(searchQuery)
  );

  const handleLogout = async () => {
    await fetch('/api/auth/logout', { method: 'POST' });
    router.push('/login');
  };

  const handleUserClick = (userId: string) => {
    router.push(`/chat?userId=${userId}`);
  };

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col">
      <Header
        title="ChatApp"
        rightAction={
          <button
            onClick={handleLogout}
            className="text-sm text-gray-500 active:text-gray-700"
          >
            로그아웃
          </button>
        }
      />

      {/* 현재 사용자 프로필 */}
      <div className="bg-gradient-to-r from-indigo-500 to-purple-600 px-4 py-4">
        <div className="flex items-center gap-3">
          <Avatar name={currentUser.nickname} size="lg" />
          <div className="text-white">
            <p className="font-semibold">{currentUser.nickname}</p>
            <p className="text-sm opacity-80">@{currentUser.username}</p>
          </div>
        </div>
      </div>

      {/* 검색 */}
      <div className="px-4 py-3 bg-white border-b border-gray-100">
        <input
          type="text"
          placeholder="사용자 검색..."
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          className="w-full px-4 py-2.5 bg-gray-100 rounded-xl text-sm outline-none focus:ring-2 focus:ring-indigo-500/20"
        />
      </div>

      {/* 온라인 카운터 */}
      <div className="flex items-center gap-2 px-4 py-2 bg-white border-b border-gray-100">
        <span className="w-2 h-2 bg-green-500 rounded-full" />
        <span className="text-sm text-gray-600">{onlineUsers.length}명 온라인</span>
      </div>

      {/* 사용자 목록 */}
      <div className="flex-1 overflow-y-auto">
        {filteredOnline.length > 0 && (
          <div>
            <p className="px-4 py-2 text-xs font-semibold text-gray-400 uppercase tracking-wide bg-gray-50">
              온라인
            </p>
            <div className="bg-white">
              {filteredOnline.map((user) => (
                <UserListItem
                  key={user.id}
                  nickname={user.nickname}
                  username={user.username}
                  isOnline={user.isOnline}
                  onClick={() => handleUserClick(user.id)}
                />
              ))}
            </div>
          </div>
        )}

        {filteredOffline.length > 0 && (
          <div>
            <p className="px-4 py-2 text-xs font-semibold text-gray-400 uppercase tracking-wide bg-gray-50">
              오프라인
            </p>
            <div className="bg-white">
              {filteredOffline.map((user) => (
                <UserListItem
                  key={user.id}
                  nickname={user.nickname}
                  username={user.username}
                  isOnline={user.isOnline}
                  onClick={() => handleUserClick(user.id)}
                />
              ))}
            </div>
          </div>
        )}

        {filteredOnline.length === 0 && filteredOffline.length === 0 && (
          <div className="flex flex-col items-center justify-center py-16 text-gray-400">
            <p className="text-4xl mb-2">🔍</p>
            <p className="text-sm">검색 결과가 없습니다</p>
          </div>
        )}
      </div>
    </div>
  );
}
