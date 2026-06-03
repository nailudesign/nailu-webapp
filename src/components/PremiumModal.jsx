import React, { useContext } from 'react';
import { X, Sparkles, CheckCircle2 } from 'lucide-react';
import Button from './Button';
import { UserContext } from '../contexts/UserContext';

const PremiumModal = ({ isOpen, onClose }) => {
    const { upgradeToPremium, addPoints } = useContext(UserContext);

    if (!isOpen) return null;

    const handleUpgrade = () => {
        upgradeToPremium();
        onClose();
        alert("プレミアム会員にアップグレードしました！");
    };

    const handleShare = () => {
        addPoints(5);
        onClose();
        alert("シェアして5ポイント獲得しました！ポイントを使って生成できます。");
    };

    return (
        <div className="fixed inset-0 z-[100] flex items-center justify-center bg-black/40 backdrop-blur-sm px-4">
            <div className="bg-white rounded-2xl p-8 max-w-md w-full relative shadow-2xl animate-fadeIn">
                <button onClick={onClose} className="absolute top-4 right-4 text-pop-mauve hover:text-pop-pink transition-colors">
                    <X size={24} />
                </button>
                
                <div className="text-center mb-8">
                    <div className="w-16 h-16 bg-gradient-to-br from-pop-pink to-pop-peach rounded-full flex items-center justify-center mx-auto mb-4 shadow-lg text-white">
                        <Sparkles size={32} />
                    </div>
                    <h2 className="text-2xl font-serif text-pop-pink mb-2">生成上限に達しました</h2>
                    <p className="text-[#78716C] text-sm">
                        無料プランでは月に5回までデザインを作成できます。<br/>プレミアム会員になるか、ポイントを使うともっと作成できます。
                    </p>
                </div>

                <div className="space-y-4 mb-8">
                    <div className="bg-pop-sand/50 rounded-xl p-4 border border-pop-peach">
                        <h3 className="font-bold text-pop-pink mb-2 flex items-center justify-center gap-2">
                            <Sparkles size={16} /> プレミアムプラン (¥480/月)
                        </h3>
                        <ul className="text-sm text-[#57534E] space-y-2 mb-4">
                            <li className="flex items-center gap-2"><CheckCircle2 size={14} className="text-pop-olive" /> デザイン生成無制限</li>
                            <li className="flex items-center gap-2"><CheckCircle2 size={14} className="text-pop-olive" /> 専用トレンドタグ解禁</li>
                            <li className="flex items-center gap-2"><CheckCircle2 size={14} className="text-pop-olive" /> 高画質ダウンロード</li>
                        </ul>
                        <Button className="w-full text-sm" onClick={handleUpgrade}>
                            プレミアムに登録する
                        </Button>
                    </div>

                    <div className="text-center">
                        <span className="text-xs text-[#A8A29E] font-bold">または</span>
                    </div>

                    <div className="bg-[#FAFAF9] rounded-xl p-4 border border-pop-mauve text-center">
                        <p className="text-sm text-[#44403C] mb-3">友達にシェアしてポイントをGET！<br/><span className="text-xs text-pop-mauve">(1回生成 = 10pt消費)</span></p>
                        <Button variant="outline" className="w-full text-sm" onClick={handleShare}>
                            シェアして5pt獲得
                        </Button>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default PremiumModal;
