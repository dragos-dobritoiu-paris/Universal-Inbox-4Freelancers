import React from 'react';
import Sidebar from './components/Sidebar';
import ClientView from './components/ClientView';
import FeedView from './components/FeedView';
import ProfileView from './components/ProfileView';
import SettingsView from './components/SettingsView';
import {useApp} from './context/AppContext';

export default function App() {
    const {activeView} = useApp();
    return (
        <div className='h-screen grid grid-cols-[72px_1fr] gap-4 p-4 overflow-hidden'>
            <Sidebar/>
        <main className='!p-0 overflow-hidden !bg-slate-100 border-none'>
                {activeView === 'client' && <ClientView/>}
                {activeView === 'feed' && <FeedView/>}
                {activeView === 'profile' && <ProfileView/>}
                {activeView === 'settings' && <SettingsView/>}
        </main>
    </div>)
}