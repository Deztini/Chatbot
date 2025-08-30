import { Avatar, AvatarFallback} from '@radix-ui/react-avatar';
import React from 'react'
import { Card } from './ui/card';
import ReactMarkdown from "react-markdown";

interface ChatMessageProps {
  isUser: boolean;
  content: string;
  markdown?: boolean;
}

const ChatMessage = ({isUser, markdown, content}: ChatMessageProps) => {
  return (
    <div className={`flex w-full mb-4 gap-2 ${isUser ? "flex-row-reverse" : "flex-row"}`} aria-label={isUser ? "User message" : "AI message"}>
       <Avatar className='h-8 w-8 shrink-0'>
          <AvatarFallback className='text-[10px] font-medium text-black'>
            <span>{isUser ? "U" : "AI"}</span>
          </AvatarFallback>
       </Avatar>
       <Card className={`px-3 pt-1 mb-2 max-w-[75%] rounded-md border-0 text-sm leading-relaxed whitespace-pre-wrap break-words ${isUser ? "bg-gray-500 text-white" : "bg-slate-800  text-black"}`}>
        {markdown ? <ReactMarkdown components={{
          code=({ children, ...props})
        }}>{content}</ReactMarkdown>: <p>{message}</p>}
       </Card>
    </div>
  )
}

export default ChatMessage
