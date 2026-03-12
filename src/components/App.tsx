"use client";

import React, { useState } from 'react';
import {
  LayoutDashboard,
  Package,
  Mail,
  BarChart3,
  Users,
  Settings,
  Search,
  Plus,
  Filter,
  MoreVertical,
  MousePointerClick,
  MailOpen,
  MessageSquare,
  Clock,
  ChevronRight,
  Coffee,
  ShoppingBag,
  Zap
} from 'lucide-react';

// --- Types ---
type TabKey = 'dashboard' | 'products' | 'campaigns' | 'analytics' | 'customers';

interface Product {
  id: number;
  type: string;
  name: string;
  customOrder: boolean;
  drinkingStyle: string[];
  pairing: string[];
  price: string;
}

interface Campaign {
  id: number;
  name: string;
  status: string;
  sent: number;
  openRate: number;
  clickRate: number;
}

interface Customer {
  id: number;
  name: string;
  email: string;
  rank: string;
  lastOrder: string;
  tags: string[];
  totalSpent: string;
}

// --- Mock Data ---
const MOCK_PRODUCTS: Product[] = [
  { id: 1, type: 'leaf', name: 'ダージリン・セカンドフラッシュ プレミアム', customOrder: true, drinkingStyle: ['ストレート'], pairing: ['ショートケーキ', 'マカロン'], price: '3,200円' },
  { id: 2, type: 'leaf', name: 'アッサム・CTC 濃厚', customOrder: true, drinkingStyle: ['ミルクティー', 'チャイ'], pairing: ['スコーン', 'クッキー'], price: '1,800円' },
  { id: 3, type: 'item', name: '耐熱ガラス ティーポット 500ml', customOrder: false, drinkingStyle: ['すべて'], pairing: ['すべて'], price: '4,500円' },
  { id: 4, type: 'item', name: 'オリジナル茶葉保存缶（密閉型）', customOrder: true, drinkingStyle: ['-'], pairing: ['-'], price: '1,200円' },
];

const MOCK_CAMPAIGNS: Campaign[] = [
  { id: 1, name: '春のダージリン・ペアリング提案', status: '配信済み', sent: 2450, openRate: 45.2, clickRate: 12.8 },
  { id: 2, name: 'ミルクティー派へ贈るアッサム特大号', status: '配信中', sent: 1200, openRate: 32.1, clickRate: 8.5 },
  { id: 3, name: 'ティーポット買い替えキャンペーン', status: '下書き', sent: 0, openRate: 0, clickRate: 0 },
];

const MOCK_CUSTOMERS: Customer[] = [
  { id: 1, name: '佐藤 健一', email: 'sato@example.com', rank: 'Platinum', lastOrder: '2026-03-01', tags: ['ダージリン', '特注ギフト'], totalSpent: '145,000円' },
  { id: 2, name: '鈴木 美咲', email: 'suzuki@example.com', rank: 'Gold', lastOrder: '2026-02-15', tags: ['ミルクティー', 'スコーン'], totalSpent: '58,000円' },
  { id: 3, name: '高橋 翔太', email: 'takahashi@example.com', rank: 'Silver', lastOrder: '2026-01-20', tags: ['初心者', 'ティーポット'], totalSpent: '12,500円' },
  { id: 4, name: '田中 恵', email: 'tanaka@example.com', rank: 'Gold', lastOrder: '2026-03-05', tags: ['アッサム', '焼き菓子'], totalSpent: '62,000円' },
  { id: 5, name: '伊藤 慎吾', email: 'ito@example.com', rank: 'Bronze', lastOrder: '2025-11-10', tags: ['ギフトのみ'], totalSpent: '4,500円' },
];

