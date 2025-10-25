import React, {useMemo, useState} from 'react';
import {useApp} from '../context/AppContext';
import {Client, clients as allClients, Conversation} from '../data/mockData';
import Composer from './Composer';
import ConversationPreview from './ConversationPreview';
import ModalClientSettings from './ModalClientSettings';

function humanDate(iso?: string) {
    return iso ? new Date(iso).toLocaleDateString() : '';
}

export default function ClientView() {
    const {activeClientId, setActiveClientId, activeConversationId, setActiveConversationId} = useApp();
    const [query, setQuery] = useState('');
    const [modalOpen, setModalOpen] = useState(false);
    const clients = useMemo(() => allClients, []);
    const filtered = useMemo(() => clients.filter(c => c.name.toLowerCase().includes(query.toLowerCase()) || c.conversations.some(v => v.title.toLowerCase().includes(query.toLowerCase()))), [clients, query]);
    const activeClient = filtered.find(c => c.id === activeClientId) || filtered[0];
    const conversations = [...(activeClient?.conversations || [])].sort((a, b) => new Date(b.updatedAt).getTime() - new Date(a.updatedAt).getTime());
    const activeConv = conversations.find(c => c.id === activeConversationId) || conversations[0];
    const appendConv = (cv: Conversation) => {
        if (!activeClient) return;
        activeClient.conversations.unshift(cv);
        setActiveConversationId(cv.id);
    };
    const onSaveClient = (patch: Partial<Client>) => {
        if (!activeClient) return;
        Object.assign(activeClient, patch);
    };
    return (<div className='grid grid-cols-[320px_420px_1fr] gap-4 h-full'>
        <section className='panel'>
            <div className='section-header'><input
                className='input'
                placeholder='Search client or conversation' value={query} onChange={e => setQuery(e.target.value)}/>
            </div>
            <div className='scroll-area'>{filtered.map(c => (<div key={c.id} onClick={() => {
                setActiveClientId(c.id);
                setActiveConversationId(c.conversations[0]?.id);
            }}
                                                                  className={'flex items-center gap-3 p-3 border-b border-slate-200 cursor-pointer ' + (c.id === (activeClient?.id || '') ? 'bg-indigo-50' : 'hover:bg-slate-50')}>
                <div className='w-9 h-9 rounded-lg overflow-hidden bg-slate-200 grid place-items-center'>{c.avatar ?
                    <img src={c.avatar} className='w-full h-full object-cover'/> : <span>{c.initials}</span>}</div>
                <div className='min-w-0 flex-1'>
                    <div className='text-sm truncate'>{c.name}</div>
                    <div className='text-xs text-slate-500 flex items-center gap-2'><span
                        className={'inline-block w-2 h-2 rounded-full ' + (c.lastEvent.type === 'email' ? 'bg-brand-blue' : c.lastEvent.type === 'whatsapp' ? 'bg-brand-green' : 'bg-brand-amber')}></span><span>{humanDate(c.lastEvent.at)}</span>
                    </div>
                </div>
            </div>))}</div>
        </section>
        <section className='panel'>
            <div className='section-header'>
                <div className='text-xl flex-1'>{activeClient?.name || '—'}</div>
                <button title={activeClient?.email || ''} className='icon-btn'><svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/><polyline points="22,6 12,13 2,6"/></svg></button>
                <button title={activeClient?.phone || ''} className='icon-btn'><svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"/></svg></button>
                <button className='icon-btn' title='Client settings' onClick={() => setModalOpen(true)}><svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 0 1 0 2.83 2 2 0 0 1-2.83 0l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-2 2 2 2 0 0 1-2-2v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 0 1-2.83 0 2 2 0 0 1 0-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1-2-2 2 2 0 0 1 2-2h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 0 1 0-2.83 2 2 0 0 1 2.83 0l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 2-2 2 2 0 0 1 2 2v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 0 1 2.83 0 2 2 0 0 1 0 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 2 2 2 2 0 0 1-2 2h-.09a1.65 1.65 0 0 0-1.51 1z"/></svg></button>
            </div>
            <div className='flex-1 flex flex-col overflow-hidden'>
                <div className='scroll-area h-full'>
                    {(conversations).map(cv => {
                        const snippet = cv.type === 'whatsapp' ? (cv.messages.at(-1)?.content || '') : (cv as any).message?.content || '';
                        return (<div key={cv.id} onClick={() => setActiveConversationId(cv.id)}
                                     className={'grid grid-cols-[auto_1fr_auto] gap-3 p-3 border-b border-slate-200 cursor-pointer ' + (cv.id === activeConv?.id ? 'bg-indigo-50' : 'hover:bg-slate-50')}>
                            <div>{cv.type === 'email' ? <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/><polyline points="22,6 12,13 2,6"/></svg> : cv.type === 'whatsapp' ? <svg className="w-4 h-4" viewBox="0 0 24 24" fill="currentColor"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893A11.821 11.821 0 0020.465 3.516"/></svg> : <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14,2 14,8 20,8"/><line x1="16" y1="13" x2="8" y2="13"/><line x1="16" y1="17" x2="8" y2="17"/><polyline points="10,9 9,9 8,9"/></svg>}</div>
                            <div className='min-w-0'>
                                <div className='text-sm truncate'>{cv.title}</div>
                                <div className='text-xs text-slate-500 truncate'>{snippet.replace(/\n/g, ' ')}</div>
                            </div>
                            <div className='text-xs text-slate-500'>{humanDate(cv.updatedAt)}</div>
                        </div>)
                    })}</div>
                <Composer client={activeClient} onAppend={appendConv}/></div>
        </section>
        <section className='panel overflow-hidden'>
            <div className='section-header'>
                <div className='subject'>{activeConv?.title || 'Select a conversation'}</div>
            </div>
            <div className='scroll-area' text-slate-500 text-sm p-4>{activeConv ?
                <ConversationPreview clientName={activeClient?.name || ''} conv={activeConv}/> :
                <p className='text-slate-500 text-sm p-4'>Nothing selected.</p>}</div>
        </section>
        <ModalClientSettings open={modalOpen} client={activeClient} onClose={() => setModalOpen(false)}
                             onSave={onSaveClient}/></div>)
}