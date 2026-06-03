import React, { useState, useContext } from 'react';
import { Heart, Trash2, Share2, Plus } from 'lucide-react';
import { UserContext } from '../contexts/UserContext';
import { clsx } from 'clsx';
import { Link } from 'react-router-dom';

const publicDesigns = [
    { title: "純欲チークネイル", collection: "トレンドコレクション", image: "trend-cheek.png", situation: "トレンド/日常", design: "チーク" },
    { title: "うるつやニュアンスネイル", collection: "トレンドコレクション", image: "trend-nuance.png", situation: "トレンド/日常", design: "ニュアンス" },
    { title: "ガーリーリボンネイル", collection: "トレンドコレクション", image: "trend-ribbon.png", situation: "トレンド/日常", design: "リボン/フェミニン" },
    { title: "Y2Kトレンドポップネイル", collection: "トレンドコレクション", image: "trend-y2k-more.png", situation: "トレンド/日常", design: "Y2K/その他" },
    { title: "オーロラニュアンスネイル", collection: "ニュアンスコレクション", image: "situation-nuance-2.png", situation: "トレンド/日常", design: "ニュアンス" },
    { title: "アースカラーニュアンス", collection: "ニュアンスコレクション", image: "situation-nuance-3.png", situation: "トレンド/日常", design: "ニュアンス" },
    { title: "シアーベージュニュアンス", collection: "オフィスコレクション", image: "situation-nuance-5.png", situation: "オフィス", design: "ニュアンス" },
    { title: "上品オフィスニュアンス", collection: "オフィスコレクション", image: "situation-office-5.png", situation: "オフィス", design: "ニュアンス" },
    { title: "地雷系サブカルネイル", collection: "サブカルコレクション", image: "situation-subculture-2.png", situation: "サブカル/推し活", design: "Y2K/その他" },
    { title: "ピープス風ブラックネイル", collection: "サブカルコレクション", image: "situation-subculture-5.png", situation: "サブカル/推し活", design: "Y2K/その他" },
    { title: "マグネットフレンチネイル", collection: "トレンドコレクション", image: "situation-trend-3.png", situation: "トレンド/日常", design: "ニュアンス" },
    { title: "ブライダルホワイトレース", collection: "ウェディングコレクション", image: "situation-wedding-1.png", situation: "ウェディング", design: "リボン/フェミニン" },
    { title: "ビジューウェディングネイル", collection: "ウェディングコレクション", image: "situation-wedding-3.png", situation: "ウェディング", design: "リボン/フェミニン" },
    { title: "パールフレンチブライダル", collection: "ウェディングコレクション", image: "situation-wedding-4.png", situation: "ウェディング", design: "リボン/フェミニン" },
    { title: "クリアローズブライダル", collection: "ウェディングコレクション", image: "situation-wedding-5.png", situation: "ウェディング", design: "ニュアンス" },
    { title: "アイボリーワンカラーフレンチ", collection: "オフィスコレクション", image: "hero-after-ivory.png", situation: "オフィス", design: "Y2K/その他" },
    { title: "ぷっくり立体リボンネイル", collection: "トレンドコレクション", image: "hero-after-ribbon-perfect.png", situation: "トレンド/日常", design: "リボン/フェミニン" },
    { title: "ちゅるんピーチマグネット", collection: "トレンドコレクション", image: "recommended-try-trends.png", situation: "トレンド/日常", design: "ニュアンス" },
    { title: "ピンクグリッターリボン", collection: "トレンドコレクション", image: "recommended-share-sns.png", situation: "トレンド/日常", design: "リボン/フェミニン" }
];

