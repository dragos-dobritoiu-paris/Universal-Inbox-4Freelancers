import React, {createContext, useContext, useMemo, useState} from 'react';
import {Client, clients as seedClients, user as seedUser} from '../data/mockData';
import {useLocalStorage} from '../hooks/useLocalStorage';

type View = 'client' | 'feed' | 'profile' | 'settings';

interface AppState {
    user: typeof seedUser;
    clients: Client[];
    activeView: View;
    setActiveView: (v: View) => void;
    activeClientId?: string;
    setActiveClientId: (id?: string) => void;
    activeConversationId?: string;
    setActiveConversationId: (id?: string) => void;
}

const C = createContext<AppState | null>(null);
export const AppProvider: React.FC<{ children: React.ReactNode }> = ({children}) => {
    const [user] = useState(seedUser);
    const [clients] = useState<Client[]>(seedClients.filter(c => c.userId === seedUser.id));
    const [activeView, setActiveView] = useLocalStorage<View>('activeView', 'client');
    const [activeClientId, setActiveClientId] = useState<string | undefined>(clients[0]?.id);
    const [activeConversationId, setActiveConversationId] = useState<string | undefined>(clients[0]?.conversations[0]?.id);
    const v = useMemo(() => ({
        user,
        clients,
        activeView,
        setActiveView,
        activeClientId,
        setActiveClientId,
        activeConversationId,
        setActiveConversationId
    }), [user, clients, activeView, activeClientId, activeConversationId]);
    return <C.Provider value={v}>{children}</C.Provider>
};
export const useApp = () => {
    const ctx = useContext(C);
    if (!ctx) throw new Error('useApp within provider');
    return ctx;
}