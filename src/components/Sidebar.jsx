import React, { useContext } from 'react';
import { NavLink, useLocation } from 'react-router-dom';
import { Sparkles, Camera, Instagram, Settings, LogOut, HelpCircle } from 'lucide-react';
import { clsx } from 'clsx';
import { UserContext } from '../contexts/UserContext';

const Sidebar = () => {
    const { userType, points, generationsUsed, MAX_FREE_GENERATIONS } = useContext(UserContext);
    const navLinks = [
        { label: 'ホーム', path: '/', icon: Sparkles },
        { label: 'つくる', path: '/create', icon: Camera },
        { label: 'ギャラリー', path: '/gallery', icon: Instagram },
    ];

    const secondaryLinks = [
        { label: 'ヘルプ', path: '#', icon: HelpCircle },
        { label: '設定', path: '#', icon: Settings },
    ];

    return (
        <aside className="h-full w-64 bg-pop-mauve flex flex-col z-50 py-8 px-2 hidden lg:flex flex-shrink-0 text-white rounded-l-[2rem]">
            {/* Logo Area */}
            <div className="px-6 mb-10">
                <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-xl bg-white flex items-center justify-center text-pop-pink shadow-md transform rotate-3">
                        <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                            <rect x="9" y="2" width="6" height="7" rx="1" />
                            <path d="M19 10H5a2 2 0 0 0-2 2v7a3 3 0 0 0 3 3h12a3 3 0 0 0 3-3v-7a2 2 0 0 0-2-2z" />
                            <path d="M12 17c1.7-1.3 2.5-2.2 2.5-3 0-0.8-0.7-1.5-1.5-1.5-0.5 0-1 0.3-1.5 0.8-.5-.5-1-.8-1.5-.8-0.8 0-1.5 0.7-1.5 1.5 0 0.8 0.8 1.7 2.5 3z" fill="currentColor" stroke="none" opacity="0.9" />
                        </svg>
                    </div>
                    <span className="font-sans font-bold text-2xl tracking-tight text-white">
                        nailu.jp
                    </span>
                </div>
            </div>

            {/* Main Navigation */}
            <nav className="flex-1 px-4 space-y-2">
                {navLinks.map((link) => (
                    <NavLink
                        key={link.path}
                        to={link.path}
                        className={({ isActive }) => clsx(
                            'flex items-center gap-4 px-4 py-3.5 rounded-xl transition-all duration-200 text-sm font-bold group border border-transparent',
                            isActive
                                ? 'bg-white/10 shadow-sm border-white/20 text-white'
                                : 'text-white/70 hover:bg-white/5 hover:text-white'
                        )}
                    >
                        {({ isActive }) => (
                            <>
                                <link.icon size={20} className={clsx(isActive ? 'text-white' : 'text-white/60 group-hover:text-white transition-colors')} />
                                {link.label}
                            </>
                        )}
                    </NavLink>
                ))}

                <div className="pt-8">
                    {secondaryLinks.map((link) => (
                        <a
                            key={link.label}
                            href={link.path}
                            className="flex items-center gap-4 px-4 py-3.5 rounded-xl transition-all duration-200 text-sm font-bold text-white/70 hover:bg-white/5 hover:text-white group border border-transparent"
                        >
                            <link.icon size={20} className="text-white/60 group-hover:text-white transition-colors" />
                            {link.label}
                        </a>
                    ))}
                </div>
            </nav>

            {/* User Profile / Logout */}
            <div className="p-4 mt-auto">
                {/* ユーザー情報はRight Panelに移動したため、設定やログアウトのみを残すのもあり。
                    今回はシンプルにボタンだけ残します */}
            </div>
        </aside>
    );
};

export default Sidebar;
