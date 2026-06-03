import React, { useState } from 'react';
import { Search, Bell, ChevronRight, ChevronDown } from 'lucide-react';
import { Link } from 'react-router-dom';
import { clsx } from 'clsx';

const Home = () => {
    // Extended trends data
    const trends = [
        {
            title: "うるうる氷ネイル (氷ネイル)",
            description: "今トレンドの、透明感あふれるキラキラした氷ネイルを作るための基本テクニックを学びましょう。",
            creator: "nailu.jp公式",
            bgColor: "bg-pop-sand/30 hover:bg-pop-sand/50",
            icon: "🧊",
            link: "/create?trend=uru-uru",
            time: "60分",
            level: "中級者",
            style: "うるうる",
            occasion: "日常/デート"
        },
        {
            title: "純欲チークネイル (チークネイル)",
            description: "自然な血色感と可愛らしいチークのような仕上がりを再現するための、ふんわりとしたグラデーション技術を紹介します。",
            creator: "佐藤 玲奈",
            bgColor: "bg-pop-peach/30 hover:bg-pop-peach/40",
            icon: "🌸",
            link: "/create?trend=cheek",
            time: "45分",
            level: "初級者",
            style: "チーク",
            occasion: "デート/女子会"
        },
        {
            title: "大人っぽニュアンス (ニュアンスネイル)",
            description: "洗練された日常使いしやすいスタイルのために、ナチュラルカラーの繊細なブレンディング方法を学びます。",
            creator: "高橋 美咲",
            bgColor: "bg-pop-mauve/20 hover:bg-pop-mauve/30",
            icon: "✨",
            link: "/create?trend=natural",
            time: "75分",
            level: "上級者",
            style: "ニュアンス",
            occasion: "オフィス/日常"
        }
    ];

    // Filter states
    const [selectedTime, setSelectedTime] = useState('すべて');
    const [selectedLevel, setSelectedLevel] = useState('すべて');
    const [selectedStyle, setSelectedStyle] = useState('すべて');
    const [selectedOccasion, setSelectedOccasion] = useState('すべて');

    const [activeFilterDropdown, setActiveFilterDropdown] = useState(null); // 'Time' | 'Level' | 'Style' | 'Occasion' | null

    const filterOptions = {
        Time: ['すべて', '45分', '60分', '75分'],
        Level: ['すべて', '初級者', '中級者', '上級者'],
        Style: ['すべて', 'うるうる', 'チーク', 'ニュアンス'],
        Occasion: ['すべて', '日常/デート', 'オフィス/日常', 'デート/女子会']
    };

    // Filter logic
    const filteredTrends = trends.filter(trend => {
        const matchesTime = selectedTime === 'すべて' || trend.time === selectedTime;
        const matchesLevel = selectedLevel === 'すべて' || trend.level === selectedLevel;
        const matchesStyle = selectedStyle === 'すべて' || trend.style === selectedStyle;
        const matchesOccasion = selectedOccasion === 'すべて' || trend.occasion === selectedOccasion;
        return matchesTime && matchesLevel && matchesStyle && matchesOccasion;
    });

    return (
        <div className="p-8 lg:p-12 max-w-5xl mx-auto w-full pt-20 md:pt-12">
            {/* Header */}
            <div className="flex items-center justify-between mb-8">
                <h1 className="text-3xl font-bold text-[#44403C] font-serif">トレンドスタイル</h1>
                <div className="flex gap-4 text-pop-mauve">
                    <button className="hover:text-pop-pink transition-colors"><Search size={24} /></button>
                    <button className="hover:text-pop-pink transition-colors relative">
                        <Bell size={24} />
                        <span className="absolute top-0 right-0 w-2.5 h-2.5 bg-pop-pink rounded-full border border-white"></span>
                    </button>
                </div>
            </div>

            {/* Filters */}
            <div className="flex flex-wrap items-center gap-4 mb-10 relative z-30">
                <span className="text-sm font-bold text-pop-mauve mr-2">絞り込み:</span>
                {[
                    { key: 'Time', label: '所要時間', value: selectedTime },
                    { key: 'Level', label: '難易度', value: selectedLevel },
                    { key: 'Style', label: 'スタイル', value: selectedStyle },
                    { key: 'Occasion', label: 'シチュエーション', value: selectedOccasion }
                ].map(filter => {
                    const isOpen = activeFilterDropdown === filter.key;
                    const isFiltered = filter.value !== 'すべて';
                    return (
                        <div key={filter.key} className="relative">
                            <button
                                onClick={() => setActiveFilterDropdown(isOpen ? null : filter.key)}
                                className={clsx(
                                    "flex items-center gap-2 px-5 py-2.5 rounded-full bg-white border text-sm font-bold transition-all duration-200 shadow-sm",
                                    isFiltered
                                        ? "border-pop-pink text-pop-pink bg-pop-pink/5"
                                        : "border-pop-peach text-[#78716C] hover:border-pop-pink hover:text-pop-pink"
                                )}
                            >
                                {filter.label}{isFiltered ? `: ${filter.value}` : ''}
                                <ChevronDown size={16} className={clsx("transition-transform duration-200", isOpen && "transform rotate-180")} />
                            </button>

                            {/* Dropdown Menu */}
                            {isOpen && (
                                <>
                                    {/* Backdrop to close dropdown on click outside */}
                                    <div className="fixed inset-0 z-40" onClick={() => setActiveFilterDropdown(null)} />
                                    
                                    <div className="absolute top-full left-0 mt-2 bg-white border border-pop-peach rounded-2xl shadow-lg py-2 min-w-[160px] z-50 animate-fadeIn">
                                        {filterOptions[filter.key].map(opt => (
                                            <button
                                                key={opt}
                                                onClick={() => {
                                                    if (filter.key === 'Time') setSelectedTime(opt);
                                                    if (filter.key === 'Level') setSelectedLevel(opt);
                                                    if (filter.key === 'Style') setSelectedStyle(opt);
                                                    if (filter.key === 'Occasion') setSelectedOccasion(opt);
                                                    setActiveFilterDropdown(null);
                                                }}
                                                className={clsx(
                                                    "w-full text-left px-4 py-2 text-xs font-bold transition-colors",
                                                    filter.value === opt
                                                        ? "bg-pop-sand/50 text-pop-pink"
                                                        : "text-[#57534E] hover:bg-pop-sand/30 hover:text-pop-pink"
                                                )}
                                            >
                                                {opt}
                                            </button>
                                        ))}
                                    </div>
                                </>
                            )}
                        </div>
                    );
                })}

                {/* Reset button if any filter is active */}
                {(selectedTime !== 'すべて' || selectedLevel !== 'すべて' || selectedStyle !== 'すべて' || selectedOccasion !== 'すべて') && (
                    <button
                        onClick={() => {
                            setSelectedTime('すべて');
                            setSelectedLevel('すべて');
                            setSelectedStyle('すべて');
                            setSelectedOccasion('すべて');
                        }}
                        className="text-xs font-bold text-pop-mauve hover:text-pop-pink transition-colors hover:underline ml-2"
                    >
                        クリア
                    </button>
                )}
            </div>

            {/* Cards */}
            <div className="space-y-6 relative z-10">
                {filteredTrends.length === 0 ? (
                    <div className="text-center text-pop-mauve py-16 bg-white rounded-[2rem] border border-pop-peach border-dashed flex flex-col items-center">
                        <p className="mb-4 font-medium text-pop-mauve">該当するトレンドスタイルが見つかりませんでした。</p>
                        <button
                            onClick={() => {
                                setSelectedTime('すべて');
                                setSelectedLevel('すべて');
                                setSelectedStyle('すべて');
                                setSelectedOccasion('すべて');
                            }}
                            className="px-6 py-2.5 rounded-full bg-pop-sand text-pop-pink font-bold text-xs border border-pop-peach hover:bg-pop-peach hover:text-white transition"
                        >
                            フィルターをクリアする
                        </button>
                    </div>
                ) : (
                    filteredTrends.map((trend, idx) => (
                        <div key={idx} className={clsx("p-6 flex flex-col md:flex-row items-center justify-between rounded-[2rem] transition-colors border border-white/50", trend.bgColor)}>
                            <div className="flex flex-col md:flex-row items-center gap-6 w-full">
                                {/* Illustration Mock */}
                                <div className="w-full md:w-40 h-28 bg-white/60 rounded-2xl flex items-center justify-center text-5xl shadow-inner border border-white/50 shrink-0">
                                    {trend.icon}
                                </div>
                                
                                {/* Text Content */}
                                <div className="max-w-xl text-center md:text-left flex-1 mt-4 md:mt-0">
                                    {/* Metadata Badges */}
                                    <div className="flex flex-wrap gap-1.5 justify-center md:justify-start mb-2.5">
                                        <span className="text-[10px] font-bold px-2.5 py-0.5 bg-white/80 text-pop-mauve rounded-full border border-pop-peach/30">{trend.time}</span>
                                        <span className="text-[10px] font-bold px-2.5 py-0.5 bg-white/80 text-pop-mauve rounded-full border border-pop-peach/30">{trend.level}</span>
                                        <span className="text-[10px] font-bold px-2.5 py-0.5 bg-white/80 text-pop-mauve rounded-full border border-pop-peach/30">{trend.style}</span>
                                        <span className="text-[10px] font-bold px-2.5 py-0.5 bg-white/80 text-pop-mauve rounded-full border border-pop-peach/30">{trend.occasion}</span>
                                    </div>
                                    <h3 className="text-xl font-bold text-[#44403C] mb-2">{trend.title}</h3>
                                    <p className="text-[#78716C] text-sm mb-4 leading-relaxed">{trend.description}</p>
                                    <p className="text-xs font-bold text-pop-mauve tracking-wide">作成者: <span className="text-[#44403C] font-extrabold">{trend.creator}</span></p>
                                </div>
                            </div>

                            {/* Button */}
                            <Link to={trend.link} className="w-12 h-12 shrink-0 bg-pop-pink rounded-full flex items-center justify-center text-white shadow-md hover:bg-pop-mauve transition-colors mt-6 md:mt-0">
                                <ChevronRight size={24} />
                            </Link>
                        </div>
                    ))
                )}
            </div>
        </div>
    );
};

export default Home;