// --- Main Component ---
export default function App() {
  const [activeTab, setActiveTab] = useState<TabKey>('dashboard');

  return (
    <div className="flex h-screen bg-stone-50 font-sans text-stone-800">
      {/* Sidebar */}
      <aside className="w-64 bg-stone-900 text-stone-300 flex flex-col">
        <div className="h-16 flex items-center px-6 border-b border-stone-800">
          <Coffee className="w-6 h-6 text-amber-600 mr-2" />
          <span className="text-lg font-bold text-stone-50 tracking-wider">Lochan Tea Japan</span>
        </div>
        <nav className="flex-1 py-6 space-y-1">
          <NavItem icon={<LayoutDashboard size={20} />} label="ダッシュボード" isActive={activeTab === 'dashboard'} onClick={() => setActiveTab('dashboard')} />
          <NavItem icon={<Package size={20} />} label="商品・属性管理" isActive={activeTab === 'products'} onClick={() => setActiveTab('products')} />
          <NavItem icon={<Mail size={20} />} label="キャンペーン配信" isActive={activeTab === 'campaigns'} onClick={() => setActiveTab('campaigns')} />
          <NavItem icon={<BarChart3 size={20} />} label="分析・レポート" isActive={activeTab === 'analytics'} onClick={() => setActiveTab('analytics')} />
          <NavItem icon={<Users size={20} />} label="顧客リスト" isActive={activeTab === 'customers'} onClick={() => setActiveTab('customers')} />
        </nav>
        <div className="p-4 border-t border-stone-800">
          <NavItem icon={<Settings size={20} />} label="設定" isActive={false} onClick={() => {}} />
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 flex flex-col overflow-hidden">
        {/* Header */}
        <header className="h-16 bg-white border-b border-stone-200 flex items-center justify-between px-8">
          <h1 className="text-xl font-semibold text-stone-800">
            {activeTab === 'dashboard' && 'ダッシュボード'}
            {activeTab === 'products' && '商品・属性管理'}
            {activeTab === 'campaigns' && 'キャンペーン・MA配信'}
            {activeTab === 'analytics' && '分析・レポート'}
            {activeTab === 'customers' && '顧客リスト'}
          </h1>
          <div className="flex items-center space-x-4">
            <div className="relative">
              <Search className="w-5 h-5 absolute left-3 top-1/2 transform -translate-y-1/2 text-stone-400" />
              <input type="text" placeholder="検索..." className="pl-10 pr-4 py-2 border border-stone-200 rounded-full text-sm focus:outline-none focus:ring-2 focus:ring-amber-500" />
            </div>
            <div className="w-8 h-8 bg-stone-200 rounded-full flex items-center justify-center">
              <span className="text-sm font-medium text-stone-600">AD</span>
            </div>
          </div>
        </header>

        {/* Scrollable Content Area */}
        <div className="flex-1 overflow-auto p-8">
          {activeTab === 'dashboard' && <DashboardView />}
          {activeTab === 'products' && <ProductsView />}
          {activeTab === 'campaigns' && <CampaignsView />}
          {activeTab === 'analytics' && <AnalyticsView />}
          {activeTab === 'customers' && <CustomersView />}
        </div>
      </main>
    </div>
  );
}

// --- Sub Views ---

