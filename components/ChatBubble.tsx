import React from 'react';
import { Message, AIResponse } from '../types';
import { User, Bot } from 'lucide-react';
import { translations, Language } from '../utils/translations';

interface ChatBubbleProps {
  message: Message;
  language: Language;
}

export const ChatBubble: React.FC<ChatBubbleProps> = ({ message, language }) => {
  const isUser = message.role === 'user';
  const content = message.content;
  const t = translations[language];

  // Render logic for User messages (simple text)
  if (isUser) {
    return (
      <div className="flex justify-end mb-6">
        <div className="flex max-w-[80%] md:max-w-[70%]">
          <div className="bg-indigo-600 text-white rounded-2xl rounded-tr-none px-5 py-3 shadow-md">
            <p className="whitespace-pre-wrap leading-relaxed">{content as string}</p>
          </div>
          <div className="ml-3 flex-shrink-0 flex items-end">
            <div className="bg-indigo-100 p-2 rounded-full">
              <User size={20} className="text-indigo-600" />
            </div>
          </div>
        </div>
      </div>
    );
  }

  // Render logic for AI messages (Complex object)
  const aiResponse = content as AIResponse;
  
  return (
    <div className="flex justify-start mb-6 w-full">
      <div className="flex w-full max-w-3xl">
        <div className="mr-3 flex-shrink-0 flex items-start mt-4">
          <div className="bg-emerald-100 p-2 rounded-full">
            <Bot size={20} className="text-emerald-600" />
          </div>
        </div>
        
        <div className="flex flex-col w-full">
          {/* Main Conversational Message */}
          <div className="bg-white border border-slate-200 text-slate-800 rounded-2xl rounded-tl-none px-6 py-5 shadow-sm w-full mb-2">
            <p className="whitespace-pre-wrap leading-relaxed">{aiResponse.message}</p>
          </div>

          {/* If there are questions, display them as list items (visual only, input is handled globally) */}
          {aiResponse.status === 'NEEDS_INFO' && aiResponse.questions && aiResponse.questions.length > 0 && (
             <div className="ml-2 mt-2 space-y-2">
                <p className="text-xs font-semibold text-slate-500 uppercase tracking-wide mb-2">{t.chat.needsInfoTitle}</p>
                {aiResponse.questions.map((q, idx) => (
                  <div key={idx} className="flex items-start bg-slate-50 p-3 rounded-lg border border-slate-100 text-sm text-slate-700">
                    <span className="bg-indigo-100 text-indigo-700 font-bold text-xs rounded-full w-5 h-5 flex items-center justify-center mr-3 mt-0.5">
                      {idx + 1}
                    </span>
                    {q}
                  </div>
                ))}
             </div>
          )}
        </div>
      </div>
    </div>
  );
};