const Gallery = () => {
    const { myGallery, removeFromGallery, addPoints } = useContext(UserContext);
    const [activeTab, setActiveTab] = useState('all'); // 'all' or 'my'

    // Filtering states
    const [selectedSituation, setSelectedSituation] = useState('すべて');
    const [selectedDesign, setSelectedDesign] = useState('すべて');

    const situations = ['すべて', 'トレンド/日常', 'オフィス', 'ウェディング', 'サブカル/推し活'];
    const designs = ['すべて', 'ニュアンス', 'チーク', 'リボン/フェミニン', 'Y2K/その他'];

    const handleShare = () => {
        addPoints(2);
        alert("ギャラリーから画像をシェアして2ポイント獲得しました！");
    };

    const handleDelete = (id) => {
        if(window.confirm("このデザインを本当に削除しますか？")) {
            removeFromGallery(id);
        }
    };

    // Filter public designs logic
    const filteredDesigns = publicDesigns.filter(design => {
        const matchesSituation = selectedSituation === 'すべて' || design.situation === selectedSituation;
        const matchesDesign = selectedDesign === 'すべて' || design.design === selectedDesign;
        return matchesSituation && matchesDesign;
    });

    return (
        <div className="pt-24 pb-20 max-w-7xl mx-auto px-4 bg-[#FAFAF9] min-h-screen">
            <div className="text-center mb-12">
                <h1 className="text-4xl font-serif font-medium text-[#44403C] mb-8">ギャラリー</h1>
                
                <div className="inline-flex bg-pop-sand/50 rounded-full p-1 shadow-inner border border-pop-peach">
                    <button 
                        onClick={() => setActiveTab('all')} 
                        className={clsx("px-8 py-2 rounded-full text-sm font-bold transition", activeTab === 'all' ? "bg-pop-pink text-white shadow-sm transform scale-100" : "text-pop-mauve border-transparent hover:bg-pop-peach hover:text-white")}>
                        みんなのギャラリー
                    </button>
                    <button 
                        onClick={() => setActiveTab('my')} 
                        className={clsx("px-8 py-2 rounded-full text-sm font-bold transition", activeTab === 'my' ? "bg-pop-pink text-white shadow-sm transform scale-100" : "text-pop-mauve border-transparent hover:bg-pop-peach hover:text-white")}>
                        マイギャラリー
                    </button>
                </div>
            </div>

            {activeTab === 'all' ? (
                <div className="animate-fadeIn">
                    {/* Double Axis Filter Chips */}
                    <div className="flex flex-col gap-5 mb-8 bg-white p-6 rounded-[2rem] border border-pop-peach shadow-sm max-w-5xl mx-auto">
                        {/* Situation Filter */}
                        <div className="flex flex-col gap-2.5">
                            <span className="text-xs font-bold text-pop-teal tracking-wider flex items-center gap-1.5">
                                💅 シチュエーションで選ぶ
                            </span>
                            <div className="flex flex-wrap gap-2">
                                {situations.map(s => (
                                    <button
                                        key={s}
                                        onClick={() => setSelectedSituation(s)}
                                        className={clsx(
                                            "px-4 py-2 rounded-full text-xs font-bold transition duration-200 border",
                                            selectedSituation === s
                                                ? "bg-pop-teal text-white border-pop-teal shadow-md"
                                                : "bg-[#FAFAF9] text-[#57534E] border-pop-peach hover:bg-pop-sand hover:text-pop-teal"
                                        )}
                                    >
                                        {s}
                                    </button>
                                ))}
                            </div>
                        </div>

                        <div className="border-t border-pop-peach/30"></div>

                        {/* Design Filter */}
                        <div className="flex flex-col gap-2.5">
                            <span className="text-xs font-bold text-pop-pink tracking-wider flex items-center gap-1.5">
                                ✨ デザイン・スタイルで選ぶ
                            </span>
                            <div className="flex flex-wrap gap-2">
                                {designs.map(d => (
                                    <button
                                        key={d}
                                        onClick={() => setSelectedDesign(d)}
                                        className={clsx(
                                            "px-4 py-2 rounded-full text-xs font-bold transition duration-200 border",
                                            selectedDesign === d
                                                ? "bg-pop-pink text-white border-pop-pink shadow-md"
                                                : "bg-[#FAFAF9] text-[#57534E] border-pop-peach hover:bg-pop-sand hover:text-pop-pink"
                                        )}
                                    >
                                        {d}
                                    </button>
                                ))}
                            </div>
                        </div>
                    </div>

                    {/* Filtered Grid Display */}
                    {filteredDesigns.length === 0 ? (
                        <div className="text-center text-pop-mauve py-24 bg-white rounded-[2rem] border border-pop-peach border-dashed flex flex-col items-center max-w-5xl mx-auto px-4 shadow-sm">
                            <p className="mb-4 font-medium text-pop-mauve">該当するネイルデザインが見つかりませんでした。</p>
                            <button
                                onClick={() => { setSelectedSituation('すべて'); setSelectedDesign('すべて'); }}
                                className="px-6 py-2.5 rounded-full bg-pop-sand text-pop-pink font-bold text-xs border border-pop-peach hover:bg-pop-peach hover:text-white transition shadow-sm"
                            >
                                フィルターをクリアする
                            </button>
                        </div>
                    ) : (
                        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 animate-fadeIn max-w-7xl mx-auto">
                            {filteredDesigns.map((design, i) => (
                                <div key={i} className="aspect-[3/4] bg-pop-sand/30 rounded-lg overflow-hidden relative group cursor-pointer border border-pop-peach shadow-sm">
                                    <img
                                        src={`${import.meta.env.BASE_URL}${design.image}`}
                                        alt={design.title}
                                        className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                                    />
                                    <div className="absolute inset-0 bg-gradient-to-t from-[#44403C]/80 via-[#44403C]/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity flex flex-col justify-between p-4 text-white">
                                        <div className="flex justify-end opacity-0 group-hover:opacity-100 transition-opacity translate-y-[-10px] group-hover:translate-y-0 duration-300">
                                            <button className="w-8 h-8 bg-white/20 backdrop-blur rounded-full flex items-center justify-center hover:bg-white text-white hover:text-pop-pink transition shadow-sm">
                                                <Heart size={14} />
                                            </button>
                                        </div>
                                        <div className="translate-y-[10px] group-hover:translate-y-0 transition-all duration-300">
                                            <p className="font-serif text-sm font-bold text-white mb-1 line-clamp-1">{design.title}</p>
                                            <p className="text-[9px] text-white/80 uppercase tracking-widest font-bold">{design.collection}</p>
                                        </div>
                                    </div>
                                </div>
                            ))}
                        </div>
                    )}
                </div>
            ) : (
                <div className="animate-fadeIn">
                    {myGallery.length === 0 ? (
                        <div className="text-center text-pop-mauve py-24 bg-white rounded-[2rem] border border-pop-peach border-dashed flex flex-col items-center max-w-5xl mx-auto px-4 shadow-sm">
                            <Heart size={48} className="text-pop-sand mb-4" />
                            <p className="mb-6 font-medium text-pop-mauve">まだ保存されたデザインがありません。</p>
                            <Link to="/create" className="inline-flex items-center justify-center px-6 py-3 rounded-full bg-pop-sand text-pop-pink font-bold text-sm border border-pop-peach hover:bg-pop-peach hover:text-white transition">
                                <Plus size={16} className="mr-2" />
                                デザインを作ってみる
                            </Link>
                        </div>
                    ) : (
                        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 max-w-7xl mx-auto">
                            {myGallery.map((item) => (
                                <div key={item.id} className="aspect-[3/4] bg-white rounded-lg overflow-hidden relative group cursor-pointer shadow-sm border border-pop-peach">
                                    <img
                                        src={item.url}
                                        alt="My Nail Design"
                                        className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                                    />
                                    <div className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 transition-opacity flex flex-col justify-between p-4 text-white backdrop-blur-[2px]">
                                        <div className="flex justify-end gap-2 translate-y-[-10px] group-hover:translate-y-0 transition-all duration-300">
                                            <button onClick={(e) => { e.stopPropagation(); handleShare(); }} className="w-8 h-8 bg-white/20 backdrop-blur rounded-full flex items-center justify-center hover:bg-white text-white hover:text-pop-pink transition shadow-sm" title="シェアしてポイント獲得">
                                                <Share2 size={14} />
                                            </button>
                                            <button onClick={(e) => { e.stopPropagation(); handleDelete(item.id); }} className="w-8 h-8 bg-white/20 backdrop-blur rounded-full flex items-center justify-center hover:bg-white text-white hover:text-red-500 transition shadow-sm" title="削除">
                                                <Trash2 size={14} />
                                            </button>
                                        </div>
                                        <div className="translate-y-[10px] group-hover:translate-y-0 transition-all duration-300">
                                            <div className="flex flex-wrap gap-1 mb-2">
                                                {item.tags?.map((tag, idx) => (
                                                    <span key={idx} className="text-[9px] font-bold px-2 py-0.5 bg-white/20 backdrop-blur rounded-full text-white">#{tag}</span>
                                                ))}
                                            </div>
                                            <p className="text-xs text-white/90 line-clamp-2 leading-relaxed font-serif">{item.recipe || "AIデザインレシピがありません"}</p>
                                        </div>
                                    </div>
                                </div>
                            ))}
                        </div>
                    )}
                </div>
            )}
        </div>
    );
};

export default Gallery;
