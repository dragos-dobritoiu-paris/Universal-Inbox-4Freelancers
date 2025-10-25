import React from 'react';
import type {Conversation} from '../data/mockData';

export default function ConversationPreview({clientName, conv}: { clientName: string; conv: Conversation }) {
    if (conv.type === 'whatsapp') {
        return (<div className='p-4 space-y-3'>
            <div className='text-slate-500 text-sm'>WhatsApp — {clientName}</div>
            <div className='flex flex-col gap-2'>{conv.messages.map((m, i) => (<div key={i}
                                                                                    className={'max-w-[70%] rounded-xl px-3 py-2 ' + (m.direction === 'outgoing' ? 'self-end bg-indigo-100' : 'bg-slate-100')}>
                <div className='text-xs'>{m.content}</div>
                <div className='text-[11px] text-slate-500 mt-1'>{new Date(m.timestamp).toLocaleTimeString([], {
                    hour: '2-digit',
                    minute: '2-digit'
                })}</div>
            </div>))}</div>
        </div>)
    }
    if (conv.type === 'email') {
        return (<div className='p-4 space-y-2'>
            <div className='text-slate-500 text-sm'>{clientName} — Email
                — {new Date(conv.message.timestamp).toLocaleString()}</div>
            <pre className='whitespace-pre-wrap leading-relaxed text-xs'>{conv.message.content}</pre>
        </div>)
    }
    return (<div className='p-4 space-y-2'>
        <div className='text-slate-500 text-sm'>{clientName} — Note
            — {new Date(conv.message.timestamp).toLocaleString()}</div>
        <div className='border-l-4 border-amber-400 bg-yellow-50 p-3 rounded-lg text-xs'>{conv.message.content}</div>
    </div>)
}