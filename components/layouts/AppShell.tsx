import React, { useState } from 'react';
import { Outlet } from 'react-router-dom';
import { ChatSession, ModelType } from '../../types';
import { Sidebar } from '../Sidebar';
import { PricingModal } from '../PricingModal';
import { SearchOverlay } from '../SearchOverlay';
import { ShareModal } from '../ShareModal';
import { SettingsModal, SettingsSection } from '../SettingsModal';
import { GroupChatModal, GroupLinkModal } from '../GroupModals';

interface AppShellProps {
    sessions: ChatSession[];
    currentSessionId: string | null;
    currentSession: ChatSession | undefined;

    // Actions
    onDeleteSession: (id: string) => void;
    onRenameSession: (id: string, newTitle: string) => void;
    onCreateNewSession: () => void;
    onSelectSession: (id: string) => void;

    // Config
    selectedModel: ModelType;
    setSelectedModel: (m: ModelType) => void;
    theme: 'dark' | 'light';
    setTheme: (t: 'dark' | 'light') => void;
    accentColor: string;
    setAccentColor: (c: string) => void;

    // Modals
    isPricingOpen: boolean;
    setIsPricingOpen: (v: boolean) => void;
    isSearchOpen: boolean;
    setIsSearchOpen: (v: boolean) => void;
    isShareOpen: boolean;
    setIsShareOpen: (v: boolean) => void;
    isSettingsOpen: boolean;
    setIsSettingsOpen: (v: boolean) => void;
    settingsSection: SettingsSection;
    setSettingsSection: (s: SettingsSection) => void;
    isGroupInitModalOpen: boolean;
    setIsGroupInitModalOpen: (v: boolean) => void;
    isGroupLinkModalOpen: boolean;
    setIsGroupLinkModalOpen: (v: boolean) => void;
}

export const AppShell: React.FC<AppShellProps> = ({
    sessions,
    currentSessionId,
    currentSession,
    onDeleteSession,
    onRenameSession,
    onCreateNewSession,
    onSelectSession,
    selectedModel,
    setSelectedModel,
    theme,
    setTheme,
    accentColor,
    setAccentColor,
    isPricingOpen,
    setIsPricingOpen,
    isSearchOpen,
    setIsSearchOpen,
    isShareOpen,
    setIsShareOpen,
    isSettingsOpen,
    setIsSettingsOpen,
    settingsSection,
    setSettingsSection,
    isGroupInitModalOpen,
    setIsGroupInitModalOpen,
    isGroupLinkModalOpen,
    setIsGroupLinkModalOpen,
}) => {
    const [isSidebarOpen, setIsSidebarOpen] = useState(true);

    const matchIsDesktopLayout = true; // Hardcoded to match DesktopLayout styling

    const openSearch = () => setIsSearchOpen(true);
    const openSettings = (section: SettingsSection) => {
        setSettingsSection(section);
        setIsSettingsOpen(true);
    };

    return (
        <div className="flex h-screen w-full overflow-hidden bg-black text-gray-200 selection:bg-white/20">
            <PricingModal isOpen={isPricingOpen} onClose={() => setIsPricingOpen(false)} />
            <ShareModal isOpen={isShareOpen} onClose={() => setIsShareOpen(false)} session={currentSession} />
            <SettingsModal
                isOpen={isSettingsOpen}
                onClose={() => setIsSettingsOpen(false)}
                initialSection={settingsSection}
                theme={theme}
                setTheme={setTheme}
                accentColor={accentColor}
                setAccentColor={setAccentColor}
            />
            {/* Group Modals */}
            <GroupChatModal isOpen={isGroupInitModalOpen} onClose={() => setIsGroupInitModalOpen(false)} onConfirm={() => { /* Call prop if needed later */ }} theme={theme} />
            <GroupLinkModal isOpen={isGroupLinkModalOpen} onClose={() => setIsGroupLinkModalOpen(false)} link={currentSession?.groupLink || ""} theme={theme} />

            <SearchOverlay isOpen={isSearchOpen} onClose={() => setIsSearchOpen(false)} sessions={sessions} onSelectChat={(id) => { onSelectSession(id); setIsSearchOpen(false); }} />

            <aside className={`
        relative h-full transition-all duration-300 ease-in-out shrink-0 border-r border-[#1a1a1a]
        ${isSidebarOpen ? 'w-[260px]' : 'w-[68px]'}
      `}>
                <Sidebar
                    sessions={sessions}
                    currentId={currentSessionId}
                    onSelect={onSelectSession}
                    onDelete={onDeleteSession}
                    onRename={onRenameSession}
                    onNewChat={onCreateNewSession}
                    onToggleSidebar={() => setIsSidebarOpen(!isSidebarOpen)}
                    model={selectedModel}
                    setModel={setSelectedModel}
                    onUpgrade={() => setIsPricingOpen(true)}
                    onOpenSearch={openSearch}
                    onOpenSettings={openSettings}
                    onOpenGroupLink={() => setIsGroupLinkModalOpen(true)}
                    theme={theme}
                    isCollapsed={!isSidebarOpen}
                />
            </aside>

            {/* Main Content Area - Renders Child Routes */}
            <div className="flex-1 w-full h-full min-w-0 bg-black">
                <Outlet />
            </div>
        </div>
    );
};
