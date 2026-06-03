import React, { useContext } from 'react';
import { UserContext } from '../contexts/UserContext';
import { Sparkles, Heart, Palette, Coins, Plus } from 'lucide-react';
import { Link } from 'react-router-dom';

const RightPanel = () => {
    const { userType, points, generationsUsed, MAX_FREE_GENERATIONS, myGallery } = useContext(UserContext);

    // Get the latest 3 items from myGallery
    const recentSaves = myGallery.slice(0, 3);

    // Calculate limit progress percent
    const progressPercent = Math.min((generationsUsed / MAX_FREE_GENERATIONS) * 100, 100);

    return (
        <aside className="w-80 border-l border-pop-peach/30 bg-white flex flex-col h-full overflow-y-auto hidden xl:flex p-6">
            
            {/* Header / Current User */}
            <div className="flex items-center justify-end gap-3 mb-8">
                <div className="text-right">
                    <p className="font-bold text-[#44403C] text-sm">さくら</p>
                    <p className="text-[10px] text-pop-mauve font-bold tracking-widest uppercase">{userType === 'free' ? 'フリープラン' : 'プレミアムプラン'}</p>
                </div>
                <div className="w-10 h-10 rounded-full bg-pop-peach shadow-sm overflow-hidden border-2 border-white">
                    <img src="https://images.unsplash.com/photo-1438761681033-6461ffad8d80?auto=format&fit=crop&q=80&w=100" alt="User" className="w-full h-full object-cover" />
                </div>
            </div>

            {/* My Status Card */}
            <div className="bg-[#FAFAF9] border border-pop-peach rounded-2xl p-5 mb-6 shadow-sm">
                <h3 className="font-serif text-sm font-bold text-pop-mauve mb-4 flex items-center gap-2">
                    <Coins size={16} className="text-pop-pink" />
                    マイステータス
                </h3>
                
                <div className="flex items-center justify-between mb-4">
                    <span className="text-xs text-[#78716C] font-medium">所持ポイント</span>
                    <span className="text-lg font-bold text-pop-pink">{points} <span className="text-xs text-[#78716C]">pt</span></span>
                </div>

                <div className="border-t border-pop-peach/30 my-3"></div>

                <div className="flex flex-col gap-2">
                    <div className="flex justify-between items-center text-xs">
                        <span className="text-[#78716C] font-medium">今月の生成制限</span>
                        <span className="font-bold text-pop-mauve">{generationsUsed} / {MAX_FREE_GENERATIONS} 回</span>
                    </div>
                    <div className="w-full bg-pop-sand/50 h-2 rounded-full overflow-hidden border border-pop-peach/10">
                        <div 
                            className="bg-gradient-to-r from-pop-pink to-pop-mauve h-full rounded-full transition-all duration-500" 
                            style={{ width: `${progressPercent}%` }}
                        />
                    </div>
                </div>
            </div>

            {/* AI Personal Color Card */}
            <div className="bg-gradient-to-br from-pop-sand/20 to-pop-peach/10 border border-pop-peach rounded-2xl p-5 mb-6 shadow-sm">
                <h3 className="font-serif text-sm font-bold text-pop-mauve mb-3 flex items-center gap-2">
                    <Palette size={16} className="text-pop-teal" />
                    AI パーソナルカラー
                </h3>
                
                <div className="bg-white/80 backdrop-blur-sm rounded-xl p-3 border border-pop-peach/30 mb-3 text-center">
                    <p className="text-[10px] text-pop-teal font-bold uppercase tracking-widest mb-0.5">診断結果</p>
                    <p className="font-serif text-base font-bold text-pop-mauve">イエベ春 (Warm Spring)</p>
                </div>

                <div className="text-xs text-[#78716C] leading-relaxed">
                    <p className="mb-2 font-medium">似合うおすすめの指先カラー：</p>
                    <div className="flex flex-wrap gap-1.5">
                        <span className="px-2 py-1 bg-white rounded-md text-[10px] font-bold border border-pop-peach/20 text-[#C98A7F]">ピーチピンク</span>
                        <span className="px-2 py-1 bg-white rounded-md text-[10px] font-bold border border-pop-peach/20 text-[#D49E7C]">アプリコット</span>
                        <span className="px-2 py-1 bg-white rounded-md text-[10px] font-bold border border-pop-peach/20 text-[#C1B2A1]">アイボリー</span>
                    </div>
                </div>
            </div>

            {/* Recent Saves Section */}
            <div className="flex-1 flex flex-col min-h-0">
                <h3 className="font-serif text-sm font-bold text-pop-mauve mb-3 flex items-center gap-2">
                    <Heart size={16} className="text-pop-pink" />
                    最近のお気に入り
                </h3>

                {recentSaves.length === 0 ? (
                    <div className="flex-1 flex flex-col items-center justify-center text-center p-6 border border-dashed border-pop-peach rounded-2xl bg-[#FAFAF9]/50 min-h-[150px]">
                        <p className="text-xs text-pop-mauve mb-3">お気に入りのネイルデザインは<br />まだありません</p>
                        <Link 
                            to="/create" 
                            className="inline-flex items-center justify-center p-2 rounded-full bg-white hover:bg-pop-sand text-pop-pink border border-pop-peach transition shadow-sm hover:scale-105"
                            title="デザインを作成する"
                        >
                            <Plus size={16} />
                        </Link>
                    </div>
                ) : (
                    <div className="grid grid-cols-3 gap-2 overflow-y-auto pr-1">
                        {recentSaves.map((item) => (
                            <Link 
                                key={item.id} 
                                to="/gallery" 
                                className="aspect-[3/4] rounded-lg overflow-hidden border border-pop-peach shadow-sm hover:scale-[1.03] transition-all duration-300 relative group animate-fadeIn"
                            >
                                <img src={item.url} alt="Saved Nail" className="w-full h-full object-cover" />
                                <div className="absolute inset-0 bg-black/10 opacity-0 group-hover:opacity-100 transition-opacity" />
                            </Link>
                        ))}
                    </div>
                )}
            </div>

        </aside>
    );
};

export default RightPanel;
