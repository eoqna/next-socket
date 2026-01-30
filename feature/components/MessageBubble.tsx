'use client';

import Avatar from './Avatar';

interface MessageBubbleProps {
  content: string;
  senderName: string;
  time: string;
  isMine: boolean;
}

export default function MessageBubble({
  content,
  senderName,
  time,
  isMine,
}: MessageBubbleProps) {
  if (isMine) {
    return (
      <div className="flex justify-end gap-2 px-4">
        <div className="max-w-[75%]">
          <div className="bg-gradient-to-r from-indigo-500 to-purple-600 text-white px-4 py-2.5 rounded-2xl rounded-tr-md">
            <p className="text-[15px] leading-relaxed">{content}</p>
          </div>
          <p className="text-[11px] text-gray-400 text-right mt-1">{time}</p>
        </div>
      </div>
    );
  }

  return (
    <div className="flex gap-2 px-4">
      <Avatar name={senderName} size="sm" />
      <div className="max-w-[75%]">
        <p className="text-xs text-gray-600 mb-1 ml-1">{senderName}</p>
        <div className="bg-white px-4 py-2.5 rounded-2xl rounded-tl-md shadow-sm">
          <p className="text-[15px] text-gray-900 leading-relaxed">{content}</p>
        </div>
        <p className="text-[11px] text-gray-400 mt-1 ml-1">{time}</p>
      </div>
    </div>
  );
}
