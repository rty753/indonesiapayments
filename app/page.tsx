'use client'

import { Shield, Zap, Users, CheckCircle, MessageSquare, ExternalLink, CreditCard, Globe, Clock, Headphones, Menu, X, Star, TrendingUp, Award, FileText, Settings } from 'lucide-react'
import Link from 'next/link'
import { useState } from 'react'

export default function Home() {
  const [isMenuOpen, setIsMenuOpen] = useState(false)

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-green-50">
      {/* Navigation */}
      <nav className="bg-white/95 backdrop-blur-sm shadow-lg sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-6">
          <div className="flex justify-between items-center py-4">
            <div className="flex items-center">
              <div className="text-2xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
                印尼支付
              </div>
            </div>
            
            <div className="hidden md:flex items-center space-x-8">
              <Link href="/payment-system" className="text-gray-700 hover:text-blue-600 transition-colors">印尼支付系统</Link>
              <Link href="#payment-methods" className="text-gray-700 hover:text-blue-600 transition-colors">支付方式</Link>
              <Link href="#features" className="text-gray-700 hover:text-blue-600 transition-colors">服务优势</Link>
              <Link href="#integration" className="text-gray-700 hover:text-blue-600 transition-colors">接入流程</Link>
              <Link href="#pricing" className="text-gray-700 hover:text-blue-600 transition-colors">费率说明</Link>
              <Link href="#faq" className="text-gray-700 hover:text-blue-600 transition-colors">常见问题</Link>
              <Link
                href="https://t.me/zfxt5"
                className="bg-gradient-to-r from-blue-600 to-purple-600 text-white px-6 py-2 rounded-full font-semibold hover:shadow-lg transition-all duration-200"
              >
                立即咨询
              </Link>
            </div>

            <button 
              className="md:hidden"
              onClick={() => setIsMenuOpen(!isMenuOpen)}
            >
              {isMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>

          {isMenuOpen && (
            <div className="md:hidden py-4 border-t">
              <div className="flex flex-col space-y-4">
                <Link href="/payment-system" className="text-gray-700 hover:text-blue-600">印尼支付系统</Link>
                <Link href="#payment-methods" className="text-gray-700 hover:text-blue-600">支付方式</Link>
                <Link href="#features" className="text-gray-700 hover:text-blue-600">服务优势</Link>
                <Link href="#integration" className="text-gray-700 hover:text-blue-600">接入流程</Link>
                <Link href="#pricing" className="text-gray-700 hover:text-blue-600">费率说明</Link>
                <Link href="#faq" className="text-gray-700 hover:text-blue-600">常见问题</Link>
                <Link
                  href="https://t.me/zfxt5"
                  className="bg-gradient-to-r from-blue-600 to-purple-600 text-white px-6 py-2 rounded-full font-semibold text-center"
                >
                  立即咨询
                </Link>
              </div>
            </div>
          )}
        </div>
      </nav>

      {/* Hero Section */}
      <section className="relative px-6 pt-20 pb-16 text-center">
        <div className="max-w-6xl mx-auto">
          <h1 className="text-5xl md:text-7xl font-bold bg-gradient-to-r from-blue-600 via-purple-600 to-green-600 bg-clip-text text-transparent mb-8">
            印尼支付网关接入指南2025
          </h1>
          <p className="text-xl md:text-2xl text-gray-700 mb-8 max-w-4xl mx-auto leading-relaxed">
            专业印尼支付解决方案提供商，支持OVO、DANA、GoPay等主流钱包，覆盖2.7亿用户。为中国企业提供一站式印尼支付接入服务，助力业务快速拓展东南亚市场。
          </p>
          <div className="flex flex-wrap justify-center gap-4 mb-12">
            <div className="flex items-center gap-2 bg-white rounded-full px-6 py-3 shadow-lg">
              <CheckCircle className="w-5 h-5 text-green-500" />
              <span className="font-semibold">7×24小时技术支持</span>
            </div>
            <div className="flex items-center gap-2 bg-white rounded-full px-6 py-3 shadow-lg">
              <Zap className="w-5 h-5 text-blue-500" />
              <span className="font-semibold">最快24小时接入</span>
            </div>
            <div className="flex items-center gap-2 bg-white rounded-full px-6 py-3 shadow-lg">
              <Users className="w-5 h-5 text-purple-500" />
              <span className="font-semibold">覆盖2.7亿用户</span>
            </div>
          </div>
          <div className="flex flex-col sm:flex-row gap-4 justify-center mb-8">
            <Link 
              href="https://t.me/zfxt5" 
              className="bg-gradient-to-r from-blue-600 to-purple-600 text-white font-bold py-4 px-8 rounded-full text-lg hover:shadow-lg transform hover:-translate-y-1 transition-all duration-200 flex items-center gap-2 justify-center"
            >
              <MessageSquare className="w-5 h-5" />
              立即获取免费测试账号
            </Link>
            <Link 
              href="#payment-methods" 
              className="border-2 border-gray-300 text-gray-700 font-bold py-4 px-8 rounded-full text-lg hover:bg-gray-50 transition-all duration-200"
            >
              了解支付方式
            </Link>
          </div>
          
          <div className="text-center">
            <Link 
              href="https://indonesianpaymentsystem.com/"
              className="inline-flex items-center gap-2 bg-gray-100 hover:bg-gray-200 text-gray-700 px-6 py-3 rounded-lg text-sm font-medium transition-all duration-200"
            >
              <Settings className="w-4 h-4" />
              技术支持服务
              <ExternalLink className="w-3 h-3" />
            </Link>
          </div>
        </div>
      </section>

      {/* Market Overview Section */}
      <section className="py-16 px-6 bg-white">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-3xl font-bold text-center mb-12 text-gray-800">
            印尼数字支付市场概况
          </h2>
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <h3 className="text-2xl font-bold mb-6 text-gray-800">东南亚最大的数字经济体</h3>
              <p className="text-gray-600 mb-4 leading-relaxed">
                印度尼西亚是世界第四人口大国，拥有超过2.7亿人口，其中数字支付用户已突破1.5亿。随着智能手机普及率的快速提升和政府对数字化转型的大力支持，印尼数字支付市场正经历爆发式增长。
              </p>
              <p className="text-gray-600 mb-4 leading-relaxed">
                根据最新数据显示，2024年印尼数字支付交易额预计将超过1200亿美元，年增长率保持在35%以上。OVO、DANA、GoPay三大主流支付平台占据了超过80%的市场份额，成为商家必须接入的支付方式。
              </p>
            </div>
            <div className="space-y-6">
              <div className="bg-gradient-to-r from-blue-50 to-blue-100 p-6 rounded-xl">
                <div className="flex items-center gap-4">
                  <TrendingUp className="w-8 h-8 text-blue-600" />
                  <div>
                    <h4 className="font-bold text-lg">市场规模</h4>
                    <p className="text-gray-600">1200亿美元交易额</p>
                  </div>
                </div>
              </div>
              <div className="bg-gradient-to-r from-green-50 to-green-100 p-6 rounded-xl">
                <div className="flex items-center gap-4">
                  <Users className="w-8 h-8 text-green-600" />
                  <div>
                    <h4 className="font-bold text-lg">用户规模</h4>
                    <p className="text-gray-600">1.5亿数字支付用户</p>
                  </div>
                </div>
              </div>
              <div className="bg-gradient-to-r from-purple-50 to-purple-100 p-6 rounded-xl">
                <div className="flex items-center gap-4">
                  <Star className="w-8 h-8 text-purple-600" />
                  <div>
                    <h4 className="font-bold text-lg">增长率</h4>
                    <p className="text-gray-600">年增长率35%+</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Payment Methods Section */}
      <section id="payment-methods" className="py-20 px-6 bg-gray-50">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-4xl font-bold text-center mb-8 text-gray-800">
            支持的主流印尼支付方式
          </h2>
          <p className="text-center text-lg text-gray-600 mb-16 max-w-3xl mx-auto">
            我们支持印尼市场占有率最高的三大主流支付平台，确保您的业务能够触达最广泛的用户群体。每个平台都具备独特的优势和庞大的用户基础。
          </p>
          <div className="grid md:grid-cols-3 gap-8 mb-16">
            <div className="text-center p-8 rounded-2xl bg-white shadow-lg hover:shadow-xl transition-all duration-300">
              <div className="w-20 h-20 bg-purple-600 rounded-full flex items-center justify-center mx-auto mb-6">
                <CreditCard className="w-10 h-10 text-white" />
              </div>
              <h3 className="text-2xl font-bold mb-4 text-purple-800">OVO支付</h3>
              <p className="text-gray-600 mb-4">印尼最大的数字钱包之一，用户超过1亿</p>
              <ul className="text-left text-gray-600 space-y-3 mb-6">
                <li className="flex items-center gap-2">
                  <CheckCircle className="w-4 h-4 text-green-500 flex-shrink-0" />
                  <span>即时到账，T+0结算</span>
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle className="w-4 h-4 text-green-500 flex-shrink-0" />
                  <span>支持退款和撤销</span>
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle className="w-4 h-4 text-green-500 flex-shrink-0" />
                  <span>API接入简单快捷</span>
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle className="w-4 h-4 text-green-500 flex-shrink-0" />
                  <span>银行级安全保障</span>
                </li>
              </ul>
              <div className="text-sm text-gray-500">
                市场份额：30% | 用户数：1.1亿+
              </div>
            </div>
            <div className="text-center p-8 rounded-2xl bg-white shadow-lg hover:shadow-xl transition-all duration-300">
              <div className="w-20 h-20 bg-blue-600 rounded-full flex items-center justify-center mx-auto mb-6">
                <CreditCard className="w-10 h-10 text-white" />
              </div>
              <h3 className="text-2xl font-bold mb-4 text-blue-800">DANA支付</h3>
              <p className="text-gray-600 mb-4">印尼领先的移动支付平台，用户过亿</p>
              <ul className="text-left text-gray-600 space-y-3 mb-6">
                <li className="flex items-center gap-2">
                  <CheckCircle className="w-4 h-4 text-green-500 flex-shrink-0" />
                  <span>广泛的商户接受度</span>
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle className="w-4 h-4 text-green-500 flex-shrink-0" />
                  <span>快速结算系统</span>
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle className="w-4 h-4 text-green-500 flex-shrink-0" />
                  <span>完整API文档支持</span>
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle className="w-4 h-4 text-green-500 flex-shrink-0" />
                  <span>实时交易通知</span>
                </li>
              </ul>
              <div className="text-sm text-gray-500">
                市场份额：28% | 用户数：1.0亿+
              </div>
            </div>
            <div className="text-center p-8 rounded-2xl bg-white shadow-lg hover:shadow-xl transition-all duration-300">
              <div className="w-20 h-20 bg-green-600 rounded-full flex items-center justify-center mx-auto mb-6">
                <CreditCard className="w-10 h-10 text-white" />
              </div>
              <h3 className="text-2xl font-bold mb-4 text-green-800">GoPay支付</h3>
              <p className="text-gray-600 mb-4">Gojek生态系统核心支付方式，覆盖全印尼</p>
              <ul className="text-left text-gray-600 space-y-3 mb-6">
                <li className="flex items-center gap-2">
                  <CheckCircle className="w-4 h-4 text-green-500 flex-shrink-0" />
                  <span>庞大生态系统支撑</span>
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle className="w-4 h-4 text-green-500 flex-shrink-0" />
                  <span>用户活跃度最高</span>
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle className="w-4 h-4 text-green-500 flex-shrink-0" />
                  <span>技术成熟度高</span>
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle className="w-4 h-4 text-green-500 flex-shrink-0" />
                  <span>多场景深度应用</span>
                </li>
              </ul>
              <div className="text-sm text-gray-500">
                市场份额：25% | 用户数：8000万+
              </div>
            </div>
          </div>

          <div className="bg-white rounded-2xl p-8 shadow-lg">
            <h3 className="text-2xl font-bold text-center mb-8 text-gray-800">其他支持的支付方式</h3>
            <div className="grid md:grid-cols-4 gap-6">
              <div className="text-center p-4 rounded-lg bg-gray-50">
                <h4 className="font-semibold mb-2">银行转账</h4>
                <p className="text-sm text-gray-600">支持印尼主要银行直接转账</p>
              </div>
              <div className="text-center p-4 rounded-lg bg-gray-50">
                <h4 className="font-semibold mb-2">便利店支付</h4>
                <p className="text-sm text-gray-600">Indomaret、Alfamart等</p>
              </div>
              <div className="text-center p-4 rounded-lg bg-gray-50">
                <h4 className="font-semibold mb-2">信用卡/借记卡</h4>
                <p className="text-sm text-gray-600">Visa、MasterCard、JCB</p>
              </div>
              <div className="text-center p-4 rounded-lg bg-gray-50">
                <h4 className="font-semibold mb-2">其他钱包</h4>
                <p className="text-sm text-gray-600">LinkAja、ShopeePay等</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section id="features" className="py-20 px-6 bg-white">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-4xl font-bold text-center mb-8 text-gray-800">
            为什么选择我们的印尼支付服务
          </h2>
          <p className="text-center text-lg text-gray-600 mb-16 max-w-3xl mx-auto">
            作为专业的印尼支付解决方案提供商，我们致力于为中国企业提供最优质、最可靠的支付接入服务，助力您的业务在印尼市场快速发展。
          </p>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            <div className="bg-gray-50 p-8 rounded-2xl hover:shadow-xl transition-all duration-300">
              <Shield className="w-12 h-12 text-blue-600 mb-4" />
              <h3 className="text-xl font-bold mb-3">安全合规保障</h3>
              <p className="text-gray-600 mb-4">严格符合印尼央行（Bank Indonesia）监管要求，获得相关金融牌照认证，采用银行级安全标准，确保每一笔交易的安全性和合规性。</p>
              <ul className="text-sm text-gray-500 space-y-1">
                <li>• PCI DSS Level 1 认证</li>
                <li>• SSL 256位加密传输</li>
                <li>• 反欺诈监控系统</li>
              </ul>
            </div>
            <div className="bg-gray-50 p-8 rounded-2xl hover:shadow-xl transition-all duration-300">
              <Zap className="w-12 h-12 text-purple-600 mb-4" />
              <h3 className="text-xl font-bold mb-3">快速便捷接入</h3>
              <p className="text-gray-600 mb-4">提供完整的API文档、SDK和技术支持，支持多种编程语言，最快24小时即可完成技术接入，让您快速进入印尼市场。</p>
              <ul className="text-sm text-gray-500 space-y-1">
                <li>• RESTful API设计</li>
                <li>• 多语言SDK支持</li>
                <li>• 详细接入文档</li>
              </ul>
            </div>
            <div className="bg-gray-50 p-8 rounded-2xl hover:shadow-xl transition-all duration-300">
              <Globe className="w-12 h-12 text-green-600 mb-4" />
              <h3 className="text-xl font-bold mb-3">全渠道覆盖</h3>
              <p className="text-gray-600 mb-4">支持OVO、DANA、GoPay等主流支付方式，覆盖印尼2.7亿用户群体，确保您的客户能够使用最熟悉的支付方式完成交易。</p>
              <ul className="text-sm text-gray-500 space-y-1">
                <li>• 数字钱包支付</li>
                <li>• 银行直连转账</li>
                <li>• 便利店代收</li>
              </ul>
            </div>
            <div className="bg-gray-50 p-8 rounded-2xl hover:shadow-xl transition-all duration-300">
              <Headphones className="w-12 h-12 text-red-600 mb-4" />
              <h3 className="text-xl font-bold mb-3">专业技术支持</h3>
              <p className="text-gray-600 mb-4">提供7×24小时中文技术支持服务，拥有丰富印尼支付行业经验的专业团队，快速响应并解决您遇到的任何技术问题。</p>
              <ul className="text-sm text-gray-500 space-y-1">
                <li>• 中文客服支持</li>
                <li>• 技术专家团队</li>
                <li>• 快速问题解决</li>
              </ul>
            </div>
            <div className="bg-gray-50 p-8 rounded-2xl hover:shadow-xl transition-all duration-300">
              <Clock className="w-12 h-12 text-orange-600 mb-4" />
              <h3 className="text-xl font-bold mb-3">实时快速结算</h3>
              <p className="text-gray-600 mb-4">支持T+0实时结算服务，资金快速到账，提升您的资金使用效率。同时提供详细的交易报告和财务数据分析。</p>
              <ul className="text-sm text-gray-500 space-y-1">
                <li>• T+0 实时到账</li>
                <li>• 交易数据分析</li>
                <li>• 财务报表生成</li>
              </ul>
            </div>
            <div className="bg-gray-50 p-8 rounded-2xl hover:shadow-xl transition-all duration-300">
              <Award className="w-12 h-12 text-teal-600 mb-4" />
              <h3 className="text-xl font-bold mb-3">稳定可靠系统</h3>
              <p className="text-gray-600 mb-4">99.9%系统可用性保证，采用分布式架构和多重备份机制，确保业务连续性和出色的用户支付体验。</p>
              <ul className="text-sm text-gray-500 space-y-1">
                <li>• 99.9% 系统可用性</li>
                <li>• 负载均衡架构</li>
                <li>• 多重容灾备份</li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Pricing Section */}
      <section id="pricing" className="py-20 px-6 bg-gray-50">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-4xl font-bold text-center mb-8 text-gray-800">
            透明的费率结构
          </h2>
          <p className="text-center text-lg text-gray-600 mb-16 max-w-3xl mx-auto">
            我们提供业内最具竞争力的费率结构，无隐藏费用，让您清楚了解每一笔交易的成本。支持根据交易量提供更优惠的费率方案。
          </p>
          
          <div className="grid md:grid-cols-3 gap-8 mb-16">
            <div className="bg-white rounded-2xl p-8 shadow-lg relative">
              <h3 className="text-2xl font-bold mb-4 text-center">基础版</h3>
              <div className="text-center mb-6">
                <span className="text-4xl font-bold text-blue-600">**%</span>
                <span className="text-gray-500 ml-2">+ 固定费</span>
              </div>
              <ul className="space-y-3 mb-8">
                <li className="flex items-center gap-2">
                  <CheckCircle className="w-4 h-4 text-green-500" />
                  <span>支持所有主流支付方式</span>
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle className="w-4 h-4 text-green-500" />
                  <span>T+1 结算</span>
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle className="w-4 h-4 text-green-500" />
                  <span>基础技术支持</span>
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle className="w-4 h-4 text-green-500" />
                  <span>API接入</span>
                </li>
              </ul>
              <p className="text-center text-gray-500 text-sm">适合月交易额 &lt; 50万美元</p>
              <div className="mt-4 text-center">
                <Link 
                  href="https://t.me/zfxt5"
                  className="text-blue-600 hover:text-blue-700 text-sm font-medium underline"
                >
                  联系咨询具体费率
                </Link>
              </div>
            </div>
            
            <div className="bg-gradient-to-br from-blue-50 to-purple-50 rounded-2xl p-8 shadow-xl relative border-2 border-blue-200">
              <div className="absolute -top-4 left-1/2 transform -translate-x-1/2">
                <span className="bg-gradient-to-r from-blue-600 to-purple-600 text-white px-6 py-2 rounded-full text-sm font-semibold">推荐</span>
              </div>
              <h3 className="text-2xl font-bold mb-4 text-center">专业版</h3>
              <div className="text-center mb-6">
                <span className="text-4xl font-bold text-purple-600">**%</span>
                <span className="text-gray-500 ml-2">+ 固定费</span>
              </div>
              <ul className="space-y-3 mb-8">
                <li className="flex items-center gap-2">
                  <CheckCircle className="w-4 h-4 text-green-500" />
                  <span>包含基础版全部功能</span>
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle className="w-4 h-4 text-green-500" />
                  <span>T+0 实时结算</span>
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle className="w-4 h-4 text-green-500" />
                  <span>优先技术支持</span>
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle className="w-4 h-4 text-green-500" />
                  <span>定制化解决方案</span>
                </li>
              </ul>
              <p className="text-center text-gray-500 text-sm">适合月交易额 50万-200万美元</p>
              <div className="mt-4 text-center">
                <Link 
                  href="https://t.me/zfxt5"
                  className="text-purple-600 hover:text-purple-700 text-sm font-medium underline"
                >
                  联系咨询具体费率
                </Link>
              </div>
            </div>
            
            <div className="bg-white rounded-2xl p-8 shadow-lg relative">
              <h3 className="text-2xl font-bold mb-4 text-center">企业版</h3>
              <div className="text-center mb-6">
                <span className="text-4xl font-bold text-green-600">**%</span>
                <span className="text-gray-500 ml-2">+ 固定费</span>
              </div>
              <ul className="space-y-3 mb-8">
                <li className="flex items-center gap-2">
                  <CheckCircle className="w-4 h-4 text-green-500" />
                  <span>包含专业版全部功能</span>
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle className="w-4 h-4 text-green-500" />
                  <span>专属客户经理</span>
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle className="w-4 h-4 text-green-500" />
                  <span>定制费率方案</span>
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle className="w-4 h-4 text-green-500" />
                  <span>高级数据分析</span>
                </li>
              </ul>
              <p className="text-center text-gray-500 text-sm">适合月交易额 &gt; 200万美元</p>
              <div className="mt-4 text-center">
                <Link 
                  href="https://t.me/zfxt5"
                  className="text-green-600 hover:text-green-700 text-sm font-medium underline"
                >
                  联系咨询具体费率
                </Link>
              </div>
            </div>
          </div>

          <div className="bg-white rounded-2xl p-8 shadow-lg">
            <h3 className="text-2xl font-bold text-center mb-8">费用说明</h3>
            <div className="grid md:grid-cols-2 gap-8">
              <div>
                <h4 className="font-semibold mb-4 text-lg">费用构成</h4>
                <ul className="space-y-2 text-gray-600">
                  <li>• 交易手续费（根据交易量定制）</li>
                  <li>• 固定费用（每笔交易）</li>
                  <li>• API接入技术支持</li>
                  <li>• 数据报表和分析服务</li>
                  <li>• 退款处理服务</li>
                </ul>
              </div>
              <div>
                <h4 className="font-semibold mb-4 text-lg">免费服务</h4>
                <ul className="space-y-2 text-gray-600">
                  <li>• 账户开通（完全免费）</li>
                  <li>• 账户维护（无月费）</li>
                  <li>• API调用（不限次数）</li>
                  <li>• 基础技术支持</li>
                  <li>• 标准对账服务</li>
                </ul>
              </div>
            </div>
            <div className="mt-8 p-4 bg-blue-50 rounded-lg">
              <p className="text-sm text-blue-800">
                <strong>定价说明：</strong>我们提供30天免费试用期，期间不收取任何费用。具体费率根据您的业务规模、行业类型、预估交易量等因素制定个性化方案。支持月度结算，大客户享受更优惠的定制费率。
              </p>
            </div>
            <div className="mt-6 text-center">
              <Link 
                href="https://t.me/zfxt5"
                className="bg-gradient-to-r from-blue-600 to-purple-600 text-white font-semibold py-3 px-6 rounded-lg hover:shadow-lg transition-all duration-200 inline-flex items-center gap-2"
              >
                <MessageSquare className="w-4 h-4" />
                立即咨询获取报价
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* API Integration Section */}
      <section id="integration" className="py-20 px-6 bg-white">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-4xl font-bold text-center mb-8 text-gray-800">
            简单快速的API接入流程
          </h2>
          <p className="text-center text-lg text-gray-600 mb-16 max-w-3xl mx-auto">
            我们提供完整的技术文档和多语言SDK支持，即使是初次接触印尼支付的开发团队，也能在最短时间内完成接入。我们的技术支持团队将全程陪伴您的接入过程。
          </p>
          
          <div className="grid md:grid-cols-4 gap-8 mb-16">
            <div className="text-center">
              <div className="w-20 h-20 bg-gradient-to-br from-blue-100 to-blue-200 rounded-full flex items-center justify-center mx-auto mb-6 shadow-lg">
                <span className="text-3xl font-bold text-blue-600">1</span>
              </div>
              <h3 className="text-xl font-bold mb-4">注册申请</h3>
              <p className="text-gray-600 mb-4">联系我们的商务团队，填写基本信息，获取测试账号和API密钥。通常1个工作日内即可完成账号开通。</p>
              <ul className="text-sm text-gray-500 space-y-1">
                <li>• 提供企业资质</li>
                <li>• 业务模式说明</li>
                <li>• 预估交易量</li>
              </ul>
            </div>
            <div className="text-center">
              <div className="w-20 h-20 bg-gradient-to-br from-purple-100 to-purple-200 rounded-full flex items-center justify-center mx-auto mb-6 shadow-lg">
                <span className="text-3xl font-bold text-purple-600">2</span>
              </div>
              <h3 className="text-xl font-bold mb-4">技术集成</h3>
              <p className="text-gray-600 mb-4">使用我们的SDK或直接调用RESTful API，支持PHP、Java、Python、Node.js等主流开发语言。</p>
              <ul className="text-sm text-gray-500 space-y-1">
                <li>• 下载SDK包</li>
                <li>• 配置API密钥</li>
                <li>• 实现支付接口</li>
              </ul>
            </div>
            <div className="text-center">
              <div className="w-20 h-20 bg-gradient-to-br from-green-100 to-green-200 rounded-full flex items-center justify-center mx-auto mb-6 shadow-lg">
                <span className="text-3xl font-bold text-green-600">3</span>
              </div>
              <h3 className="text-xl font-bold mb-4">测试验证</h3>
              <p className="text-gray-600 mb-4">在沙盒环境中进行全面测试，验证支付、退款、回调等各个功能模块，确保系统稳定运行。</p>
              <ul className="text-sm text-gray-500 space-y-1">
                <li>• 支付流程测试</li>
                <li>• 回调处理验证</li>
                <li>• 错误处理测试</li>
              </ul>
            </div>
            <div className="text-center">
              <div className="w-20 h-20 bg-gradient-to-br from-orange-100 to-orange-200 rounded-full flex items-center justify-center mx-auto mb-6 shadow-lg">
                <span className="text-3xl font-bold text-orange-600">4</span>
              </div>
              <h3 className="text-xl font-bold mb-4">正式上线</h3>
              <p className="text-gray-600 mb-4">完成测试后，切换到生产环境配置，开始正式收款。我们提供持续的技术支持和监控服务。</p>
              <ul className="text-sm text-gray-500 space-y-1">
                <li>• 生产环境切换</li>
                <li>• 监控系统配置</li>
                <li>• 正式业务运营</li>
              </ul>
            </div>
          </div>

          <div className="bg-gray-50 rounded-2xl p-8">
            <h3 className="text-2xl font-bold text-center mb-8">技术特性</h3>
            <div className="grid md:grid-cols-3 gap-8">
              <div className="bg-white p-6 rounded-xl">
                <FileText className="w-8 h-8 text-blue-600 mb-4" />
                <h4 className="font-bold text-lg mb-2">完整文档</h4>
                <p className="text-gray-600 text-sm">提供详细的API文档、SDK使用指南、最佳实践案例等完整技术资料</p>
              </div>
              <div className="bg-white p-6 rounded-xl">
                <Settings className="w-8 h-8 text-purple-600 mb-4" />
                <h4 className="font-bold text-lg mb-2">灵活配置</h4>
                <p className="text-gray-600 text-sm">支持多种支付场景配置，可根据业务需求自定义支付流程和页面样式</p>
              </div>
              <div className="bg-white p-6 rounded-xl">
                <Shield className="w-8 h-8 text-green-600 mb-4" />
                <h4 className="font-bold text-lg mb-2">安全保障</h4>
                <p className="text-gray-600 text-sm">采用HTTPS加密传输、签名验证、IP白名单等多重安全机制保护交易数据</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section id="faq" className="py-20 px-6 bg-gray-50">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-4xl font-bold text-center mb-8 text-gray-800">
            常见问题解答
          </h2>
          <p className="text-center text-lg text-gray-600 mb-16">
            以下是客户最关心的问题和详细解答，如果您还有其他疑问，欢迎随时联系我们的客服团队。
          </p>
          
          <div className="space-y-6">
            <div className="bg-white rounded-2xl p-8 shadow-lg">
              <h3 className="text-xl font-bold mb-4 text-gray-800">1. 接入印尼支付需要什么资质？</h3>
              <p className="text-gray-600 leading-relaxed">
                对于中国企业接入印尼支付，通常需要提供营业执照、税务登记证等基本企业资质文件。我们会协助您完成相关合规审核工作，确保业务合规运营。具体资质要求可能根据业务类型有所不同，建议联系我们的商务团队获取详细清单。
              </p>
            </div>
            
            <div className="bg-white rounded-2xl p-8 shadow-lg">
              <h3 className="text-xl font-bold mb-4 text-gray-800">2. 技术接入需要多长时间？</h3>
              <p className="text-gray-600 leading-relaxed">
                对于有经验的开发团队，通常24-48小时即可完成基础接入。我们提供完整的SDK和详细文档，包括PHP、Java、Python、Node.js等多种语言版本。如果是首次接入印尼支付系统，我们建议预留3-5个工作日进行充分测试。我们的技术支持团队会全程协助您完成接入工作。
              </p>
            </div>
            
            <div className="bg-white rounded-2xl p-8 shadow-lg">
              <h3 className="text-xl font-bold mb-4 text-gray-800">3. 支持哪些印尼主流支付方式？</h3>
              <p className="text-gray-600 leading-relaxed">
                我们支持印尼市场占有率最高的数字钱包，包括OVO（市场份额30%）、DANA（28%）、GoPay（25%），这三个平台覆盖了超过80%的印尼数字支付用户。此外还支持银行转账、便利店支付、信用卡/借记卡等传统支付方式，确保覆盖所有用户群体。
              </p>
            </div>
            
            <div className="bg-white rounded-2xl p-8 shadow-lg">
              <h3 className="text-xl font-bold mb-4 text-gray-800">4. 手续费率如何计算？</h3>
              <p className="text-gray-600 leading-relaxed">
                我们根据客户的月交易额提供差异化的费率方案：基础版适合月交易额少于50万美元的客户，专业版适合50万-200万美元，企业版适合超过200万美元的大客户。具体费率需要根据您的业务规模、行业类型和预估交易量来制定。无账户开通费、维护费等隐藏费用。我们提供30天免费试用期，欢迎联系我们获取定制化报价。
              </p>
            </div>
            
            <div className="bg-white rounded-2xl p-8 shadow-lg">
              <h3 className="text-xl font-bold mb-4 text-gray-800">5. 资金结算周期是多久？</h3>
              <p className="text-gray-600 leading-relaxed">
                我们支持T+0实时结算（专业版和企业版）和T+1结算（基础版）。实时结算服务让您的资金快速到账，提升资金使用效率。所有结算都会提供详细的财务报表和交易数据分析，方便您进行财务管理和业务分析。
              </p>
            </div>
            
            <div className="bg-white rounded-2xl p-8 shadow-lg">
              <h3 className="text-xl font-bold mb-4 text-gray-800">6. 如何保证交易安全？</h3>
              <p className="text-gray-600 leading-relaxed">
                我们采用银行级安全标准，包括PCI DSS Level 1认证、SSL 256位加密传输、反欺诈监控系统等多重安全保障。严格符合印尼央行监管要求，获得相关金融牌照认证。同时提供实时交易监控、异常预警等安全服务，确保每一笔交易的安全性。
              </p>
            </div>
            
            <div className="bg-white rounded-2xl p-8 shadow-lg">
              <h3 className="text-xl font-bold mb-4 text-gray-800">7. 提供什么样的技术支持？</h3>
              <p className="text-gray-600 leading-relaxed">
                我们提供7×24小时中文技术支持服务，拥有丰富印尼支付行业经验的专业技术团队。支持包括API接入指导、问题排查、系统优化建议等全方位技术服务。企业版客户还享有专属客户经理和优先技术支持服务。
              </p>
            </div>
            
            <div className="bg-white rounded-2xl p-8 shadow-lg">
              <h3 className="text-xl font-bold mb-4 text-gray-800">8. 支持退款操作吗？</h3>
              <p className="text-gray-600 leading-relaxed">
                是的，我们支持完整的退款功能。您可以通过API接口发起全额退款或部分退款操作，退款通常在24小时内处理完成。系统会自动处理退款流程并发送状态通知，同时提供退款记录查询和对账功能。
              </p>
            </div>
          </div>
          
          <div className="text-center mt-12">
            <p className="text-gray-600 mb-6">还有其他问题？我们的专业团队随时为您服务</p>
            <Link 
              href="https://t.me/zfxt5"
              className="bg-gradient-to-r from-blue-600 to-purple-600 text-white font-bold py-4 px-8 rounded-full text-lg hover:shadow-lg transform hover:-translate-y-1 transition-all duration-200 inline-flex items-center gap-2"
            >
              <MessageSquare className="w-5 h-5" />
              联系客服团队
            </Link>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 px-6 bg-gradient-to-r from-blue-600 to-purple-600 text-white">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-4xl font-bold mb-8">
            立即开始您的印尼支付之旅
          </h2>
          <p className="text-xl mb-8 opacity-90">
            获取免费测试账号，24小时内完成技术接入
          </p>
          <Link 
            href="https://t.me/zfxt5"
            className="bg-white text-blue-600 font-bold py-4 px-8 rounded-full text-lg hover:shadow-lg transform hover:-translate-y-1 transition-all duration-200 inline-flex items-center gap-2"
          >
            <MessageSquare className="w-5 h-5" />
            联系我们开始接入
          </Link>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-12 px-6 bg-gray-900 text-white">
        <div className="max-w-6xl mx-auto">
          <div className="grid md:grid-cols-4 gap-8">
            <div>
              <h3 className="text-2xl font-bold mb-4 bg-gradient-to-r from-blue-400 to-purple-400 bg-clip-text text-transparent">
                印尼支付
              </h3>
              <p className="text-gray-400 mb-4">
                专业的印尼支付解决方案提供商，助力中国企业拓展印尼市场，覆盖2.7亿用户的数字支付生态系统。
              </p>
              <Link 
                href="https://t.me/zfxt5"
                className="text-blue-400 hover:text-blue-300 flex items-center gap-2"
              >
                <MessageSquare className="w-4 h-4" />
                Telegram: @zfxt5
              </Link>
            </div>
            <div>
              <h4 className="font-bold mb-4 text-white">支付方式</h4>
              <ul className="space-y-3 text-gray-400">
                <li className="hover:text-white transition-colors">OVO数字钱包</li>
                <li className="hover:text-white transition-colors">DANA移动支付</li>
                <li className="hover:text-white transition-colors">GoPay支付</li>
                <li className="hover:text-white transition-colors">银行直连转账</li>
                <li className="hover:text-white transition-colors">便利店代收</li>
                <li className="hover:text-white transition-colors">信用卡/借记卡</li>
              </ul>
            </div>
            <div>
              <h4 className="font-bold mb-4 text-white">服务优势</h4>
              <ul className="space-y-3 text-gray-400">
                <li className="hover:text-white transition-colors">7×24小时技术支持</li>
                <li className="hover:text-white transition-colors">最快24小时接入</li>
                <li className="hover:text-white transition-colors">T+0实时结算</li>
                <li className="hover:text-white transition-colors">99.9%系统可用性</li>
                <li className="hover:text-white transition-colors">银行级安全保障</li>
                <li className="hover:text-white transition-colors">完整API文档</li>
              </ul>
            </div>
            <div>
              <h4 className="font-bold mb-4 text-white">快速链接</h4>
              <ul className="space-y-3 text-gray-400">
                <li><Link href="#payment-methods" className="hover:text-white transition-colors">支付方式</Link></li>
                <li><Link href="#features" className="hover:text-white transition-colors">服务优势</Link></li>
                <li><Link href="#integration" className="hover:text-white transition-colors">接入流程</Link></li>
                <li><Link href="#pricing" className="hover:text-white transition-colors">费率说明</Link></li>
                <li><Link href="#faq" className="hover:text-white transition-colors">常见问题</Link></li>
                <li><Link href="https://t.me/zfxt5" className="hover:text-white transition-colors">立即咨询</Link></li>
              </ul>
            </div>
          </div>
          
          <div className="border-t border-gray-700 mt-12 pt-8">
            <div className="flex flex-col md:flex-row justify-between items-center">
              <div className="text-center md:text-left mb-4 md:mb-0">
                <p className="text-gray-400">&copy; 2025 indonesiapayments.com. 专注印尼支付解决方案.</p>
                <p className="text-sm text-gray-500 mt-2">为中国企业提供专业可靠的印尼数字支付接入服务</p>
              </div>
              <div className="flex space-x-6 text-sm text-gray-400">
                <span>印尼支付网关</span>
                <span>•</span>
                <span>OVO/DANA/GoPay</span>
                <span>•</span>
                <span>API接入</span>
              </div>
            </div>
          </div>
        </div>
      </footer>
    </div>
  )
}