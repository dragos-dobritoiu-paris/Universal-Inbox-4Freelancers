import React from 'react';
import {useApp} from '../context/AppContext';
import clsx from 'clsx';

const Btn: React.FC<{ active: boolean; title: string; onClick: () => void; children: React.ReactNode }> = ({
                                                                                                               active,
                                                                                                               title,
                                                                                                               onClick,
                                                                                                               children
                                                                                                           }) => (
    <button title={title} onClick={onClick}
            className={clsx('w-12 h-12 grid place-items-center rounded-xl relative', active ? 'bg-slate-200' : 'hover:bg-slate-200')}>{active &&
        <span className='absolute left-0 top-2 bottom-2 w-1 rounded bg-brand-blue'/>}
        <div className='w-6 h-6'>{children}</div>
    </button>);
export default function Sidebar() {
    const {activeView, setActiveView} = useApp();
    return (
        <nav className='panel !bg-slate-100 border-slate-200 rounded-[14px] justify-between items-center p-3 w-[72px]'>
            <div className='flex flex-col items-center gap-3'><Btn title='Client View' active={activeView === 'client'}
                                                                   onClick={() => setActiveView('client')}>
                <svg viewBox='0 0 24 24' fill='none' stroke='#374151' strokeWidth='2'>
                    <path d='M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2'/>
                    <circle cx='9' cy='7' r='4'/>
                    <path d='M22 21v-2a4 4 0 0 0-3-3.87'/>
                    <path d='M16 3.13a4 4 0 0 1 0 7.75'/>
                </svg>
            </Btn><Btn title='Unified Feed' active={activeView === 'feed'} onClick={() => setActiveView('feed')}>
                <svg viewBox='0 0 24 24' fill='none' stroke='#374151' strokeWidth='2'>
                    <rect x='3' y='5' width='18' height='5' rx='1'/>
                    <rect x='3' y='14' width='18' height='5' rx='1'/>
                </svg>
            </Btn></div>
            <div className='flex flex-col items-center gap-3'><Btn title='User Profile'
                                                                   active={activeView === 'profile'}
                                                                   onClick={() => setActiveView('profile')}>
                <svg viewBox='0 0 24 24' fill='none' stroke='#374151' strokeWidth='2'>
                    <path d='M4 21v-1a7 7 0 0 1 14 0v1H4z'/>
                    <circle cx='11' cy='8' r='4'/>
                </svg>
            </Btn><Btn title='Settings' active={activeView === 'settings'} onClick={() => setActiveView('settings')}>
                <svg viewBox='0 0 24 24' fill='none' stroke='#374151' strokeWidth='2'>
                    <circle cx='12' cy='12' r='3'/>
                    <path d='M4 12h2m12 0h2M12 4v2m0 12v2M6.5 6.5l1.5 1.5m8 8l1.5 1.5M17 7l1.5-1.5M5.5 17.5L7 16'/>
                </svg>
            </Btn></div>
        </nav>)
}