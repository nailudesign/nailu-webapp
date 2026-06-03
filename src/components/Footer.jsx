import React from 'react';

const Footer = () => {
    return (
        <footer className="bg-white border-t border-pink-100 pt-16 pb-8">
            <div className="max-w-7xl mx-auto px-4 md:px-8">
                <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-12">
                    <div className="col-span-1 md:col-span-1">
                        <div className="flex items-center gap-2 mb-4">
                            <div className="w-8 h-8 rounded-full bg-gradient-to-br from-rose-400 to-purple-700 flex items-center justify-center text-white text-xs">
                                💅
                            </div>
                            <a href="https://nailu.jp" target="_blank" rel="noopener noreferrer" className="font-bold text-xl text-gray-900 hover:text-pop-pink transition-colors">nailu.jp</a>
                        </div>
                        <p className="text-gray-500 text-sm leading-relaxed">
                            AIが提案する、<br />
                            あなただけの特別なネイルデザイン。<br />
                            指先から世界を変えよう。
                        </p>
                    </div>

                    <div>
                        <h4 className="font-bold text-gray-800 mb-4">サービス</h4>
                        <ul className="space-y-2 text-sm text-gray-500">
                            <li><a href="#" className="hover:text-rose-500">機能一覧</a></li>
                            <li><a href="#" className="hover:text-rose-500">料金プラン</a></li>
                            <li><a href="#" className="hover:text-rose-500">導入事例</a></li>
                        </ul>
                    </div>

                    <div>
                        <h4 className="font-bold text-gray-800 mb-4">サポート</h4>
                        <ul className="space-y-2 text-sm text-gray-500">
                            <li><a href="#" className="hover:text-rose-500">ヘルプセンター</a></li>
                            <li><a href="#" className="hover:text-rose-500">お問い合わせ</a></li>
                            <li><a href="#" className="hover:text-rose-500">利用規約</a></li>
                        </ul>
                    </div>

                    <div>
                        <h4 className="font-bold text-gray-800 mb-4">SNS</h4>
                        <div className="flex gap-4">
                            {/* Social Icons Placeholder */}
                            <div className="w-10 h-10 rounded-full bg-rose-50 flex items-center justify-center text-rose-500 hover:bg-rose-100 cursor-pointer transition">
                                Instagram
                            </div>
                            <div className="w-10 h-10 rounded-full bg-blue-50 flex items-center justify-center text-blue-500 hover:bg-blue-100 cursor-pointer transition">
                                Twitter
                            </div>
                        </div>
                    </div>
                </div>

                <div className="border-t border-gray-100 pt-8 text-center text-xs text-gray-400">
                    &copy; {new Date().getFullYear()} nailu.jp. All rights reserved.
                </div>
            </div>
        </footer>
    );
};

export default Footer;
