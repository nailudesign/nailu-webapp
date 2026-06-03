import React, { useState, useEffect, useContext } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Sparkles, Camera, Instagram, Menu, X } from 'lucide-react';
import { clsx } from 'clsx';
import Button from './Button';
import { UserContext } from '../contexts/UserContext';

const Navbar = () => {
    const { userType, points, generationsUsed, MAX_FREE_GENERATIONS } = useContext(UserContext);
    const [isScrolled, setIsScrolled] = useState(false);
    const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
    const location = useLocation();

    useEffect(() => {
        const handleScroll = () => {
            setIsScrolled(window.scrollY > 10);
        };
        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    const navLinks = [
        { label: 'ホーム', path: '/', icon: Sparkles },
        { label: 'つくる', path: '/create', icon: Camera },
        { label: 'ギャラリー', path: '/gallery', icon: Instagram },
    ];

    return (
        <nav className={clsx(
            'fixed top-0 w-full z-50 transition-all duration-300 border-b md:hidden',
            isScrolled ? 'bg-white/80 backdrop-blur-md border-pink-100 shadow-sm py-2' : 'bg-transparent border-transparent py-4'
        )}>
            <div className="max-w-7xl mx-auto px-4 md:px-8 flex items-center justify-between">
                {/* Logo */}
                <Link to="/" className="flex items-center gap-2 group">
                    <div className="w-10 h-10 rounded-full bg-gradient-to-br from-pop-pink to-pop-mauve flex items-center justify-center text-white shadow-md transform group-hover:rotate-12 transition-transform duration-300">
                        <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                            <rect x="9" y="2" width="6" height="7" rx="1" />
                            <path d="M19 10H5a2 2 0 0 0-2 2v7a3 3 0 0 0 3 3h12a3 3 0 0 0 3-3v-7a2 2 0 0 0-2-2z" />
                            <path d="M12 17c1.7-1.3 2.5-2.2 2.5-3 0-0.8-0.7-1.5-1.5-1.5-0.5 0-1 0.3-1.5 0.8-.5-.5-1-.8-1.5-.8-0.8 0-1.5 0.7-1.5 1.5 0 0.8 0.8 1.7 2.5 3z" fill="currentColor" stroke="none" opacity="0.9" />
                        </svg>
                    </div>
                    <span className="font-extrabold text-2xl tracking-tight bg-clip-text text-transparent bg-gradient-to-r from-pop-pink to-pop-mauve">
                        nailu.jp
                    </span>
                </Link>

                {/* Mobile Menu Toggle & Stats */}
                <div className="flex items-center gap-2">
                    <div className="flex flex-col items-end text-xs font-bold mr-2">
                        <span className="text-pop-pink">{points} pt</span>
                        {userType === 'free' && <span className="text-pop-mauve text-[10px]">{generationsUsed}/{MAX_FREE_GENERATIONS} 回</span>}
                    </div>
                    <button
                        className="p-2 text-gray-600"
                        onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                    >
                        {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
                    </button>
                </div>
            </div>

            {/* Mobile Nav Dropdown */}
            {isMobileMenuOpen && (
                <div className="absolute top-full left-0 w-full bg-white border-b border-pop-peach shadow-lg animate-fadeIn p-4 flex flex-col gap-4">
                    {navLinks.map((link) => (
                        <Link
                            key={link.path}
                            to={link.path}
                            onClick={() => setIsMobileMenuOpen(false)}
                            className="flex items-center gap-3 p-3 rounded-xl hover:bg-pop-sand text-[#44403C] font-bold transition"
                        >
                            <div className="p-2 bg-pop-peach rounded-lg text-white">
                                <link.icon size={20} />
                            </div>
                            {link.label}
                        </Link>
                    ))}
                    <Button className="w-full mt-2" onClick={() => { window.location.href = '/create'; setIsMobileMenuOpen(false); }}>
                        今すぐ始める
                    </Button>
                </div>
            )}
        </nav>
    );
};

export default Navbar;
