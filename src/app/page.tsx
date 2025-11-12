"use client"

import { useState, useEffect } from "react"
import { Search, TrendingUp, Shield, Star, Eye, Users, Crown, Zap, CheckCircle, ArrowRight, BarChart3, Globe, Award, Sparkles, ChevronDown, Info, TrendingDown, Clock, DollarSign, Package, Truck, CreditCard, Lock, BadgeCheck, AlertCircle, X } from "lucide-react"

export default function Home() {
  const [searchQuery, setSearchQuery] = useState("")
  const [targetPrice, setTargetPrice] = useState("")
  const [isAnalyzing, setIsAnalyzing] = useState(false)
  const [showResults, setShowResults] = useState(false)
  const [analysisProgress, setAnalysisProgress] = useState(0)
  const [selectedStore, setSelectedStore] = useState<number | null>(null)
  const [showTooltip, setShowTooltip] = useState<string | null>(null)
  const [priceHistory, setPriceHistory] = useState<number[]>([])
  const [showComparison, setShowComparison] = useState(false)
  const [rotation3D, setRotation3D] = useState(0)
  const [selectedPlan, setSelectedPlan] = useState<number | null>(1)
  const [showNotification, setShowNotification] = useState(false)

  useEffect(() => {
    if (isAnalyzing) {
      const interval = setInterval(() => {
        setAnalysisProgress(prev => {
          if (prev >= 100) {
            clearInterval(interval)
            return 100
          }
          return prev + 2
        })
      }, 50)
      return () => clearInterval(interval)
    }
  }, [isAnalyzing])

  useEffect(() => {
    const interval = setInterval(() => {
      setRotation3D(prev => (prev + 1) % 360)
    }, 50)
    return () => clearInterval(interval)
  }, [])

  const handleAnalyze = () => {
    if (!searchQuery || !targetPrice) return
    
    setIsAnalyzing(true)
    setAnalysisProgress(0)
    setPriceHistory([1450, 1380, 1420, 1350, 1299, 1199])
    
    setTimeout(() => {
      setIsAnalyzing(false)
      setShowResults(true)
      setShowNotification(true)
      setTimeout(() => setShowNotification(false), 5000)
    }, 3000)
  }

  const stores = [
    { 
      name: "Magazine Luiza", 
      price: 1199, 
      originalPrice: 1540,
      discount: 22, 
      rating: 4.8, 
      reviews: 3847,
      verified: true,
      deliveryDays: 2,
      freeShipping: true,
      installments: 12,
      cashback: 5,
      stock: 47,
      badge: "Melhor Oferta"
    },
    { 
      name: "Amazon", 
      price: 1299, 
      originalPrice: 1530,
      discount: 15, 
      rating: 4.7, 
      reviews: 5234,
      verified: true,
      deliveryDays: 1,
      freeShipping: true,
      installments: 10,
      cashback: 3,
      stock: 128,
      badge: "Entrega Rápida"
    },
    { 
      name: "Mercado Livre", 
      price: 1350, 
      originalPrice: 1540,
      discount: 12, 
      rating: 4.6, 
      reviews: 2156,
      verified: true,
      deliveryDays: 3,
      freeShipping: true,
      installments: 12,
      cashback: 2,
      stock: 89,
      badge: "Mais Vendido"
    },
    { 
      name: "Casas Bahia", 
      price: 1450, 
      originalPrice: 1540,
      discount: 6, 
      rating: 4.5, 
      reviews: 1923,
      verified: true,
      deliveryDays: 4,
      freeShipping: false,
      installments: 15,
      cashback: 1,
      stock: 34,
      badge: null
    }
  ]

  const celebrities = [
    { name: "Anitta", product: "iPhone 15 Pro", image: "🎤", followers: "63M", verified: true },
    { name: "Neymar Jr.", product: "iPhone 15 Pro", image: "⚽", followers: "215M", verified: true },
    { name: "Whindersson", product: "iPhone 15 Pro", image: "🎭", followers: "44M", verified: true },
    { name: "Juliette", product: "iPhone 15 Pro", image: "👑", followers: "32M", verified: true }
  ]

  const alternatives = [
    { name: "iPhone 15 Pro Max", price: 1899, difference: "+58%", popular: true },
    { name: "iPhone 14 Pro", price: 999, difference: "-17%", popular: false },
    { name: "Samsung S24 Ultra", price: 1299, difference: "+8%", popular: true },
    { name: "iPhone 15", price: 899, difference: "-25%", popular: false }
  ]

  const features = [
    { icon: TrendingUp, title: "Análise Preditiva", desc: "IA prevê quedas de preço com 94% de precisão", color: "from-cyan-500 to-blue-600" },
    { icon: Shield, title: "100% Seguro", desc: "Todas as lojas verificadas e certificadas", color: "from-green-500 to-emerald-600" },
    { icon: Users, title: "Comunidade Elite", desc: "Mais de 847 mil compradores inteligentes", color: "from-purple-500 to-pink-600" },
    { icon: Zap, title: "Análise Instantânea", desc: "Resultados em menos de 3 segundos", color: "from-yellow-500 to-orange-600" },
    { icon: Award, title: "Garantia Premium", desc: "Proteção total em todas as compras", color: "from-red-500 to-rose-600" },
    { icon: DollarSign, title: "Cashback Garantido", desc: "Até 5% de volta em todas as compras", color: "from-indigo-500 to-violet-600" }
  ]

  const plans = [
    {
      name: "Smart",
      price: 29,
      popular: false,
      color: "blue",
      features: [
        "Análises ilimitadas",
        "Alertas de preço",
        "Histórico de 30 dias",
        "Comparação de lojas",
        "Suporte por email"
      ],
      savings: "Economize até R$ 500/mês"
    },
    {
      name: "Elite",
      price: 79,
      popular: true,
      color: "yellow",
      features: [
        "Tudo do Smart +",
        "Cashback de 3%",
        "Acesso VIP a ofertas",
        "Suporte prioritário",
        "Análise preditiva avançada",
        "Histórico ilimitado"
      ],
      savings: "Economize até R$ 2.000/mês"
    },
    {
      name: "Master",
      price: 149,
      popular: false,
      color: "purple",
      features: [
        "Tudo do Elite +",
        "Cashback de 5%",
        "Consultor pessoal",
        "Acesso antecipado",
        "Negociação exclusiva",
        "Garantia estendida"
      ],
      savings: "Economize até R$ 5.000/mês"
    }
  ]

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-blue-900 to-slate-900 relative overflow-hidden">
      {/* Animated Background */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute w-96 h-96 bg-blue-500/10 rounded-full blur-3xl -top-48 -left-48 animate-pulse"></div>
        <div className="absolute w-96 h-96 bg-purple-500/10 rounded-full blur-3xl -bottom-48 -right-48 animate-pulse" style={{animationDelay: '1s'}}></div>
        <div className="absolute w-96 h-96 bg-yellow-500/10 rounded-full blur-3xl top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 animate-pulse" style={{animationDelay: '2s'}}></div>
      </div>

      {/* Success Notification */}
      {showNotification && (
        <div className="fixed top-4 right-4 z-50 animate-slide-in-right">
          <div className="bg-gradient-to-r from-green-500 to-emerald-600 text-white px-6 py-4 rounded-xl shadow-2xl flex items-center gap-3 border border-green-400/30">
            <CheckCircle className="w-6 h-6" />
            <div>
              <div className="font-bold">Análise Concluída!</div>
              <div className="text-sm text-green-100">Encontramos a melhor oferta para você</div>
            </div>
            <button onClick={() => setShowNotification(false)} className="ml-4">
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>
      )}

      {/* Header Premium */}
      <header className="border-b border-blue-800/30 bg-black/20 backdrop-blur-md sticky top-0 z-40 transition-all">
        <div className="max-w-7xl mx-auto px-4 py-4 flex items-center justify-between">
          <div className="flex items-center gap-3 group cursor-pointer">
            <div className="w-10 h-10 bg-gradient-to-r from-yellow-400 to-orange-500 rounded-lg flex items-center justify-center group-hover:scale-110 transition-transform">
              <Crown className="w-6 h-6 text-black" />
            </div>
            <div>
              <h1 className="text-2xl font-bold text-white group-hover:text-yellow-400 transition-colors">SmartBuy Elite</h1>
              <p className="text-xs text-blue-300">Tecnologia Exclusiva de Análise</p>
            </div>
          </div>
          <div className="flex items-center gap-4">
            <div className="flex items-center gap-2 text-yellow-400 bg-yellow-400/10 px-4 py-2 rounded-lg border border-yellow-400/20 hover:bg-yellow-400/20 transition-all cursor-pointer">
              <Shield className="w-4 h-4" />
              <span className="text-sm font-medium">100% Verificado</span>
            </div>
            <button className="bg-gradient-to-r from-yellow-400 to-orange-500 text-black px-6 py-2 rounded-lg font-semibold hover:shadow-2xl hover:scale-105 transition-all">
              Plano Elite
            </button>
          </div>
        </div>
      </header>

      <div className="max-w-7xl mx-auto px-4 py-8 relative z-10">
        {/* Hero Section */}
        <div className="text-center mb-12">
          <div className="inline-block mb-4">
            <div className="bg-gradient-to-r from-yellow-400/20 to-orange-500/20 border border-yellow-400/30 rounded-full px-6 py-2 text-yellow-400 font-medium text-sm animate-pulse">
              🔥 Mais de 847 mil usuários economizando agora
            </div>
          </div>
          <h2 className="text-5xl md:text-6xl font-bold text-white mb-4 animate-fade-in">
            Controle <span className="text-transparent bg-clip-text bg-gradient-to-r from-yellow-400 to-orange-500 animate-gradient">Absoluto</span> da Sua Compra
          </h2>
          <p className="text-xl text-blue-200 mb-8 max-w-3xl mx-auto">
            Análise inteligente em segundos. Decisões estratégicas. Vantagens exclusivas. 
            Você não é um comprador comum — você é um <span className="text-yellow-400 font-semibold">investidor inteligente</span>.
          </p>
          
          {/* Search Section */}
          <div className="bg-black/30 backdrop-blur-md rounded-2xl p-8 border border-blue-800/30 max-w-4xl mx-auto shadow-2xl hover:border-blue-700/50 transition-all">
            <div className="grid md:grid-cols-2 gap-6 mb-6">
              <div className="group">
                <label className="block text-blue-200 text-sm font-medium mb-2 flex items-center gap-2">
                  Produto Desejado
                  <div className="relative">
                    <Info 
                      className="w-4 h-4 text-blue-400 cursor-help" 
                      onMouseEnter={() => setShowTooltip('product')}
                      onMouseLeave={() => setShowTooltip(null)}
                    />
                    {showTooltip === 'product' && (
                      <div className="absolute left-6 top-0 bg-slate-800 text-white text-xs rounded-lg p-3 w-48 shadow-xl z-50 border border-slate-700">
                        Digite o nome do produto que você deseja comprar. Nossa IA encontrará as melhores ofertas.
                      </div>
                    )}
                  </div>
                </label>
                <div className="relative">
                  <Search className="absolute left-3 top-3 w-5 h-5 text-blue-400 group-hover:text-yellow-400 transition-colors" />
                  <input
                    type="text"
                    placeholder="Ex: iPhone 15 Pro, MacBook Air M3..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className="w-full pl-10 pr-4 py-3 bg-slate-800/50 border border-blue-700/50 rounded-lg text-white placeholder-blue-300 focus:border-yellow-400 focus:ring-2 focus:ring-yellow-400/20 transition-all hover:bg-slate-800/70"
                  />
                </div>
              </div>
              <div className="group">
                <label className="block text-blue-200 text-sm font-medium mb-2 flex items-center gap-2">
                  Preço Ideal (R$)
                  <div className="relative">
                    <Info 
                      className="w-4 h-4 text-blue-400 cursor-help"
                      onMouseEnter={() => setShowTooltip('price')}
                      onMouseLeave={() => setShowTooltip(null)}
                    />
                    {showTooltip === 'price' && (
                      <div className="absolute left-6 top-0 bg-slate-800 text-white text-xs rounded-lg p-3 w-48 shadow-xl z-50 border border-slate-700">
                        Defina quanto você quer pagar. Vamos encontrar ofertas próximas ou melhores.
                      </div>
                    )}
                  </div>
                </label>
                <div className="relative">
                  <DollarSign className="absolute left-3 top-3 w-5 h-5 text-blue-400 group-hover:text-yellow-400 transition-colors" />
                  <input
                    type="number"
                    placeholder="1500"
                    value={targetPrice}
                    onChange={(e) => setTargetPrice(e.target.value)}
                    className="w-full pl-10 pr-4 py-3 bg-slate-800/50 border border-blue-700/50 rounded-lg text-white placeholder-blue-300 focus:border-yellow-400 focus:ring-2 focus:ring-yellow-400/20 transition-all hover:bg-slate-800/70"
                  />
                </div>
              </div>
            </div>
            
            <button
              onClick={handleAnalyze}
              disabled={!searchQuery || !targetPrice || isAnalyzing}
              className="w-full bg-gradient-to-r from-yellow-400 to-orange-500 text-black py-4 rounded-lg font-bold text-lg hover:shadow-2xl hover:scale-105 transition-all disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:scale-100 flex items-center justify-center gap-2 relative overflow-hidden group"
            >
              <div className="absolute inset-0 bg-gradient-to-r from-yellow-300 to-orange-400 opacity-0 group-hover:opacity-100 transition-opacity"></div>
              <span className="relative z-10 flex items-center gap-2">
                {isAnalyzing ? (
                  <>
                    <div className="animate-spin rounded-full h-5 w-5 border-2 border-black border-t-transparent"></div>
                    Analisando Mercado... {analysisProgress}%
                  </>
                ) : (
                  <>
                    <Zap className="w-5 h-5" />
                    Análise Inteligente Instantânea
                    <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                  </>
                )}
              </span>
            </button>

            {/* Progress Bar */}
            {isAnalyzing && (
              <div className="mt-4">
                <div className="w-full bg-slate-800 rounded-full h-2 overflow-hidden">
                  <div 
                    className="h-full bg-gradient-to-r from-yellow-400 to-orange-500 transition-all duration-300 ease-out"
                    style={{ width: `${analysisProgress}%` }}
                  ></div>
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Loading Analysis */}
        {isAnalyzing && (
          <div className="bg-black/30 backdrop-blur-md rounded-2xl p-8 border border-blue-800/30 mb-8 animate-fade-in">
            <div className="text-center">
              <div className="flex items-center justify-center gap-4 mb-6">
                <div className="w-3 h-3 bg-yellow-400 rounded-full animate-bounce"></div>
                <div className="w-3 h-3 bg-orange-400 rounded-full animate-bounce" style={{animationDelay: '0.2s'}}></div>
                <div className="w-3 h-3 bg-yellow-400 rounded-full animate-bounce" style={{animationDelay: '0.4s'}}></div>
              </div>
              <h3 className="text-2xl font-bold text-white mb-4">Processando com Tecnologia Exclusiva</h3>
              <div className="space-y-3 text-blue-200">
                <div className="flex items-center justify-center gap-3 opacity-0 animate-fade-in" style={{animationDelay: '0.2s'}}>
                  <CheckCircle className="w-5 h-5 text-green-400" />
                  <p>Escaneando 2.847 lojas verificadas</p>
                </div>
                <div className="flex items-center justify-center gap-3 opacity-0 animate-fade-in" style={{animationDelay: '0.4s'}}>
                  <CheckCircle className="w-5 h-5 text-green-400" />
                  <p>Analisando 15.392 variações do produto</p>
                </div>
                <div className="flex items-center justify-center gap-3 opacity-0 animate-fade-in" style={{animationDelay: '0.6s'}}>
                  <CheckCircle className="w-5 h-5 text-green-400" />
                  <p>Verificando 47.283 avaliações reais de usuários</p>
                </div>
                <div className="flex items-center justify-center gap-3 opacity-0 animate-fade-in" style={{animationDelay: '0.8s'}}>
                  <CheckCircle className="w-5 h-5 text-green-400" />
                  <p>Consultando banco de dados de celebridades</p>
                </div>
                <div className="flex items-center justify-center gap-3 opacity-0 animate-fade-in" style={{animationDelay: '1s'}}>
                  <CheckCircle className="w-5 h-5 text-green-400" />
                  <p>Gerando visualização 3D personalizada</p>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Results */}
        {showResults && (
          <div className="space-y-8 animate-fade-in">
            {/* Market Overview */}
            <div className="bg-black/30 backdrop-blur-md rounded-2xl p-8 border border-blue-800/30 hover:border-blue-700/50 transition-all">
              <div className="flex items-center justify-between mb-6">
                <div className="flex items-center gap-3">
                  <BarChart3 className="w-6 h-6 text-yellow-400" />
                  <h3 className="text-2xl font-bold text-white">Análise Completa do Mercado</h3>
                  <span className="bg-green-500/20 text-green-400 px-3 py-1 rounded-full text-sm font-medium animate-pulse">
                    Oportunidade Identificada
                  </span>
                </div>
                <button 
                  onClick={() => setShowComparison(!showComparison)}
                  className="flex items-center gap-2 text-blue-400 hover:text-yellow-400 transition-colors"
                >
                  <span className="text-sm font-medium">Ver Comparação Detalhada</span>
                  <ChevronDown className={`w-4 h-4 transition-transform ${showComparison ? 'rotate-180' : ''}`} />
                </button>
              </div>
              
              <div className="grid md:grid-cols-4 gap-6 mb-8">
                <div className="bg-gradient-to-br from-green-500/20 to-emerald-600/20 p-6 rounded-xl border border-green-500/30 hover:scale-105 transition-transform cursor-pointer group">
                  <div className="text-3xl font-bold text-green-400 mb-2 group-hover:scale-110 transition-transform">R$ 1.199</div>
                  <div className="text-green-200 text-sm">Melhor Preço Encontrado</div>
                  <div className="text-xs text-green-300 mt-1 flex items-center gap-1">
                    <TrendingDown className="w-3 h-3" />
                    22% abaixo da média
                  </div>
                </div>
                <div className="bg-gradient-to-br from-blue-500/20 to-cyan-600/20 p-6 rounded-xl border border-blue-500/30 hover:scale-105 transition-transform cursor-pointer group">
                  <div className="text-3xl font-bold text-blue-400 mb-2 group-hover:scale-110 transition-transform">847</div>
                  <div className="text-blue-200 text-sm">Lojas Verificadas</div>
                  <div className="text-xs text-blue-300 mt-1 flex items-center gap-1">
                    <BadgeCheck className="w-3 h-3" />
                    100% confiáveis
                  </div>
                </div>
                <div className="bg-gradient-to-br from-purple-500/20 to-pink-600/20 p-6 rounded-xl border border-purple-500/30 hover:scale-105 transition-transform cursor-pointer group">
                  <div className="text-3xl font-bold text-purple-400 mb-2 group-hover:scale-110 transition-transform">4.8★</div>
                  <div className="text-purple-200 text-sm">Avaliação Média</div>
                  <div className="text-xs text-purple-300 mt-1 flex items-center gap-1">
                    <Users className="w-3 h-3" />
                    12.847 avaliações
                  </div>
                </div>
                <div className="bg-gradient-to-br from-yellow-500/20 to-orange-600/20 p-6 rounded-xl border border-yellow-500/30 hover:scale-105 transition-transform cursor-pointer group">
                  <div className="text-3xl font-bold text-yellow-400 mb-2 group-hover:scale-110 transition-transform">R$ 341</div>
                  <div className="text-yellow-200 text-sm">Economia Potencial</div>
                  <div className="text-xs text-yellow-300 mt-1 flex items-center gap-1">
                    <DollarSign className="w-3 h-3" />
                    vs. preço médio
                  </div>
                </div>
              </div>

              {/* Price History Chart */}
              {showComparison && (
                <div className="bg-slate-800/30 rounded-xl p-6 border border-slate-700/30 mb-8 animate-fade-in">
                  <h4 className="text-lg font-bold text-white mb-4 flex items-center gap-2">
                    <TrendingUp className="w-5 h-5 text-cyan-400" />
                    Histórico de Preços (Últimos 30 dias)
                  </h4>
                  <div className="flex items-end justify-between h-32 gap-2">
                    {priceHistory.map((price, index) => (
                      <div key={index} className="flex-1 flex flex-col items-center gap-2 group cursor-pointer">
                        <div className="relative w-full">
                          <div 
                            className="w-full bg-gradient-to-t from-blue-500 to-cyan-400 rounded-t-lg hover:from-yellow-500 hover:to-orange-400 transition-all"
                            style={{ height: `${(price / Math.max(...priceHistory)) * 100}%` }}
                          ></div>
                          <div className="absolute -top-8 left-1/2 transform -translate-x-1/2 bg-slate-800 text-white text-xs px-2 py-1 rounded opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap">
                            R$ {price}
                          </div>
                        </div>
                        <span className="text-xs text-blue-300">D-{(priceHistory.length - index) * 5}</span>
                      </div>
                    ))}
                  </div>
                  <div className="mt-4 flex items-center justify-center gap-2 text-sm text-green-400">
                    <TrendingDown className="w-4 h-4" />
                    <span>Tendência de queda: -23% no último mês</span>
                  </div>
                </div>
              )}

              {/* 3D Visualization */}
              <div className="bg-gradient-to-br from-slate-800/50 to-slate-700/50 rounded-xl p-8 border border-slate-600/30 mb-8 hover:border-cyan-500/30 transition-all">
                <div className="flex items-center justify-between mb-4">
                  <div className="flex items-center gap-3">
                    <Eye className="w-5 h-5 text-cyan-400" />
                    <h4 className="text-xl font-bold text-white">Visualização 3D Exclusiva</h4>
                  </div>
                  <div className="flex gap-2">
                    <button className="px-3 py-1 bg-cyan-500/20 text-cyan-400 rounded-lg text-sm hover:bg-cyan-500/30 transition-all">
                      Rotação 360°
                    </button>
                    <button className="px-3 py-1 bg-purple-500/20 text-purple-400 rounded-lg text-sm hover:bg-purple-500/30 transition-all">
                      Zoom
                    </button>
                    <button className="px-3 py-1 bg-pink-500/20 text-pink-400 rounded-lg text-sm hover:bg-pink-500/30 transition-all">
                      Cores
                    </button>
                  </div>
                </div>
                <div className="bg-gradient-to-br from-cyan-500/10 to-blue-600/10 rounded-lg h-80 flex items-center justify-center border border-cyan-500/20 relative overflow-hidden group cursor-pointer">
                  <div className="absolute inset-0 bg-gradient-to-r from-cyan-500/5 to-blue-600/5 opacity-0 group-hover:opacity-100 transition-opacity"></div>
                  <div className="text-center relative z-10">
                    <div 
                      className="w-32 h-32 bg-gradient-to-br from-slate-600 to-slate-800 rounded-2xl mx-auto mb-4 flex items-center justify-center transition-all duration-500 group-hover:scale-110 shadow-2xl"
                      style={{ transform: `rotateY(${rotation3D}deg) rotateX(${Math.sin(rotation3D * 0.01) * 10}deg)` }}
                    >
                      <div className="w-20 h-24 bg-gradient-to-br from-slate-300 to-slate-500 rounded-lg shadow-inner"></div>
                    </div>
                    <p className="text-cyan-300 font-medium">iPhone 15 Pro - Visualização Interativa</p>
                    <p className="text-cyan-400 text-sm mt-2 flex items-center justify-center gap-2">
                      <span>Rotação 360°</span>
                      <span>•</span>
                      <span>Zoom Detalhado</span>
                      <span>•</span>
                      <span>Comparação de Cores</span>
                    </p>
                    <div className="mt-4 flex items-center justify-center gap-2">
                      <div className="w-6 h-6 bg-slate-800 rounded-full border-2 border-white cursor-pointer hover:scale-125 transition-transform"></div>
                      <div className="w-6 h-6 bg-blue-600 rounded-full border-2 border-white cursor-pointer hover:scale-125 transition-transform"></div>
                      <div className="w-6 h-6 bg-slate-300 rounded-full border-2 border-white cursor-pointer hover:scale-125 transition-transform"></div>
                      <div className="w-6 h-6 bg-yellow-600 rounded-full border-2 border-white cursor-pointer hover:scale-125 transition-transform"></div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Product Alternatives */}
              <div className="bg-slate-800/30 rounded-xl p-6 border border-slate-700/30">
                <h4 className="text-lg font-bold text-white mb-4 flex items-center gap-2">
                  <Package className="w-5 h-5 text-yellow-400" />
                  Alternativas Inteligentes
                </h4>
                <div className="grid md:grid-cols-4 gap-4">
                  {alternatives.map((alt, index) => (
                    <div 
                      key={index}
                      className="bg-slate-700/30 rounded-lg p-4 border border-slate-600/30 hover:border-yellow-400/50 transition-all cursor-pointer group"
                    >
                      <div className="flex items-start justify-between mb-2">
                        <h5 className="text-white font-medium text-sm group-hover:text-yellow-400 transition-colors">{alt.name}</h5>
                        {alt.popular && (
                          <span className="bg-yellow-400/20 text-yellow-400 text-xs px-2 py-0.5 rounded-full">Popular</span>
                        )}
                      </div>
                      <div className="text-2xl font-bold text-white mb-1">R$ {alt.price}</div>
                      <div className={`text-sm ${alt.difference.startsWith('+') ? 'text-red-400' : 'text-green-400'}`}>
                        {alt.difference} vs. escolhido
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Store Comparison */}
            <div className="bg-black/30 backdrop-blur-md rounded-2xl p-8 border border-blue-800/30 hover:border-blue-700/50 transition-all">
              <div className="flex items-center gap-3 mb-6">
                <Globe className="w-6 h-6 text-yellow-400" />
                <h3 className="text-2xl font-bold text-white">Lojas Verificadas & Autorizadas</h3>
                <span className="bg-blue-500/20 text-blue-400 px-3 py-1 rounded-full text-sm font-medium">
                  {stores.length} ofertas encontradas
                </span>
              </div>
              
              <div className="space-y-4">
                {stores.map((store, index) => (
                  <div 
                    key={index} 
                    className={`bg-slate-800/30 rounded-xl p-6 border transition-all cursor-pointer ${
                      selectedStore === index 
                        ? 'border-yellow-400/50 shadow-2xl scale-105' 
                        : 'border-slate-700/30 hover:border-yellow-400/30 hover:scale-102'
                    }`}
                    onClick={() => setSelectedStore(selectedStore === index ? null : index)}
                  >
                    <div className="flex items-start justify-between">
                      <div className="flex items-start gap-4 flex-1">
                        <div className="w-16 h-16 bg-gradient-to-br from-blue-500 to-purple-600 rounded-lg flex items-center justify-center group-hover:scale-110 transition-transform">
                          <span className="text-white font-bold text-xl">{store.name[0]}</span>
                        </div>
                        <div className="flex-1">
                          <div className="flex items-center gap-2 mb-2">
                            <h4 className="text-lg font-bold text-white">{store.name}</h4>
                            {store.verified && (
                              <div className="flex items-center gap-1 bg-green-500/20 text-green-400 px-2 py-0.5 rounded-full text-xs">
                                <Shield className="w-3 h-3" />
                                Verificada
                              </div>
                            )}
                            {store.badge && (
                              <span className="bg-yellow-400/20 text-yellow-400 px-2 py-0.5 rounded-full text-xs font-medium">
                                {store.badge}
                              </span>
                            )}
                          </div>
                          
                          <div className="flex items-center gap-4 mb-3">
                            <div className="flex items-center gap-1">
                              {[...Array(5)].map((_, i) => (
                                <Star key={i} className={`w-4 h-4 ${i < Math.floor(store.rating) ? 'text-yellow-400 fill-current' : 'text-gray-600'}`} />
                              ))}
                              <span className="text-blue-200 text-sm ml-1">{store.rating}</span>
                              <span className="text-blue-300 text-xs">({store.reviews.toLocaleString()} avaliações)</span>
                            </div>
                          </div>

                          <div className="grid grid-cols-2 md:grid-cols-4 gap-3 text-sm">
                            <div className="flex items-center gap-2 text-blue-200">
                              <Truck className="w-4 h-4 text-cyan-400" />
                              <span>{store.deliveryDays} dias</span>
                            </div>
                            <div className="flex items-center gap-2 text-blue-200">
                              <CreditCard className="w-4 h-4 text-purple-400" />
                              <span>{store.installments}x sem juros</span>
                            </div>
                            <div className="flex items-center gap-2 text-blue-200">
                              <DollarSign className="w-4 h-4 text-green-400" />
                              <span>{store.cashback}% cashback</span>
                            </div>
                            <div className="flex items-center gap-2 text-blue-200">
                              <Package className="w-4 h-4 text-yellow-400" />
                              <span>{store.stock} em estoque</span>
                            </div>
                          </div>

                          {selectedStore === index && (
                            <div className="mt-4 pt-4 border-t border-slate-700/50 animate-fade-in">
                              <div className="grid grid-cols-2 gap-4 text-sm">
                                <div>
                                  <div className="text-blue-300 mb-1">Frete</div>
                                  <div className="text-white font-medium">
                                    {store.freeShipping ? (
                                      <span className="text-green-400">Grátis</span>
                                    ) : (
                                      <span>R$ 29,90</span>
                                    )}
                                  </div>
                                </div>
                                <div>
                                  <div className="text-blue-300 mb-1">Garantia</div>
                                  <div className="text-white font-medium">12 meses</div>
                                </div>
                                <div>
                                  <div className="text-blue-300 mb-1">Devolução</div>
                                  <div className="text-white font-medium">30 dias</div>
                                </div>
                                <div>
                                  <div className="text-blue-300 mb-1">Segurança</div>
                                  <div className="flex items-center gap-1">
                                    <Lock className="w-3 h-3 text-green-400" />
                                    <span className="text-white font-medium text-xs">Compra Protegida</span>
                                  </div>
                                </div>
                              </div>
                            </div>
                          )}
                        </div>
                      </div>
                      
                      <div className="text-right ml-4">
                        <div className="text-sm text-gray-400 line-through mb-1">R$ {store.originalPrice}</div>
                        <div className="text-3xl font-bold text-white mb-1">R$ {store.price}</div>
                        <div className="text-green-400 text-sm font-medium mb-3">{store.discount}% OFF</div>
                        <button className="w-full bg-gradient-to-r from-yellow-400 to-orange-500 text-black px-6 py-3 rounded-lg font-semibold hover:shadow-2xl hover:scale-105 transition-all flex items-center justify-center gap-2">
                          Comprar Agora
                          <ArrowRight className="w-4 h-4" />
                        </button>
                        <button className="w-full mt-2 bg-slate-700/50 text-white px-6 py-2 rounded-lg font-medium hover:bg-slate-700 transition-all text-sm">
                          Adicionar ao Comparador
                        </button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Celebrity Section */}
            <div className="bg-black/30 backdrop-blur-md rounded-2xl p-8 border border-blue-800/30 hover:border-blue-700/50 transition-all">
              <div className="flex items-center gap-3 mb-6">
                <Crown className="w-6 h-6 text-yellow-400" />
                <h3 className="text-2xl font-bold text-white">Celebridades que Escolheram Este Produto</h3>
                <span className="bg-purple-500/20 text-purple-400 px-3 py-1 rounded-full text-sm font-medium animate-pulse">
                  Grupo Seleto
                </span>
              </div>
              
              <div className="grid md:grid-cols-4 gap-6">
                {celebrities.map((celeb, index) => (
                  <div 
                    key={index} 
                    className="bg-gradient-to-br from-purple-500/10 to-pink-600/10 rounded-xl p-6 border border-purple-500/20 text-center hover:scale-105 hover:border-purple-400/40 transition-all cursor-pointer group"
                  >
                    <div className="text-5xl mb-3 group-hover:scale-110 transition-transform">{celeb.image}</div>
                    <h4 className="text-lg font-bold text-white mb-1 group-hover:text-purple-400 transition-colors">{celeb.name}</h4>
                    <p className="text-purple-300 text-sm mb-2">Possui: {celeb.product}</p>
                    <div className="flex items-center justify-center gap-1 text-xs text-purple-400 mb-3">
                      <Users className="w-3 h-3" />
                      <span>{celeb.followers} seguidores</span>
                    </div>
                    <div className="flex items-center justify-center gap-1">
                      <Sparkles className="w-4 h-4 text-yellow-400" />
                      <span className="text-yellow-400 text-xs font-medium">Verificado</span>
                    </div>
                  </div>
                ))}
              </div>
              
              <div className="mt-6 bg-purple-500/10 rounded-lg p-4 border border-purple-500/20 text-center">
                <p className="text-purple-300 text-sm">
                  <span className="font-bold text-purple-400">Você está em ótima companhia!</span> Mais de 354 milhões de pessoas seguem celebridades que escolheram este produto.
                </p>
              </div>
            </div>

            {/* Premium Plans */}
            <div className="bg-black/30 backdrop-blur-md rounded-2xl p-8 border border-blue-800/30 hover:border-blue-700/50 transition-all">
              <div className="text-center mb-8">
                <h3 className="text-3xl font-bold text-white mb-4">Planos Exclusivos SmartBuy Elite</h3>
                <p className="text-blue-200 mb-6">Vantagens financeiras tangíveis para compradores estratégicos</p>
                <div className="inline-flex items-center gap-2 bg-green-500/20 text-green-400 px-4 py-2 rounded-full text-sm font-medium">
                  <CheckCircle className="w-4 h-4" />
                  Mais de 847 mil usuários economizando agora
                </div>
              </div>
              
              <div className="grid md:grid-cols-3 gap-6">
                {plans.map((plan, index) => (
                  <div 
                    key={index}
                    onClick={() => setSelectedPlan(index)}
                    className={`rounded-xl p-6 border-2 transition-all cursor-pointer ${
                      plan.popular 
                        ? 'bg-gradient-to-br from-yellow-500/20 to-orange-600/20 border-yellow-400/50 relative' 
                        : selectedPlan === index
                        ? 'bg-slate-800/50 border-blue-400/50 scale-105'
                        : 'bg-slate-800/30 border-slate-700/30 hover:border-slate-600/50 hover:scale-102'
                    }`}
                  >
                    {plan.popular && (
                      <div className="absolute -top-3 left-1/2 transform -translate-x-1/2 bg-gradient-to-r from-yellow-400 to-orange-500 text-black px-4 py-1 rounded-full text-sm font-bold animate-pulse">
                        MAIS POPULAR
                      </div>
                    )}
                    <h4 className="text-xl font-bold text-white mb-4">{plan.name}</h4>
                    <div className={`text-4xl font-bold mb-2 ${plan.popular ? 'text-yellow-400' : 'text-blue-400'}`}>
                      R$ {plan.price}
                      <span className="text-lg text-gray-400">/mês</span>
                    </div>
                    <div className="text-sm text-green-400 font-medium mb-6">{plan.savings}</div>
                    <ul className="space-y-3 mb-6">
                      {plan.features.map((feature, fIndex) => (
                        <li key={fIndex} className="flex items-start gap-2 text-sm text-blue-200">
                          <CheckCircle className="w-4 h-4 text-green-400 flex-shrink-0 mt-0.5" />
                          <span>{feature}</span>
                        </li>
                      ))}
                    </ul>
                    <button className={`w-full py-3 rounded-lg font-bold transition-all ${
                      plan.popular
                        ? 'bg-gradient-to-r from-yellow-400 to-orange-500 text-black hover:shadow-2xl hover:scale-105'
                        : 'bg-blue-600 text-white hover:bg-blue-700'
                    }`}>
                      {selectedPlan === index ? 'Plano Selecionado' : `Escolher ${plan.name}`}
                    </button>
                  </div>
                ))}
              </div>

              <div className="mt-8 grid md:grid-cols-3 gap-4">
                <div className="bg-slate-800/30 rounded-lg p-4 border border-slate-700/30 text-center">
                  <div className="text-2xl font-bold text-green-400 mb-1">R$ 2.4M</div>
                  <div className="text-sm text-blue-200">Economizados pelos usuários</div>
                </div>
                <div className="bg-slate-800/30 rounded-lg p-4 border border-slate-700/30 text-center">
                  <div className="text-2xl font-bold text-purple-400 mb-1">847K+</div>
                  <div className="text-sm text-blue-200">Compradores inteligentes</div>
                </div>
                <div className="bg-slate-800/30 rounded-lg p-4 border border-slate-700/30 text-center">
                  <div className="text-2xl font-bold text-yellow-400 mb-1">4.9★</div>
                  <div className="text-sm text-blue-200">Avaliação dos usuários</div>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Features Section */}
        <div className="grid md:grid-cols-3 gap-8 mt-12">
          {features.map((feature, index) => (
            <div 
              key={index}
              className="bg-black/30 backdrop-blur-md rounded-2xl p-8 border border-blue-800/30 text-center hover:border-blue-700/50 hover:scale-105 transition-all cursor-pointer group"
            >
              <div className={`w-16 h-16 bg-gradient-to-r ${feature.color} rounded-full flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-transform`}>
                <feature.icon className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-xl font-bold text-white mb-4 group-hover:text-yellow-400 transition-colors">{feature.title}</h3>
              <p className="text-blue-200">{feature.desc}</p>
            </div>
          ))}
        </div>

        {/* Trust Indicators */}
        <div className="mt-12 bg-black/30 backdrop-blur-md rounded-2xl p-8 border border-blue-800/30">
          <div className="grid md:grid-cols-4 gap-6 text-center">
            <div className="group cursor-pointer">
              <div className="text-3xl font-bold text-green-400 mb-2 group-hover:scale-110 transition-transform">100%</div>
              <div className="text-blue-200 text-sm">Lojas Verificadas</div>
            </div>
            <div className="group cursor-pointer">
              <div className="text-3xl font-bold text-blue-400 mb-2 group-hover:scale-110 transition-transform">2.847</div>
              <div className="text-blue-200 text-sm">Parceiros Autorizados</div>
            </div>
            <div className="group cursor-pointer">
              <div className="text-3xl font-bold text-purple-400 mb-2 group-hover:scale-110 transition-transform">15.392</div>
              <div className="text-blue-200 text-sm">Produtos Analisados</div>
            </div>
            <div className="group cursor-pointer">
              <div className="text-3xl font-bold text-yellow-400 mb-2 group-hover:scale-110 transition-transform">R$ 2.4M</div>
              <div className="text-blue-200 text-sm">Economizados</div>
            </div>
          </div>
        </div>
      </div>

      {/* Footer */}
      <footer className="bg-black/40 backdrop-blur-md border-t border-blue-800/30 mt-16 relative z-10">
        <div className="max-w-7xl mx-auto px-4 py-12">
          <div className="grid md:grid-cols-4 gap-8 mb-8">
            <div>
              <div className="flex items-center gap-3 mb-4">
                <Crown className="w-6 h-6 text-yellow-400" />
                <span className="text-xl font-bold text-white">SmartBuy Elite</span>
              </div>
              <p className="text-blue-300 text-sm">Tecnologia exclusiva para compradores estratégicos que buscam as melhores oportunidades do mercado.</p>
            </div>
            <div>
              <h4 className="text-white font-bold mb-4">Recursos</h4>
              <ul className="space-y-2 text-blue-300 text-sm">
                <li className="hover:text-yellow-400 cursor-pointer transition-colors">Análise de Preços</li>
                <li className="hover:text-yellow-400 cursor-pointer transition-colors">Comparador de Lojas</li>
                <li className="hover:text-yellow-400 cursor-pointer transition-colors">Alertas Inteligentes</li>
                <li className="hover:text-yellow-400 cursor-pointer transition-colors">Visualização 3D</li>
              </ul>
            </div>
            <div>
              <h4 className="text-white font-bold mb-4">Empresa</h4>
              <ul className="space-y-2 text-blue-300 text-sm">
                <li className="hover:text-yellow-400 cursor-pointer transition-colors">Sobre Nós</li>
                <li className="hover:text-yellow-400 cursor-pointer transition-colors">Planos</li>
                <li className="hover:text-yellow-400 cursor-pointer transition-colors">Blog</li>
                <li className="hover:text-yellow-400 cursor-pointer transition-colors">Contato</li>
              </ul>
            </div>
            <div>
              <h4 className="text-white font-bold mb-4">Segurança</h4>
              <ul className="space-y-2 text-blue-300 text-sm">
                <li className="hover:text-yellow-400 cursor-pointer transition-colors">Lojas Verificadas</li>
                <li className="hover:text-yellow-400 cursor-pointer transition-colors">Compra Protegida</li>
                <li className="hover:text-yellow-400 cursor-pointer transition-colors">Privacidade</li>
                <li className="hover:text-yellow-400 cursor-pointer transition-colors">Termos de Uso</li>
              </ul>
            </div>
          </div>
          <div className="border-t border-blue-800/30 pt-8">
            <div className="text-center">
              <div className="flex items-center justify-center gap-6 text-sm text-blue-400 mb-4">
                <span className="flex items-center gap-2 hover:text-yellow-400 transition-colors cursor-pointer">
                  <Shield className="w-4 h-4" />
                  Mais de 2.847 lojas verificadas
                </span>
                <span>•</span>
                <span className="flex items-center gap-2 hover:text-yellow-400 transition-colors cursor-pointer">
                  <Package className="w-4 h-4" />
                  15.392 produtos analisados
                </span>
                <span>•</span>
                <span className="flex items-center gap-2 hover:text-yellow-400 transition-colors cursor-pointer">
                  <DollarSign className="w-4 h-4" />
                  R$ 2.4M economizados
                </span>
              </div>
              <p className="text-blue-400 text-sm">© 2024 SmartBuy Elite. Todos os direitos reservados.</p>
            </div>
          </div>
        </div>
      </footer>
    </div>
  )
}
