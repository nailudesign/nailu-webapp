import React, { useState, useEffect, useContext } from 'react';
import { useLocation } from 'react-router-dom';
import { Camera, Upload, X, Lightbulb, RefreshCw, Wand2, FileText, Share2, Hand, Tag } from 'lucide-react';
import Button from '../components/Button';
import { clsx } from 'clsx';
import { motion, AnimatePresence } from 'framer-motion';
import { UserContext } from '../contexts/UserContext';
import PremiumModal from '../components/PremiumModal';

const Create = () => {
    const location = useLocation();
    const { userType, points, generationsUsed, MAX_FREE_GENERATIONS, useGeneration, spendPoints, addPoints, saveToGallery } = useContext(UserContext);

    const [mode, setMode] = useState('hand'); // 'hand' or 'image'
    const [selectedImage, setSelectedImage] = useState(null);
    const [prompt, setPrompt] = useState('');
    const [isGenerating, setIsGenerating] = useState(false);
    const [generatedImage, setGeneratedImage] = useState(null);
    const [showTrendModal, setShowTrendModal] = useState(false);
    const [showPremiumModal, setShowPremiumModal] = useState(false);

    // Gemini State
    const [aiSuggestion, setAiSuggestion] = useState('');
    const [isAnalyzing, setIsAnalyzing] = useState(false);
    const [designRecipe, setDesignRecipe] = useState(null);
    const [trends, setTrends] = useState([
        "うるうる氷ネイル", "大人っぽニュアンス", "純欲チークネイル", "ミラーフレンチ", "マグネットネイル", "韓国風キルティング"
    ]);
    const situations = ["就活", "オフィスネイル", "推し活", "韓国風", "デート", "結婚式"];
    const [selectedSituation, setSelectedSituation] = useState('');

    useEffect(() => {
        const params = new URLSearchParams(location.search);
        const trend = params.get('trend');
        if (trend) {
            setPrompt(prev => prev + (prev ? ' ' : '') + trend + ' ');
        }
    }, [location]);

    const apiKey = import.meta.env.VITE_GEMINI_API_KEY || "";
    const modelName = "gemini-1.5-flash";

    const callGemini = async (prompt, imageBase64 = null) => {
        const url = `https://generativelanguage.googleapis.com/v1beta/models/${modelName}:generateContent?key=${apiKey}`;
        let parts = [{ text: prompt }];
        if (imageBase64) {
            const match = imageBase64.match(/^data:(.+);base64,(.+)$/);
            if (match) parts.push({ inlineData: { mimeType: match[1], data: match[2] } });
        }
        try {
            const response = await fetch(url, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ contents: [{ parts: parts }] })
            });
            const data = await response.json();
            return data.candidates?.[0]?.content?.parts?.[0]?.text || null;
        } catch (error) {
            console.error("Gemini API Error:", error);
            return null;
        }
    };

    const analyzeImage = async (imageBase64) => {
        setIsAnalyzing(true);
        const prompt = "この手の写真を見て、爪の形や肌の色に似合う、日本のトレンドを取り入れたネイルデザインを一言だけ提案してください。30文字以内で、親しみやすい口調で。";
        const suggestion = await callGemini(prompt, imageBase64);
        if (suggestion) setAiSuggestion(suggestion);
        setIsAnalyzing(false);
    };

    const handleImageUpload = (e) => {
        const file = e.target.files[0];
        if (file) {
            const reader = new FileReader();
            reader.onloadend = () => {
                const base64 = reader.result;
                setSelectedImage(base64);
                setGeneratedImage(null);
                setDesignRecipe(null);
                setAiSuggestion('');
                analyzeImage(base64);
            };
            reader.readAsDataURL(file);
        }
    };

    const handleGenerate = async () => {
        if (!selectedImage && !prompt) return;

        if (userType === 'free' && generationsUsed >= MAX_FREE_GENERATIONS) {
            if (points >= 10) {
                if (!window.confirm("10ポイントを消費してデザインを生成しますか？")) return;
                spendPoints(10);
            } else {
                setShowPremiumModal(true);
                return;
            }
        } else {
            useGeneration();
        }

        setIsGenerating(true);

        const fullPrompt = selectedSituation ? `【${selectedSituation}】 ${prompt}` : prompt;
        const recipePrompt = `ユーザーの要望「${fullPrompt}」に基づき、ネイルサロンでオーダーするための「デザインレシピ」を作成してください。以下のフォーマットで、短く魅力的にまとめてください。\n【テーマ】: \n【ベースカラー】: \n【アートポイント】: \n全体で150文字以内で。`;

        const recipePromise = callGemini(recipePrompt);
        // Fallback mockup images
        const baseUrl = import.meta.env.BASE_URL;
        let imageToUse = selectedImage || (mode === 'hand' ? `${baseUrl}natural_nails.png` : `${baseUrl}peach_nails_stones_1.png`);
        const imagePromise = new Promise(resolve => setTimeout(() => resolve(imageToUse), 2500));

        const [recipeResult, imageResult] = await Promise.all([recipePromise, imagePromise]);
        setDesignRecipe(recipeResult);
        setGeneratedImage(imageResult);
        setIsGenerating(false);
    };

    const handleShare = () => {
        addPoints(2);
        alert("デザインをシェアして2ポイント獲得しました！");
    };

    const handleSave = () => {
        saveToGallery({
            id: Date.now(),
            url: generatedImage,
            recipe: designRecipe,
            tags: mode === 'hand' ? ["自分の手", selectedSituation].filter(Boolean) : ["インスピレーション", selectedSituation].filter(Boolean)
        });
        alert("マイギャラリーに保存しました！");
    };

    return (
        <div className="pt-24 min-h-screen bg-[#FAFAF9] pb-20">
            <PremiumModal isOpen={showPremiumModal} onClose={() => setShowPremiumModal(false)} />
            <div className="max-w-7xl mx-auto px-4 md:px-8">
                <h1 className="text-3xl md:text-4xl font-serif text-center mb-12 text-[#44403C]">
                    デザインを作成
                </h1>

                <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
                    {/* Left Column: Canvas/Image Area */}
                    <div className="flex flex-col gap-6">
                        {/* Mode Switcher */}
                        <div className="flex gap-2 p-1 bg-pop-sand/50 rounded-full overflow-hidden shadow-inner border border-pop-peach">
                            <button onClick={() => setMode('hand')} className={clsx("flex-1 py-3 rounded-full text-sm font-bold transition flex items-center justify-center gap-2", mode === 'hand' ? "bg-pop-pink text-white shadow-sm transform scale-100" : "text-[#78716C] hover:text-pop-pink bg-transparent hover:bg-white/50")}>
                                <Hand size={16} /> 自分の手から
                            </button>
                            <button onClick={() => setMode('image')} className={clsx("flex-1 py-3 rounded-full text-sm font-bold transition flex items-center justify-center gap-2", mode === 'image' ? "bg-pop-pink text-white shadow-sm transform scale-100" : "text-[#78716C] hover:text-pop-pink bg-transparent hover:bg-white/50")}>
                                <Camera size={16} /> イメージ画像から
                            </button>
                        </div>
                        
                        <div className="bg-white rounded-xl p-6 shadow-sm border border-pop-peach aspect-[3/4] relative overflow-hidden group">
                            {generatedImage ? (
                                <div className="relative w-full h-full">
                                    <img src={generatedImage} alt="Generated" className="w-full h-full object-cover rounded-lg" />
                                    <div className="absolute top-4 right-4 bg-white/90 backdrop-blur px-4 py-1 rounded-full text-xs font-bold text-pop-pink shadow-sm tracking-widest uppercase border border-pop-peach">作成完了 ✨</div>
                                    <button onClick={() => setGeneratedImage(null)} className="absolute top-4 left-4 p-2 bg-black/30 text-white rounded-full hover:bg-black/40 transition">
                                        <X size={18} />
                                    </button>
                                </div>
                            ) : selectedImage ? (
                                <div className="relative w-full h-full">
                                    <img src={selectedImage} alt="Selected" className="w-full h-full object-cover rounded-lg" />
                                    <button onClick={() => setSelectedImage(null)} className="absolute top-4 right-4 bg-black/30 text-white p-2 rounded-full hover:bg-black/40 transition">
                                        <X size={18} />
                                    </button>

                                    {/* AI Suggestion */}
                                    <div className="absolute bottom-6 left-6 right-6 bg-white/95 backdrop-blur-md p-4 rounded-lg shadow-sm border border-pop-peach flex items-start gap-4">
                                        <div className="p-2 bg-pop-sand rounded-full text-pop-pink shrink-0">
                                            <Lightbulb size={18} className={isAnalyzing ? "animate-pulse" : ""} />
                                        </div>
                                        <div>
                                            <p className="text-[10px] font-bold text-pop-pink mb-1 tracking-widest uppercase">AIスタイリストの提案</p>
                                            <p className="text-sm text-[#44403C]">
                                                {isAnalyzing ? "分析中..." : (aiSuggestion || "写真をアップロードすると、おすすめを提案します。")}
                                            </p>
                                        </div>
                                    </div>
                                </div>
                            ) : (
                                <label className="w-full h-full flex flex-col items-center justify-center border border-dashed border-pop-mauve bg-pop-sand/30 rounded-lg cursor-pointer hover:bg-pop-sand/50 transition-colors gap-4">
                                    <div className="w-16 h-16 rounded-full bg-white shadow-sm flex items-center justify-center text-pop-mauve">
                                        <Upload size={24} />
                                    </div>
                                    <span className="font-medium text-pop-mauve text-sm tracking-wide">写真をアップロード</span>
                                    <input type="file" className="hidden" accept="image/*" onChange={handleImageUpload} />
                                </label>
                            )}
                        </div>
                    </div>

                    {/* Right Column: Controls */}
                    <div className="flex flex-col gap-8">
                        <div className="bg-white rounded-xl p-8 shadow-sm border border-pop-peach">
                            <div className="flex items-center justify-between mb-6">
                                <div className="flex items-center gap-3">
                                    <span className="w-6 h-6 rounded-full bg-pop-sand text-pop-pink flex items-center justify-center font-bold text-xs font-serif">1</span>
                                    <h3 className="font-serif text-lg text-[#44403C]">プロンプトを入力</h3>
                                </div>
                                <button onClick={() => setShowTrendModal(!showTrendModal)} className="text-xs text-pop-teal font-bold hover:underline tracking-wide">
                                    トレンドタグを見る
                                </button>
                            </div>

                            {showTrendModal && (
                                <div className="flex flex-wrap gap-2 mb-4 animate-fadeIn">
                                    {trends.map(t => (
                                        <button key={t} onClick={() => setPrompt(prev => prev + (prev ? ' ' : '') + t)} className="px-3 py-1 bg-pop-sand/50 rounded-full text-xs text-pop-mauve hover:bg-pop-peach hover:text-white transition border border-transparent">
                                            # {t}
                                        </button>
                                    ))}
                                </div>
                            )}

                            {/* Situation Tags */}
                            <div className="mb-6">
                                <h4 className="text-xs font-bold text-pop-teal mb-3 flex items-center gap-2"><Tag size={14} /> シチュエーションを選ぶ</h4>
                                <div className="flex flex-wrap gap-2">
                                    {situations.map(s => (
                                        <button key={s} onClick={() => setSelectedSituation(s === selectedSituation ? '' : s)} className={clsx("px-4 py-2 rounded-full text-xs font-bold transition border", selectedSituation === s ? "bg-pop-teal text-white border-pop-teal shadow-md" : "bg-white text-pop-teal border-pop-peach hover:bg-pop-sand")}>
                                            {s}
                                        </button>
                                    ))}
                                </div>
                            </div>

                            <textarea
                                value={prompt}
                                onChange={(e) => setPrompt(e.target.value)}
                                placeholder="例：春っぽいピンクの桜ネイルにして、キラキラさせて"
                                className="w-full p-4 rounded-lg bg-pop-sand/30 border-none focus:ring-1 focus:ring-pop-pink resize-none text-sm min-h-[150px] mb-8 text-[#44403C] placeholder-pop-mauve"
                            />

                            <Button
                                onClick={handleGenerate}
                                disabled={!selectedImage || !prompt || isGenerating}
                                className="w-full py-4 text-sm shadow-none"
                            >
                                {isGenerating ? (
                                    <>
                                        <RefreshCw className="animate-spin mr-2" size={18} />
                                        作成中...
                                    </>
                                ) : (
                                    <>
                                        <Wand2 className="mr-2" size={18} />
                                        デザインを生成
                                    </>
                                )}
                            </Button>
                        </div>

                        {/* Design Recipe Result */}
                        {designRecipe && (
                            <motion.div
                                initial={{ opacity: 0, y: 20 }}
                                animate={{ opacity: 1, y: 0 }}
                                className="bg-pop-sand/30 rounded-sm p-8 shadow-sm border border-pop-peach relative mt-8"
                            >
                                {/* Receipt Style Zigzag Top */}
                                <div className="absolute top-0 left-0 right-0 h-4 bg-repeat-x w-full" style={{ backgroundImage: 'linear-gradient(45deg, transparent 33.333%, #EDD9BE 33.333%, #EDD9BE 66.667%, transparent 66.667%), linear-gradient(-45deg, transparent 33.333%, #EDD9BE 33.333%, #EDD9BE 66.667%, transparent 66.667%)', backgroundSize: '12px 20px', backgroundPosition: '0 -10px', opacity: 0.3 }}></div>

                                <div className="flex items-center gap-3 mb-6 border-b border-dashed border-pop-peach pb-4">
                                    <FileText className="text-pop-pink" size={20} />
                                    <h3 className="font-serif text-lg text-[#44403C]">AI デザインレシピ</h3>
                                </div>
                                <div className="text-[#57534E] leading-relaxed whitespace-pre-wrap font-serif text-sm">
                                    {designRecipe}
                                </div>
                                <div className="mt-8 flex gap-4">
                                    <Button onClick={handleShare} variant="outline" className="flex-1 text-xs py-3">
                                        <Share2 size={16} className="mr-2" />
                                        共有 (+2pt)
                                    </Button>
                                    <Button onClick={handleSave} className="flex-1 text-xs py-3 shadow-md border border-transparent">
                                        マイギャラリーに保存
                                    </Button>
                                </div>
                            </motion.div>
                        )}
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Create;
