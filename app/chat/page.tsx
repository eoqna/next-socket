'use client';

import { useState, useRef, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { Avatar, MessageBubble, ChatInput } from '@/feature/components';

// Mock data - 실제로는 API/Socket에서 가져옴
const mockChatUser = {
  id: '1',
  nickname: '김철수',
  username: 'chulsu',
  isOnline: true,
};

const mockMessages = [
  {
    id: '1',
    content: '안녕하세요! 오늘 회의 준비 다 되셨나요?',
    senderId: '1',
    senderName: '김철수',
    time: '오후 2:30',
    isMine: false,
  },
  {
    id: '2',
    content: '네, 자료 준비 완료했습니다. 3시에 뵙겠습니다!',
    senderId: 'me',
    senderName: '나',
    time: '오후 2:31',
    isMine: true,
  },
  {
    id: '3',
    content: '좋습니다. 혹시 발표 자료 미리 공유해주실 수 있으신가요?',
    senderId: '1',
    senderName: '김철수',
    time: '오후 2:32',
    isMine: false,
  },
  {
    id: '4',
    content: '물론이죠! 지금 바로 보내드리겠습니다.',
    senderId: 'me',
    senderName: '나',
    time: '오후 2:33',
    isMine: true,
  },
];

export default function ChatPage() {
  const router = useRouter();
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const [messages, setMessages] = useState(mockMessages);
  const [isTyping, setIsTyping] = useState(false);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const handleSend = (content: string) => {
    const newMessage = {
      id: Date.now().toString(),
      content,
      senderId: 'me',
      senderName: '나',
      time: new Date().toLocaleTimeString('ko-KR', {
        hour: 'numeric',
        minute: '2-digit',
        hour12: true,
      }),
      isMine: true,
    };
    setMessages([...messages, newMessage]);

    // TODO: Socket.io로 메시지 전송
  };

  const handleBack = () => {
    router.push('/users');
  };

  return (
    <div className="min-h-screen bg-gray-100 flex flex-col">
      {/* 헤더 */}
      <header className="sticky top-0 z-50 bg-white border-b border-gray-100">
        <div className="flex items-center h-14 px-4 gap-3">
          <button
            onClick={handleBack}
            className="w-9 h-9 flex items-center justify-center -ml-2 active:bg-gray-100 rounded-full"
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              fill="none"
              viewBox="0 0 24 24"
              strokeWidth={2}
              stroke="currentColor"
              className="w-5 h-5 text-gray-700"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M15.75 19.5 8.25 12l7.5-7.5"
              />
            </svg>
          </button>

          <Avatar name={mockChatUser.nickname} size="sm" isOnline={mockChatUser.isOnline} showStatus />

          <div className="flex-1 min-w-0">
            <p className="font-semibold text-gray-900 truncate">
              {mockChatUser.nickname}
            </p>
            <p className="text-xs text-green-500">
              {mockChatUser.isOnline ? '온라인' : '오프라인'}
            </p>
          </div>

          <button className="w-9 h-9 flex items-center justify-center active:bg-gray-100 rounded-full">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              fill="none"
              viewBox="0 0 24 24"
              strokeWidth={1.5}
              stroke="currentColor"
              className="w-5 h-5 text-gray-600"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M12 6.75a.75.75 0 1 1 0-1.5.75.75 0 0 1 0 1.5ZM12 12.75a.75.75 0 1 1 0-1.5.75.75 0 0 1 0 1.5ZM12 18.75a.75.75 0 1 1 0-1.5.75.75 0 0 1 0 1.5Z"
              />
            </svg>
          </button>
        </div>
      </header>

      {/* 메시지 영역 */}
      <div className="flex-1 overflow-y-auto py-4 space-y-3">
        {/* 날짜 구분선 */}
        <div className="flex items-center gap-3 px-4">
          <div className="flex-1 h-px bg-gray-300" />
          <span className="text-xs text-gray-400">오늘</span>
          <div className="flex-1 h-px bg-gray-300" />
        </div>

        {messages.map((msg) => (
          <MessageBubble
            key={msg.id}
            content={msg.content}
            senderName={msg.senderName}
            time={msg.time}
            isMine={msg.isMine}
          />
        ))}

        {/* 타이핑 인디케이터 */}
        {isTyping && (
          <div className="flex items-center gap-2 px-4">
            <Avatar name={mockChatUser.nickname} size="sm" />
            <div className="bg-white px-4 py-2 rounded-2xl shadow-sm">
              <div className="flex gap-1">
                <span className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: '0ms' }} />
                <span className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: '150ms' }} />
                <span className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: '300ms' }} />
              </div>
            </div>
          </div>
        )}

        <div ref={messagesEndRef} />
      </div>

      {/* 메시지 입력 */}
      <ChatInput onSend={handleSend} />
    </div>
  );
}
