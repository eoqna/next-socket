'use client';

import Avatar from './Avatar';

interface UserListItemProps {
  nickname: string;
  username: string;
  isOnline: boolean;
  onClick?: () => void;
}

export default function UserListItem({
  nickname,
  username,
  isOnline,
  onClick,
}: UserListItemProps) {
  return (
    <button
      onClick={onClick}
      className="w-full flex items-center gap-3 px-4 py-3 active:bg-gray-50 transition-colors"
    >
      <Avatar name={nickname} size="md" isOnline={isOnline} showStatus />
      <div className="flex-1 text-left min-w-0">
        <p className="font-semibold text-gray-900 truncate">{nickname}</p>
        <p className="text-sm text-gray-500 truncate">@{username}</p>
      </div>
      <div className="shrink-0">
        <span className="px-3 py-1.5 text-sm font-medium text-indigo-600 bg-indigo-50 rounded-lg">
          채팅
        </span>
      </div>
    </button>
  );
}