function DashboardView() {
  return (
    <div className="space-y-6">
      {/* KPI Cards */}
      <div className="grid grid-cols-4 gap-6">
        <KpiCard title="今月の総配信数" value="12,450" unit="通" trend="+15%" positive />
        <KpiCard title="平均開封率" value="38.4" unit="%" trend="+2.1%" positive />
        <KpiCard title="平均クリック率" value="9.2" unit="%" trend="-0.5%" positive={false} />
        <KpiCard title="お問い合わせ獲得" value="142" unit="件" trend="+12%" positive />
      </div>

      <div className="grid grid-cols-3 gap-6">
        {/* Recent Campaigns */}
        <div className="col-span-2 bg-white rounded-xl shadow-sm border border-stone-200 p-6">
          <div className="flex justify-between items-center mb-6">
            <h2 className="text-lg font-bold">最近のキャンペーン</h2>
            <button className="text-sm text-amber-600 hover:text-amber-700">すべて見る</button>
          </div>
          <table className="w-full text-sm">
            <thead>
              <tr className="text-left text-stone-500 border-b border-stone-100">
                <th className="pb-3 font-medium">キャンペーン名</th>
                <th className="pb-3 font-medium">ステータス</th>
                <th className="pb-3 font-medium text-right">配信数</th>
                <th className="pb-3 font-medium text-right">開封率</th>
              </tr>
            </thead>
            <tbody>
              {MOCK_CAMPAIGNS.map(camp => (
                <tr key={camp.id} className="border-b border-stone-50 last:border-0">
                  <td className="py-4 font-medium text-stone-800">{camp.name}</td>
                  <td className="py-4">
                    <span className={`px-2 py-1 rounded-full text-xs ${
                      camp.status === '配信済み' ? 'bg-green-100 text-green-700' :
                      camp.status === '配信中' ? 'bg-blue-100 text-blue-700' : 'bg-stone-100 text-stone-600'
                    }`}>
                      {camp.status}
                    </span>
                  </td>
                  <td className="py-4 text-right">{camp.sent.toLocaleString()}</td>
                  <td className="py-4 text-right font-semibold">{camp.openRate > 0 ? `${camp.openRate}%` : '-'}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Hot Segments */}
        <div className="col-span-1 bg-white rounded-xl shadow-sm border border-stone-200 p-6">
          <h2 className="text-lg font-bold mb-6">注目顧客セグメント</h2>
          <div className="space-y-4">
            <SegmentCard name="ミルクティー愛好家" count="3,240" tag="ホット" />
            <SegmentCard name="ギフト・特注検討層" count="850" tag="見込み高" />
            <SegmentCard name="ティーポット購入後3ヶ月" count="420" tag="クロスセル" />
          </div>
        </div>
      </div>
    </div>
  );
}

function ProductsView() {
  const [products, setProducts] = useState<Product[]>(MOCK_PRODUCTS);
  const [showForm, setShowForm] = useState(false);
  const [newProduct, setNewProduct] = useState({ name: '', type: 'leaf', drinkingStyle: '', pairing: '', customOrder: 'false', price: '' });

  const handleAddProduct = () => {
    if (!newProduct.name) return;
    const product: Product = {
      id: products.length + 1,
      type: newProduct.type,
      name: newProduct.name,
      customOrder: newProduct.customOrder === 'true',
      drinkingStyle: newProduct.drinkingStyle ? newProduct.drinkingStyle.split(',').map(s => s.trim()) : ['-'],
      pairing: newProduct.pairing ? newProduct.pairing.split(',').map(s => s.trim()) : ['-'],
      price: newProduct.price ? `${newProduct.price}円` : '未設定'
    };
    setProducts([product, ...products]);
    setShowForm(false);
    setNewProduct({ name: '', type: 'leaf', drinkingStyle: '', pairing: '', customOrder: 'false', price: '' });
  };

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <p className="text-stone-500">茶葉および周辺アイテムの属性、ペアリング情報などを管理します。</p>
        <button
          onClick={() => setShowForm(!showForm)}
          className="bg-amber-700 hover:bg-amber-800 text-white px-4 py-2 rounded-md flex items-center text-sm font-medium transition-colors"
        >
          <Plus size={16} className="mr-2" />
          {showForm ? 'キャンセル' : '新規商品登録'}
        </button>
      </div>

      {showForm && (
        <div className="bg-amber-50 rounded-xl shadow-sm border border-amber-200 p-6 animate-in">
          <h3 className="text-lg font-bold mb-4 border-b border-amber-100 pb-4 text-amber-900">新規商品登録</h3>
          <div className="grid grid-cols-2 gap-6">
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-amber-900 mb-1">商品名</label>
                <input type="text" value={newProduct.name} onChange={e => setNewProduct({...newProduct, name: e.target.value})} className="w-full border border-amber-300 rounded-md px-3 py-2 text-sm focus:ring-amber-500 focus:border-amber-500" placeholder="例: 秋摘みダージリン" />
              </div>
              <div className="flex gap-4">
                <div className="flex-1">
                  <label className="block text-sm font-medium text-amber-900 mb-1">カテゴリ</label>
                  <select value={newProduct.type} onChange={e => setNewProduct({...newProduct, type: e.target.value})} className="w-full border border-amber-300 rounded-md px-3 py-2 text-sm focus:ring-amber-500 focus:border-amber-500">
                    <option value="leaf">紅茶茶葉</option>
                    <option value="item">周辺アイテム</option>
                  </select>
                </div>
                <div className="flex-1">
                  <label className="block text-sm font-medium text-amber-900 mb-1">価格（円）</label>
                  <input type="number" value={newProduct.price} onChange={e => setNewProduct({...newProduct, price: e.target.value})} className="w-full border border-amber-300 rounded-md px-3 py-2 text-sm focus:ring-amber-500 focus:border-amber-500" placeholder="2000" />
                </div>
              </div>
            </div>
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-amber-900 mb-1">おすすめの飲み方（カンマ区切り）</label>
                <input type="text" value={newProduct.drinkingStyle} onChange={e => setNewProduct({...newProduct, drinkingStyle: e.target.value})} className="w-full border border-amber-300 rounded-md px-3 py-2 text-sm focus:ring-amber-500 focus:border-amber-500" placeholder="ストレート, ミルクティー" />
              </div>
              <div>
                <label className="block text-sm font-medium text-amber-900 mb-1">ペアリング（カンマ区切り）</label>
                <input type="text" value={newProduct.pairing} onChange={e => setNewProduct({...newProduct, pairing: e.target.value})} className="w-full border border-amber-300 rounded-md px-3 py-2 text-sm focus:ring-amber-500 focus:border-amber-500" placeholder="スコーン, クッキー" />
              </div>
              <div>
                <label className="block text-sm font-medium text-amber-900 mb-1">特注パッケージ対応</label>
                <select value={newProduct.customOrder} onChange={e => setNewProduct({...newProduct, customOrder: e.target.value})} className="w-full border border-amber-300 rounded-md px-3 py-2 text-sm focus:ring-amber-500 focus:border-amber-500">
                  <option value="false">不可</option>
                  <option value="true">対応可能</option>
                </select>
              </div>
            </div>
          </div>
          <div className="mt-6 flex justify-end">
            <button onClick={handleAddProduct} className="bg-amber-700 hover:bg-amber-800 text-white px-6 py-2 rounded-md font-bold shadow-sm transition-all">
              登録する
            </button>
          </div>
        </div>
      )}

      <div className="bg-white rounded-xl shadow-sm border border-stone-200 overflow-hidden">
        <table className="w-full text-sm">
          <thead className="bg-stone-50 border-b border-stone-200 text-stone-600">
            <tr>
              <th className="px-6 py-4 text-left font-medium">商品名・カテゴリ</th>
              <th className="px-6 py-4 text-left font-medium">おすすめの飲み方</th>
              <th className="px-6 py-4 text-left font-medium">ペアリング（食べ物）</th>
              <th className="px-6 py-4 text-center font-medium">特注対応</th>
              <th className="px-6 py-4 text-right font-medium">操作</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-stone-100">
            {products.map(product => (
              <tr key={product.id} className="hover:bg-stone-50/50">
                <td className="px-6 py-4">
                  <div className="flex items-center">
                    {product.type === 'leaf' ? <Coffee className="w-5 h-5 text-amber-700 mr-3" /> : <ShoppingBag className="w-5 h-5 text-stone-500 mr-3" />}
                    <div>
                      <div className="font-medium text-stone-800">{product.name}</div>
                      <div className="text-xs text-stone-500 mt-1">{product.type === 'leaf' ? '紅茶茶葉' : '周辺アイテム'}</div>
                    </div>
                  </div>
                </td>
                <td className="px-6 py-4">
                  <div className="flex flex-wrap gap-1">
                    {product.drinkingStyle.map(style => (
                      <span key={style} className="px-2 py-1 bg-amber-50 text-amber-800 rounded text-xs">{style}</span>
                    ))}
                  </div>
                </td>
                <td className="px-6 py-4">
                  <div className="flex flex-wrap gap-1">
                    {product.pairing.map(pair => (
                      <span key={pair} className="px-2 py-1 bg-stone-100 text-stone-700 rounded text-xs">{pair}</span>
                    ))}
                  </div>
                </td>
                <td className="px-6 py-4 text-center">
                  {product.customOrder ?
                    <span className="inline-block w-2 h-2 rounded-full bg-green-500" title="対応可能"></span> :
                    <span className="inline-block w-2 h-2 rounded-full bg-stone-300" title="不可"></span>
                  }
                </td>
                <td className="px-6 py-4 text-right">
                  <button className="text-stone-400 hover:text-amber-700 p-1">
                    <MoreVertical size={18} />
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Form Mockup Area */}
      {!showForm && (
        <div className="mt-8 bg-white rounded-xl shadow-sm border border-stone-200 p-6">
          <h3 className="text-lg font-bold mb-4 border-b border-stone-100 pb-4">商品属性 詳細設定デモ（ダージリン・セカンドフラッシュ）</h3>
          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-stone-700 mb-1">おすすめの飲み方</label>
              <input type="text" defaultValue="ストレート, 水出し" className="w-full border border-stone-300 rounded-md px-3 py-2 text-sm focus:ring-amber-500 focus:border-amber-500" readOnly/>
              <p className="text-xs text-stone-500 mt-1">※顧客の好みに合わせた配信セグメントに使用されます</p>
            </div>
            <div>
              <label className="block text-sm font-medium text-stone-700 mb-1">相性の良い食べ物（ペアリング）</label>
              <input type="text" defaultValue="ショートケーキ, マカロン, フルーツタルト" className="w-full border border-stone-300 rounded-md px-3 py-2 text-sm focus:ring-amber-500 focus:border-amber-500" readOnly/>
            </div>
          </div>
          <div className="space-y-4">
             <div>
              <label className="block text-sm font-medium text-stone-700 mb-1">特注パッケージ対応</label>
              <select className="w-full border border-stone-300 rounded-md px-3 py-2 text-sm focus:ring-amber-500 focus:border-amber-500" defaultValue="対応可能（名入れ、ギフト包装）">
                <option>対応可能（名入れ、ギフト包装）</option>
                <option>不可</option>
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium text-stone-700 mb-1">併せ買い推奨アイテム</label>
              <input type="text" defaultValue="オリジナル茶葉保存缶" className="w-full border border-stone-300 rounded-md px-3 py-2 text-sm bg-stone-50" readOnly/>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

function CampaignsView() {
  const [selectedProduct, setSelectedProduct] = useState('');

  return (
    <div className="space-y-6 max-w-5xl mx-auto">
      <div className="bg-white rounded-xl shadow-sm border border-stone-200 p-8">
        <div className="flex items-center mb-6">
          <Zap className="w-6 h-6 text-amber-500 mr-2" />
          <h2 className="text-xl font-bold">スマート・キャンペーン作成</h2>
        </div>

        <div className="space-y-8">
          {/* Step 1 */}
          <div>
            <h3 className="text-sm font-bold text-stone-500 mb-3 flex items-center">
              <span className="w-6 h-6 rounded-full bg-stone-100 text-stone-600 flex items-center justify-center mr-2 text-xs">1</span>
              フックとなる商品・アイテムを選択
            </h3>
            <select
              className="w-full max-w-md border border-stone-300 rounded-md px-4 py-3 text-stone-800 focus:ring-2 focus:ring-amber-500 focus:border-amber-500"
              value={selectedProduct}
              onChange={(e) => setSelectedProduct(e.target.value)}
            >
              <option value="">商品を選択してください...</option>
              <option value="assam">アッサム・CTC 濃厚 (茶葉)</option>
              <option value="teapot">耐熱ガラス ティーポット 500ml (アイテム)</option>
            </select>
          </div>

          {/* Step 2 (Auto Segment) */}
          {selectedProduct && (
            <div className="p-6 bg-amber-50/50 rounded-lg border border-amber-100 animate-in">
              <h3 className="text-sm font-bold text-amber-800 mb-3 flex items-center">
                <span className="w-6 h-6 rounded-full bg-amber-200 text-amber-800 flex items-center justify-center mr-2 text-xs">2</span>
                AI推奨 最適配信セグメント
              </h3>

              {selectedProduct === 'assam' ? (
                <div className="space-y-4">
                  <p className="text-sm text-stone-600">「アッサム・CTC」の属性（ミルクティー推奨、ペアリング：スコーン）から、以下の顧客を抽出しました。</p>
                  <div className="flex gap-4">
                    <div className="bg-white p-4 rounded border border-stone-200 flex-1 shadow-sm">
                      <div className="text-xs text-stone-500 mb-1">抽出条件 A</div>
                      <div className="font-bold text-stone-800">過去に「ミルクティー向け茶葉」を購入</div>
                      <div className="text-2xl font-black text-amber-700 mt-2">1,240 <span className="text-sm font-normal text-stone-500">名</span></div>
                    </div>
                    <div className="bg-white p-4 rounded border border-stone-200 flex-1 shadow-sm">
                      <div className="text-xs text-stone-500 mb-1">抽出条件 B</div>
                      <div className="font-bold text-stone-800">サイト内で「スコーン・焼き菓子」の記事を閲覧</div>
                      <div className="text-2xl font-black text-amber-700 mt-2">856 <span className="text-sm font-normal text-stone-500">名</span></div>
                    </div>
                  </div>
                  <div className="flex items-center text-sm font-medium text-stone-700 bg-white p-3 rounded border border-stone-200">
                    <Filter size={16} className="mr-2 text-stone-400" />
                    合計配信予定リスト: <span className="ml-2 text-lg font-bold">1,890 名</span> (重複排除済)
                  </div>
                </div>
              ) : (
                <div className="space-y-4">
                  <p className="text-sm text-stone-600">「ティーポット」の特性から、以下の顧客を抽出しました。</p>
                  <div className="flex gap-4">
                    <div className="bg-white p-4 rounded border border-stone-200 flex-1 shadow-sm">
                      <div className="text-xs text-stone-500 mb-1">抽出条件</div>
                      <div className="font-bold text-stone-800">茶葉を定期購入しているが、器具の購入履歴がない</div>
                      <div className="text-2xl font-black text-amber-700 mt-2">420 <span className="text-sm font-normal text-stone-500">名</span></div>
                    </div>
                  </div>
                </div>
              )}
            </div>
          )}

          {/* Step 3 */}
          <div className={`transition-opacity duration-300 ${selectedProduct ? 'opacity-100' : 'opacity-50 pointer-events-none'}`}>
             <h3 className="text-sm font-bold text-stone-500 mb-3 flex items-center">
              <span className="w-6 h-6 rounded-full bg-stone-100 text-stone-600 flex items-center justify-center mr-2 text-xs">3</span>
              メールコンテンツ作成
            </h3>
            <div className="border border-stone-200 rounded-md p-1 bg-stone-50">
              <div className="bg-white p-4 h-48 rounded text-stone-400 text-sm flex items-center justify-center border border-dashed border-stone-300">
                メールエディタ（ここにリッチテキストエディタやテンプレート選択が表示されます）
              </div>
            </div>
            <div className="mt-6 flex justify-end">
              <button className="bg-amber-700 hover:bg-amber-800 text-white px-8 py-3 rounded-md font-bold shadow-sm transition-all flex items-center">
                配信設定へ進む
                <ChevronRight size={18} className="ml-2" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function AnalyticsView() {
  return (
    <div className="space-y-6">
      {/* Target Campaign Selector */}
      <div className="bg-white p-4 rounded-xl shadow-sm border border-stone-200 flex items-center justify-between">
        <div>
          <span className="text-sm text-stone-500 block mb-1">分析対象キャンペーン</span>
          <select className="font-bold text-lg bg-transparent border-none focus:ring-0 p-0 pr-8 cursor-pointer" defaultValue="春のダージリン・ペアリング提案">
            <option>春のダージリン・ペアリング提案</option>
            <option>ミルクティー派へ贈るアッサム特大号</option>
          </select>
        </div>
        <div className="text-right">
          <span className="text-sm text-stone-500 block mb-1">配信日</span>
          <span className="font-medium">2026年3月10日</span>
        </div>
      </div>

      <div className="grid grid-cols-4 gap-4">
        <AnalyticsStat icon={<MailOpen />} label="開封率" value="45.2%" sub="1,107 / 2,450" />
        <AnalyticsStat icon={<MousePointerClick />} label="クリック率" value="12.8%" sub="313クリック" />
        <AnalyticsStat icon={<MessageSquare />} label="お問い合わせ率" value="2.1%" sub="51件 (特注相談含む)" />
        <AnalyticsStat icon={<ShoppingBag />} label="CV（購入）率" value="4.5%" sub="110件受注" />
      </div>

      <div className="grid grid-cols-2 gap-6 mt-6">
        {/* Site Behavior tracking */}
        <div className="bg-white p-6 rounded-xl shadow-sm border border-stone-200">
          <div className="flex items-center mb-6">
            <Clock className="w-5 h-5 text-stone-400 mr-2" />
            <h3 className="font-bold text-lg">リンク先サイト セクション別滞在時間</h3>
          </div>
          <p className="text-sm text-stone-500 mb-6">ユーザーがランディングページのどの部分を最も長く閲覧したかを示します。</p>

          <div className="space-y-5">
            <TimeBar label="1. ファーストビュー（商品画像）" time="12秒" percentage={30} color="bg-stone-300" />
            <TimeBar label="2. 商品のこだわり・特長" time="45秒" percentage={85} color="bg-amber-500" />
            <TimeBar label="3. おすすめペアリング提案" time="38秒" percentage={70} color="bg-amber-400" />
            <TimeBar label="4. 特注パッケージのご案内" time="25秒" percentage={45} color="bg-amber-300" />
            <TimeBar label="5. 購入フォーム・価格" time="18秒" percentage={35} color="bg-stone-300" />
          </div>
          <div className="mt-6 pt-4 border-t border-stone-100 text-sm text-stone-600">
             <strong>分析インサイト:</strong> 「商品のこだわり」と「ペアリング提案」セクションが深く読まれています。次回のメール文面でもペアリングの画像を目立たせることでクリック率向上が見込めます。
          </div>
        </div>

        {/* Heatmap/Click map mockup */}
        <div className="bg-white p-6 rounded-xl shadow-sm border border-stone-200">
          <h3 className="font-bold text-lg mb-6">メール内リンク クリック分布</h3>
          <div className="relative border border-stone-200 rounded bg-stone-50 p-4 h-[300px] flex flex-col items-center justify-center space-y-4">
            <div className="w-3/4 h-12 bg-white border border-stone-300 rounded flex items-center justify-center text-xs text-stone-400 relative">
               メインバナー画像
               <span className="absolute -top-2 -right-2 bg-red-500 text-white text-[10px] font-bold px-2 py-1 rounded-full shadow">42%</span>
            </div>
            <div className="w-3/4 h-8 bg-white border border-stone-300 rounded flex items-center justify-center text-xs text-stone-400 relative">
               テキストリンク（詳細はこちら）
               <span className="absolute -top-2 -right-2 bg-orange-500 text-white text-[10px] font-bold px-2 py-1 rounded-full shadow">18%</span>
            </div>
             <div className="w-1/2 h-10 bg-stone-800 text-stone-100 rounded flex items-center justify-center text-xs relative">
               購入ページへ（ボタン）
               <span className="absolute -top-2 -right-2 bg-red-600 text-white text-[10px] font-bold px-2 py-1 rounded-full shadow">35%</span>
            </div>
             <div className="w-3/4 h-8 bg-white border border-stone-300 rounded flex items-center justify-center text-xs text-stone-400 relative">
               特注のお問い合わせ窓口
               <span className="absolute -top-2 -right-2 bg-stone-500 text-white text-[10px] font-bold px-2 py-1 rounded-full shadow">5%</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function CustomersView() {
  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <p className="text-stone-500">登録されている顧客リストと、それぞれの購買データ・嗜好タグを確認できます。</p>
        <button className="bg-stone-200 hover:bg-stone-300 text-stone-700 px-4 py-2 rounded-md flex items-center text-sm font-medium transition-colors">
          <Filter size={16} className="mr-2" />
          絞り込み
        </button>
      </div>

      <div className="bg-white rounded-xl shadow-sm border border-stone-200 overflow-hidden">
        <table className="w-full text-sm">
          <thead className="bg-stone-50 border-b border-stone-200 text-stone-600">
            <tr>
              <th className="px-6 py-4 text-left font-medium">顧客名 / Email</th>
              <th className="px-6 py-4 text-left font-medium">ランク</th>
              <th className="px-6 py-4 text-left font-medium">累計購入額</th>
              <th className="px-6 py-4 text-left font-medium">最終購入日</th>
              <th className="px-6 py-4 text-left font-medium">嗜好・行動タグ</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-stone-100">
            {MOCK_CUSTOMERS.map(customer => (
              <tr key={customer.id} className="hover:bg-stone-50/50 cursor-pointer">
                <td className="px-6 py-4">
                  <div className="font-medium text-stone-800">{customer.name}</div>
                  <div className="text-xs text-stone-500 mt-1">{customer.email}</div>
                </td>
                <td className="px-6 py-4">
                  <span className={`px-2 py-1 rounded-full text-xs font-bold ${
                    customer.rank === 'Platinum' ? 'bg-slate-200 text-slate-800' :
                    customer.rank === 'Gold' ? 'bg-yellow-100 text-yellow-800' :
                    customer.rank === 'Silver' ? 'bg-stone-200 text-stone-700' :
                    'bg-orange-100 text-orange-800'
                  }`}>
                    {customer.rank}
                  </span>
                </td>
                <td className="px-6 py-4 text-stone-700">{customer.totalSpent}</td>
                <td className="px-6 py-4 text-stone-700">{customer.lastOrder}</td>
                <td className="px-6 py-4">
                  <div className="flex flex-wrap gap-1">
                    {customer.tags.map(tag => (
                      <span key={tag} className="px-2 py-1 bg-amber-50 text-amber-800 rounded text-xs">{tag}</span>
                    ))}
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

// --- UI Components ---

function NavItem({ icon, label, isActive, onClick }: { icon: React.ReactNode; label: string; isActive: boolean; onClick: () => void }) {
  return (
    <button
      onClick={onClick}
      className={`w-full flex items-center px-6 py-3 text-sm transition-colors ${
        isActive
          ? 'bg-amber-900/40 text-amber-400 border-r-4 border-amber-500 font-medium'
          : 'text-stone-400 hover:bg-stone-800 hover:text-stone-200'
      }`}
    >
      <span className="mr-3">{icon}</span>
      {label}
    </button>
  );
}

function KpiCard({ title, value, unit, trend, positive }: { title: string; value: string; unit: string; trend: string; positive: boolean }) {
  return (
    <div className="bg-white p-6 rounded-xl shadow-sm border border-stone-200">
      <h3 className="text-sm font-medium text-stone-500 mb-2">{title}</h3>
      <div className="flex items-baseline">
        <span className="text-3xl font-black text-stone-800">{value}</span>
        <span className="text-stone-500 ml-1 font-medium">{unit}</span>
      </div>
      <div className={`text-sm mt-2 font-medium ${positive ? 'text-green-600' : 'text-red-500'}`}>
        {trend} <span className="text-stone-400 font-normal text-xs ml-1">前月比</span>
      </div>
    </div>
  );
}

function SegmentCard({ name, count, tag }: { name: string; count: string; tag: string }) {
  return (
    <div className="flex items-center justify-between p-3 border border-stone-100 rounded-lg hover:bg-stone-50 transition-colors cursor-pointer">
      <div>
        <div className="font-bold text-stone-800 text-sm">{name}</div>
        <div className="text-xs text-stone-500 mt-1">{count} 名</div>
      </div>
      <span className="px-2 py-1 bg-amber-100 text-amber-800 text-[10px] font-bold rounded">
        {tag}
      </span>
    </div>
  );
}

function AnalyticsStat({ icon, label, value, sub }: { icon: React.ReactNode; label: string; value: string; sub: string }) {
  return (
    <div className="bg-white p-5 rounded-xl shadow-sm border border-stone-200 flex flex-col items-center justify-center text-center">
      <div className="w-10 h-10 rounded-full bg-stone-50 flex items-center justify-center text-amber-700 mb-3">
        {icon}
      </div>
      <div className="text-stone-500 text-sm mb-1">{label}</div>
      <div className="text-2xl font-black text-stone-800 mb-1">{value}</div>
      <div className="text-xs text-stone-400">{sub}</div>
    </div>
  );
}

function TimeBar({ label, time, percentage, color }: { label: string; time: string; percentage: number; color: string }) {
  return (
    <div>
      <div className="flex justify-between text-sm mb-1">
        <span className="font-medium text-stone-700">{label}</span>
        <span className="font-bold text-stone-800">{time}</span>
      </div>
      <div className="w-full h-3 bg-stone-100 rounded-full overflow-hidden">
        <div className={`h-full ${color} rounded-full transition-all duration-1000`} style={{ width: `${percentage}%` }}></div>
      </div>
    </div>
  );
}
