'use client'

import { Shield, Zap, Users, CheckCircle, MessageSquare, Server, Code, Database, Lock, TrendingUp, Award, Layers, Settings, Clock, Headphones, Globe, Menu, X, Package, Wrench, BarChart, CreditCard } from 'lucide-react'
import Link from 'next/link'
import { useState } from 'react'

export default function PaymentSystemPage() {
  const [isMenuOpen, setIsMenuOpen] = useState(false)

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-purple-50">
      {/* Navigation */}
      <nav className="bg-white/95 backdrop-blur-sm shadow-lg sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-6">
          <div className="flex justify-between items-center py-4">
            <div className="flex items-center">
              <Link href="/" className="text-2xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
                印尼支付
              </Link>
            </div>

            <div className="hidden md:flex items-center space-x-8">
              <Link href="/" className="text-gray-700 hover:text-blue-600 transition-colors">首页</Link>
              <Link href="/payment-system" className="text-blue-600 font-semibold">印尼支付系统</Link>
              <Link href="/#payment-methods" className="text-gray-700 hover:text-blue-600 transition-colors">支付方式</Link>
              <Link href="/#features" className="text-gray-700 hover:text-blue-600 transition-colors">服务优势</Link>
              <Link href="/#pricing" className="text-gray-700 hover:text-blue-600 transition-colors">费率说明</Link>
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
                <Link href="/" className="text-gray-700 hover:text-blue-600">首页</Link>
                <Link href="/payment-system" className="text-blue-600 font-semibold">印尼支付系统</Link>
                <Link href="/#payment-methods" className="text-gray-700 hover:text-blue-600">支付方式</Link>
                <Link href="/#features" className="text-gray-700 hover:text-blue-600">服务优势</Link>
                <Link href="/#pricing" className="text-gray-700 hover:text-blue-600">费率说明</Link>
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
            专业印尼支付系统解决方案
          </h1>
          <p className="text-xl md:text-2xl text-gray-700 mb-6 max-w-4xl mx-auto leading-relaxed">
            成熟的印尼支付系统搭建、出租与技术支持服务。我们是印尼支付通道运营方与技术运营方，提供经过市场验证的印尼支付系统，助力企业快速进入印尼数字支付市场。
          </p>
          <p className="text-lg text-gray-600 mb-8 max-w-3xl mx-auto">
            从内部使用到对外出租，我们的印尼支付系统已服务数百家企业，支持OVO、DANA、GoPay等主流印尼支付通道，日处理交易量超过百万笔，系统稳定性达99.9%。
          </p>
          <div className="flex flex-wrap justify-center gap-4 mb-12">
            <div className="flex items-center gap-2 bg-white rounded-full px-6 py-3 shadow-lg">
              <CheckCircle className="w-5 h-5 text-green-500" />
              <span className="font-semibold">印尼支付系统搭建</span>
            </div>
            <div className="flex items-center gap-2 bg-white rounded-full px-6 py-3 shadow-lg">
              <CheckCircle className="w-5 h-5 text-blue-500" />
              <span className="font-semibold">印尼支付系统出租</span>
            </div>
            <div className="flex items-center gap-2 bg-white rounded-full px-6 py-3 shadow-lg">
              <CheckCircle className="w-5 h-5 text-purple-500" />
              <span className="font-semibold">印尼三方支付系统技术支持</span>
            </div>
          </div>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              href="https://t.me/zfxt5"
              className="bg-gradient-to-r from-blue-600 to-purple-600 text-white font-bold py-4 px-8 rounded-full text-lg hover:shadow-lg transform hover:-translate-y-1 transition-all duration-200 flex items-center gap-2 justify-center"
            >
              <MessageSquare className="w-5 h-5" />
              立即咨询印尼支付系统方案
            </Link>
            <Link
              href="#system-features"
              className="border-2 border-gray-300 text-gray-700 font-bold py-4 px-8 rounded-full text-lg hover:bg-gray-50 transition-all duration-200"
            >
              了解系统功能
            </Link>
          </div>
        </div>
      </section>

      {/* System Overview Section */}
      <section className="py-16 px-6 bg-white">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-4xl font-bold text-center mb-8 text-gray-800">
            印尼支付系统核心优势
          </h2>
          <p className="text-center text-lg text-gray-600 mb-16 max-w-3xl mx-auto">
            我们的印尼支付系统是经过多年市场验证的成熟产品，集成了印尼主流支付通道，提供完整的支付、结算、对账、风控等功能模块，可快速部署上线。
          </p>
          <div className="grid md:grid-cols-2 gap-12 items-center mb-16">
            <div>
              <h3 className="text-2xl font-bold mb-6 text-gray-800">成熟稳定的印尼支付系统</h3>
              <p className="text-gray-600 mb-4 leading-relaxed">
                作为印尼支付通道的运营方和技术运营方，我们深刻理解印尼支付市场的特点和需求。我们的印尼支付系统最初为内部业务开发使用，经过长期的实战检验和持续优化，现已发展成为功能完善、性能卓越的商用系统。
              </p>
              <p className="text-gray-600 mb-4 leading-relaxed">
                系统已成功应用于电商、游戏、直播、在线教育等多个行业，累计处理交易金额超过10亿美元。无论您需要印尼支付系统搭建、印尼支付系统出租，还是印尼三方支付系统技术支持，我们都能提供专业的解决方案。
              </p>
            </div>
            <div className="space-y-6">
              <div className="bg-gradient-to-r from-blue-50 to-blue-100 p-6 rounded-xl">
                <div className="flex items-center gap-4">
                  <TrendingUp className="w-8 h-8 text-blue-600" />
                  <div>
                    <h4 className="font-bold text-lg">日均交易量</h4>
                    <p className="text-gray-600">100万+ 笔交易</p>
                  </div>
                </div>
              </div>
              <div className="bg-gradient-to-r from-green-50 to-green-100 p-6 rounded-xl">
                <div className="flex items-center gap-4">
                  <Award className="w-8 h-8 text-green-600" />
                  <div>
                    <h4 className="font-bold text-lg">系统稳定性</h4>
                    <p className="text-gray-600">99.9% 系统可用性</p>
                  </div>
                </div>
              </div>
              <div className="bg-gradient-to-r from-purple-50 to-purple-100 p-6 rounded-xl">
                <div className="flex items-center gap-4">
                  <Users className="w-8 h-8 text-purple-600" />
                  <div>
                    <h4 className="font-bold text-lg">服务企业</h4>
                    <p className="text-gray-600">500+ 家企业客户</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Service Models Section */}
      <section className="py-20 px-6 bg-gray-50">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-4xl font-bold text-center mb-8 text-gray-800">
            三大服务模式满足不同需求
          </h2>
          <p className="text-center text-lg text-gray-600 mb-16 max-w-3xl mx-auto">
            无论您是需要独立部署印尼支付系统、快速租用印尼支付系统，还是寻求印尼三方支付系统的技术支持，我们都能为您提供最适合的解决方案。
          </p>
          <div className="grid md:grid-cols-3 gap-8">
            <div className="bg-white p-8 rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300">
              <div className="w-20 h-20 bg-blue-600 rounded-full flex items-center justify-center mx-auto mb-6">
                <Wrench className="w-10 h-10 text-white" />
              </div>
              <h3 className="text-2xl font-bold mb-4 text-center text-blue-800">印尼支付系统搭建</h3>
              <p className="text-gray-600 mb-6 text-center">为您定制化搭建专属的印尼支付系统，完全独立部署</p>
              <ul className="text-left text-gray-600 space-y-3 mb-6">
                <li className="flex items-start gap-2">
                  <CheckCircle className="w-4 h-4 text-green-500 flex-shrink-0 mt-1" />
                  <span>独立服务器部署，数据完全自主掌控</span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle className="w-4 h-4 text-green-500 flex-shrink-0 mt-1" />
                  <span>支持定制化功能开发，满足特殊业务需求</span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle className="w-4 h-4 text-green-500 flex-shrink-0 mt-1" />
                  <span>提供完整源码和技术文档，后续可自主维护</span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle className="w-4 h-4 text-green-500 flex-shrink-0 mt-1" />
                  <span>包含印尼支付通道对接，快速接入OVO/DANA/GoPay</span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle className="w-4 h-4 text-green-500 flex-shrink-0 mt-1" />
                  <span>提供系统培训和长期技术支持服务</span>
                </li>
              </ul>
              <div className="text-sm text-gray-500 mb-4 p-4 bg-blue-50 rounded-lg">
                <strong>适用场景：</strong>大型企业、对数据安全要求高、需要深度定制的客户
              </div>
              <Link
                href="https://t.me/zfxt5"
                className="block text-center bg-blue-600 text-white py-3 px-6 rounded-lg hover:bg-blue-700 transition-colors font-semibold"
              >
                咨询搭建方案
              </Link>
            </div>

            <div className="bg-gradient-to-br from-purple-50 to-blue-50 p-8 rounded-2xl shadow-xl border-2 border-purple-200 relative">
              <div className="absolute -top-4 left-1/2 transform -translate-x-1/2">
                <span className="bg-gradient-to-r from-purple-600 to-blue-600 text-white px-6 py-2 rounded-full text-sm font-semibold">最受欢迎</span>
              </div>
              <div className="w-20 h-20 bg-purple-600 rounded-full flex items-center justify-center mx-auto mb-6">
                <Package className="w-10 h-10 text-white" />
              </div>
              <h3 className="text-2xl font-bold mb-4 text-center text-purple-800">印尼支付系统出租</h3>
              <p className="text-gray-600 mb-6 text-center">快速接入成熟的印尼支付系统，低成本开展业务</p>
              <ul className="text-left text-gray-600 space-y-3 mb-6">
                <li className="flex items-start gap-2">
                  <CheckCircle className="w-4 h-4 text-green-500 flex-shrink-0 mt-1" />
                  <span>即开即用，最快24小时完成系统对接</span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle className="w-4 h-4 text-green-500 flex-shrink-0 mt-1" />
                  <span>无需开发维护，我们负责系统稳定运行</span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle className="w-4 h-4 text-green-500 flex-shrink-0 mt-1" />
                  <span>独立商户后台，完整的数据分析和报表功能</span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle className="w-4 h-4 text-green-500 flex-shrink-0 mt-1" />
                  <span>按月或按年付费，灵活的计费模式</span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle className="w-4 h-4 text-green-500 flex-shrink-0 mt-1" />
                  <span>系统持续更新升级，自动享受新功能</span>
                </li>
              </ul>
              <div className="text-sm text-gray-600 mb-4 p-4 bg-purple-50 rounded-lg">
                <strong>适用场景：</strong>中小型企业、初创公司、需要快速上线的客户
              </div>
              <Link
                href="https://t.me/zfxt5"
                className="block text-center bg-gradient-to-r from-purple-600 to-blue-600 text-white py-3 px-6 rounded-lg hover:shadow-lg transition-all font-semibold"
              >
                咨询出租价格
              </Link>
            </div>

            <div className="bg-white p-8 rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300">
              <div className="w-20 h-20 bg-green-600 rounded-full flex items-center justify-center mx-auto mb-6">
                <Headphones className="w-10 h-10 text-white" />
              </div>
              <h3 className="text-2xl font-bold mb-4 text-center text-green-800">印尼三方支付系统技术支持</h3>
              <p className="text-gray-600 mb-6 text-center">为您现有的印尼支付系统提供专业技术支持</p>
              <ul className="text-left text-gray-600 space-y-3 mb-6">
                <li className="flex items-start gap-2">
                  <CheckCircle className="w-4 h-4 text-green-500 flex-shrink-0 mt-1" />
                  <span>系统问题排查与故障修复，快速响应</span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle className="w-4 h-4 text-green-500 flex-shrink-0 mt-1" />
                  <span>性能优化与架构升级建议，提升系统效率</span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle className="w-4 h-4 text-green-500 flex-shrink-0 mt-1" />
                  <span>新支付通道对接协助，扩展支付方式</span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle className="w-4 h-4 text-green-500 flex-shrink-0 mt-1" />
                  <span>安全审计与风控策略优化，保障资金安全</span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle className="w-4 h-4 text-green-500 flex-shrink-0 mt-1" />
                  <span>7×24小时技术支持，中文服务团队</span>
                </li>
              </ul>
              <div className="text-sm text-gray-500 mb-4 p-4 bg-green-50 rounded-lg">
                <strong>适用场景：</strong>已有印尼支付系统、需要专业技术支持的客户
              </div>
              <Link
                href="https://t.me/zfxt5"
                className="block text-center bg-green-600 text-white py-3 px-6 rounded-lg hover:bg-green-700 transition-colors font-semibold"
              >
                咨询技术支持
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* System Features Section */}
      <section id="system-features" className="py-20 px-6 bg-white">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-4xl font-bold text-center mb-8 text-gray-800">
            印尼支付系统完整功能模块
          </h2>
          <p className="text-center text-lg text-gray-600 mb-16 max-w-3xl mx-auto">
            我们的印尼支付系统提供从收款、结算到风控、数据分析的全流程功能，打造完整的印尼支付生态系统。
          </p>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            <div className="bg-gray-50 p-8 rounded-2xl hover:shadow-xl transition-all duration-300">
              <div className="flex items-center gap-4 mb-4">
                <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center">
                  <CreditCard className="w-6 h-6 text-blue-600" />
                </div>
                <h3 className="text-xl font-bold">多通道支付收款</h3>
              </div>
              <p className="text-gray-600 mb-4">集成印尼主流支付通道，包括OVO、DANA、GoPay数字钱包，以及银行转账、便利店支付等多种方式，覆盖所有印尼支付场景。</p>
              <ul className="text-sm text-gray-500 space-y-1">
                <li>• 数字钱包支付（OVO/DANA/GoPay）</li>
                <li>• 银行直连转账（主要印尼银行）</li>
                <li>• 便利店代收（Indomaret/Alfamart）</li>
                <li>• 信用卡/借记卡支付</li>
              </ul>
            </div>

            <div className="bg-gray-50 p-8 rounded-2xl hover:shadow-xl transition-all duration-300">
              <div className="flex items-center gap-4 mb-4">
                <div className="w-12 h-12 bg-purple-100 rounded-lg flex items-center justify-center">
                  <BarChart className="w-6 h-6 text-purple-600" />
                </div>
                <h3 className="text-xl font-bold">智能订单管理</h3>
              </div>
              <p className="text-gray-600 mb-4">完整的订单生命周期管理，从创建、支付、到结算、退款，全流程可视化跟踪，支持批量操作和自动化处理。</p>
              <ul className="text-sm text-gray-500 space-y-1">
                <li>• 实时订单状态追踪</li>
                <li>• 订单搜索与筛选</li>
                <li>• 批量导出与报表</li>
                <li>• 自动化退款处理</li>
              </ul>
            </div>

            <div className="bg-gray-50 p-8 rounded-2xl hover:shadow-xl transition-all duration-300">
              <div className="flex items-center gap-4 mb-4">
                <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center">
                  <Database className="w-6 h-6 text-green-600" />
                </div>
                <h3 className="text-xl font-bold">财务结算系统</h3>
              </div>
              <p className="text-gray-600 mb-4">支持T+0实时结算和T+1结算，自动化对账功能，提供详细的财务报表和资金流水，确保账目清晰准确。</p>
              <ul className="text-sm text-gray-500 space-y-1">
                <li>• T+0/T+1灵活结算</li>
                <li>• 自动对账与差异处理</li>
                <li>• 财务报表生成</li>
                <li>• 多币种支持</li>
              </ul>
            </div>

            <div className="bg-gray-50 p-8 rounded-2xl hover:shadow-xl transition-all duration-300">
              <div className="flex items-center gap-4 mb-4">
                <div className="w-12 h-12 bg-red-100 rounded-lg flex items-center justify-center">
                  <Shield className="w-6 h-6 text-red-600" />
                </div>
                <h3 className="text-xl font-bold">风控安全体系</h3>
              </div>
              <p className="text-gray-600 mb-4">多层次风控策略，实时交易监控，智能反欺诈系统，保障每一笔交易的安全性，有效防范各类支付风险。</p>
              <ul className="text-sm text-gray-500 space-y-1">
                <li>• 实时风险评估</li>
                <li>• 反欺诈规则引擎</li>
                <li>• 异常交易预警</li>
                <li>• 黑名单管理</li>
              </ul>
            </div>

            <div className="bg-gray-50 p-8 rounded-2xl hover:shadow-xl transition-all duration-300">
              <div className="flex items-center gap-4 mb-4">
                <div className="w-12 h-12 bg-orange-100 rounded-lg flex items-center justify-center">
                  <Code className="w-6 h-6 text-orange-600" />
                </div>
                <h3 className="text-xl font-bold">开发者接口</h3>
              </div>
              <p className="text-gray-600 mb-4">提供完整的RESTful API接口和多语言SDK，支持PHP、Java、Python、Node.js等，详细的技术文档，快速完成集成。</p>
              <ul className="text-sm text-gray-500 space-y-1">
                <li>• RESTful API设计</li>
                <li>• 多语言SDK支持</li>
                <li>• Webhook回调通知</li>
                <li>• 沙盒测试环境</li>
              </ul>
            </div>

            <div className="bg-gray-50 p-8 rounded-2xl hover:shadow-xl transition-all duration-300">
              <div className="flex items-center gap-4 mb-4">
                <div className="w-12 h-12 bg-teal-100 rounded-lg flex items-center justify-center">
                  <Settings className="w-6 h-6 text-teal-600" />
                </div>
                <h3 className="text-xl font-bold">商户管理平台</h3>
              </div>
              <p className="text-gray-600 mb-4">功能强大的商户管理后台，支持多商户、多门店管理，灵活的权限配置，实时数据看板，全方位业务监控。</p>
              <ul className="text-sm text-gray-500 space-y-1">
                <li>• 多商户体系</li>
                <li>• 灵活权限管理</li>
                <li>• 实时数据看板</li>
                <li>• 自定义报表</li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Technical Architecture Section */}
      <section className="py-20 px-6 bg-gray-50">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-4xl font-bold text-center mb-8 text-gray-800">
            企业级技术架构保障
          </h2>
          <p className="text-center text-lg text-gray-600 mb-16 max-w-3xl mx-auto">
            印尼支付系统采用先进的分布式架构设计，确保高并发、高可用、高安全性，为您的业务提供坚实的技术保障。
          </p>
          <div className="grid md:grid-cols-2 gap-8 mb-12">
            <div className="bg-white p-8 rounded-2xl shadow-lg">
              <div className="flex items-center gap-4 mb-6">
                <Server className="w-10 h-10 text-blue-600" />
                <h3 className="text-2xl font-bold">分布式架构设计</h3>
              </div>
              <p className="text-gray-600 mb-4 leading-relaxed">
                印尼支付系统采用微服务架构，各功能模块独立部署，易于扩展和维护。支持水平扩展，轻松应对业务增长带来的高并发访问需求。
              </p>
              <ul className="text-gray-600 space-y-2">
                <li className="flex items-center gap-2">
                  <CheckCircle className="w-4 h-4 text-green-500" />
                  <span>微服务架构，模块化设计</span>
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle className="w-4 h-4 text-green-500" />
                  <span>负载均衡，自动扩缩容</span>
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle className="w-4 h-4 text-green-500" />
                  <span>分布式缓存，提升响应速度</span>
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle className="w-4 h-4 text-green-500" />
                  <span>消息队列，异步处理任务</span>
                </li>
              </ul>
            </div>

            <div className="bg-white p-8 rounded-2xl shadow-lg">
              <div className="flex items-center gap-4 mb-6">
                <Lock className="w-10 h-10 text-purple-600" />
                <h3 className="text-2xl font-bold">多重安全防护</h3>
              </div>
              <p className="text-gray-600 mb-4 leading-relaxed">
                印尼支付系统采用银行级安全标准，从传输、存储到处理，全链路加密保护。通过PCI DSS认证，符合印尼央行监管要求。
              </p>
              <ul className="text-gray-600 space-y-2">
                <li className="flex items-center gap-2">
                  <CheckCircle className="w-4 h-4 text-green-500" />
                  <span>HTTPS/TLS 1.3加密传输</span>
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle className="w-4 h-4 text-green-500" />
                  <span>敏感数据加密存储</span>
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle className="w-4 h-4 text-green-500" />
                  <span>数字签名防篡改</span>
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle className="w-4 h-4 text-green-500" />
                  <span>IP白名单与访问控制</span>
                </li>
              </ul>
            </div>

            <div className="bg-white p-8 rounded-2xl shadow-lg">
              <div className="flex items-center gap-4 mb-6">
                <Layers className="w-10 h-10 text-green-600" />
                <h3 className="text-2xl font-bold">高可用容灾体系</h3>
              </div>
              <p className="text-gray-600 mb-4 leading-relaxed">
                印尼支付系统部署在多个数据中心，实现异地容灾备份，确保99.9%系统可用性。自动故障切换，保障业务连续性。
              </p>
              <ul className="text-gray-600 space-y-2">
                <li className="flex items-center gap-2">
                  <CheckCircle className="w-4 h-4 text-green-500" />
                  <span>多数据中心部署</span>
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle className="w-4 h-4 text-green-500" />
                  <span>实时数据备份</span>
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle className="w-4 h-4 text-green-500" />
                  <span>自动故障检测与切换</span>
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle className="w-4 h-4 text-green-500" />
                  <span>数据库主从热备</span>
                </li>
              </ul>
            </div>

            <div className="bg-white p-8 rounded-2xl shadow-lg">
              <div className="flex items-center gap-4 mb-6">
                <Zap className="w-10 h-10 text-orange-600" />
                <h3 className="text-2xl font-bold">卓越性能表现</h3>
              </div>
              <p className="text-gray-600 mb-4 leading-relaxed">
                印尼支付系统经过深度性能优化，支付接口响应时间小于100ms，可支撑每秒万级交易处理，轻松应对业务高峰。
              </p>
              <ul className="text-gray-600 space-y-2">
                <li className="flex items-center gap-2">
                  <CheckCircle className="w-4 h-4 text-green-500" />
                  <span>API响应时间 &lt; 100ms</span>
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle className="w-4 h-4 text-green-500" />
                  <span>支持10000+ TPS</span>
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle className="w-4 h-4 text-green-500" />
                  <span>数据库读写分离</span>
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle className="w-4 h-4 text-green-500" />
                  <span>CDN加速静态资源</span>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Why Choose Us Section */}
      <section className="py-20 px-6 bg-white">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-4xl font-bold text-center mb-8 text-gray-800">
            为什么选择我们的印尼支付系统
          </h2>
          <p className="text-center text-lg text-gray-600 mb-16 max-w-3xl mx-auto">
            作为印尼支付通道运营方和技术运营方，我们拥有其他服务商无法比拟的优势，为您提供最专业的印尼支付系统解决方案。
          </p>
          <div className="grid md:grid-cols-2 gap-12 items-center mb-16">
            <div className="space-y-6">
              <div className="flex gap-4">
                <div className="flex-shrink-0">
                  <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center">
                    <Award className="w-6 h-6 text-blue-600" />
                  </div>
                </div>
                <div>
                  <h3 className="text-xl font-bold mb-2">通道运营方直接对接</h3>
                  <p className="text-gray-600">我们既是印尼支付通道运营方，也是技术运营方，省去中间环节，费率更优惠，结算更快捷，技术支持更及时。</p>
                </div>
              </div>
              <div className="flex gap-4">
                <div className="flex-shrink-0">
                  <div className="w-12 h-12 bg-purple-100 rounded-lg flex items-center justify-center">
                    <CheckCircle className="w-6 h-6 text-purple-600" />
                  </div>
                </div>
                <div>
                  <h3 className="text-xl font-bold mb-2">经市场验证的成熟系统</h3>
                  <p className="text-gray-600">印尼支付系统已稳定运行多年，服务500+企业客户，日处理百万笔交易，系统成熟度和稳定性经过充分验证。</p>
                </div>
              </div>
              <div className="flex gap-4">
                <div className="flex-shrink-0">
                  <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center">
                    <Clock className="w-6 h-6 text-green-600" />
                  </div>
                </div>
                <div>
                  <h3 className="text-xl font-bold mb-2">快速部署上线</h3>
                  <p className="text-gray-600">无论是印尼支付系统搭建还是系统出租，我们都能提供快速的部署服务，最快24小时即可上线，不错过任何商机。</p>
                </div>
              </div>
              <div className="flex gap-4">
                <div className="flex-shrink-0">
                  <div className="w-12 h-12 bg-orange-100 rounded-lg flex items-center justify-center">
                    <Headphones className="w-6 h-6 text-orange-600" />
                  </div>
                </div>
                <div>
                  <h3 className="text-xl font-bold mb-2">专业技术支持团队</h3>
                  <p className="text-gray-600">7×24小时中文技术支持，拥有丰富印尼支付行业经验的专业团队，为您的印尼三方支付系统提供全方位技术支持。</p>
                </div>
              </div>
            </div>
            <div className="bg-gradient-to-br from-blue-50 to-purple-50 p-8 rounded-2xl">
              <h3 className="text-2xl font-bold mb-6 text-center">系统核心数据</h3>
              <div className="space-y-4">
                <div className="bg-white p-4 rounded-xl">
                  <div className="text-3xl font-bold text-blue-600 mb-1">500+</div>
                  <div className="text-gray-600">服务企业客户</div>
                </div>
                <div className="bg-white p-4 rounded-xl">
                  <div className="text-3xl font-bold text-purple-600 mb-1">100万+</div>
                  <div className="text-gray-600">日均交易笔数</div>
                </div>
                <div className="bg-white p-4 rounded-xl">
                  <div className="text-3xl font-bold text-green-600 mb-1">99.9%</div>
                  <div className="text-gray-600">系统可用性</div>
                </div>
                <div className="bg-white p-4 rounded-xl">
                  <div className="text-3xl font-bold text-orange-600 mb-1">24小时</div>
                  <div className="text-gray-600">最快上线时间</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Case Studies Section */}
      <section className="py-20 px-6 bg-gray-50">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-4xl font-bold text-center mb-8 text-gray-800">
            印尼支付系统应用案例
          </h2>
          <p className="text-center text-lg text-gray-600 mb-16 max-w-3xl mx-auto">
            我们的印尼支付系统已成功应用于多个行业领域，帮助企业快速拓展印尼市场，实现业务增长。
          </p>
          <div className="grid md:grid-cols-3 gap-8">
            <div className="bg-white p-6 rounded-2xl shadow-lg">
              <div className="text-4xl mb-4">🛒</div>
              <h3 className="text-xl font-bold mb-3">电商行业</h3>
              <p className="text-gray-600 mb-4">为跨境电商平台提供印尼支付系统出租服务，支持OVO、DANA等主流支付方式，提升用户支付成功率30%。</p>
              <div className="text-sm text-blue-600 font-semibold">日均订单: 50,000+</div>
            </div>
            <div className="bg-white p-6 rounded-2xl shadow-lg">
              <div className="text-4xl mb-4">🎮</div>
              <h3 className="text-xl font-bold mb-3">游戏行业</h3>
              <p className="text-gray-600 mb-4">为手游公司搭建独立的印尼支付系统，支持游戏内购和充值，降低支付成本，提升玩家充值体验。</p>
              <div className="text-sm text-blue-600 font-semibold">月流水: 500万美元+</div>
            </div>
            <div className="bg-white p-6 rounded-2xl shadow-lg">
              <div className="text-4xl mb-4">📱</div>
              <h3 className="text-xl font-bold mb-3">社交应用</h3>
              <p className="text-gray-600 mb-4">为直播平台提供印尼三方支付系统技术支持，优化支付流程，降低延迟，提升礼物打赏转化率。</p>
              <div className="text-sm text-blue-600 font-semibold">支付成功率: 98%+</div>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="py-20 px-6 bg-white">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-4xl font-bold text-center mb-8 text-gray-800">
            印尼支付系统常见问题
          </h2>
          <p className="text-center text-lg text-gray-600 mb-16">
            关于印尼支付系统搭建、出租和技术支持的常见问题解答
          </p>

          <div className="space-y-6">
            <div className="bg-gray-50 rounded-2xl p-8">
              <h3 className="text-xl font-bold mb-4 text-gray-800">1. 印尼支付系统搭建需要多长时间？</h3>
              <p className="text-gray-600 leading-relaxed">
                印尼支付系统搭建非常快速，标准版印尼支付系统搭建通常只需要1-2天即可完成，包括系统部署、通道对接、测试验收等环节。我们拥有成熟的部署流程和自动化工具，能够帮助您在最短时间内快速上线。即使需要定制化开发，我们也能在很短的时间内完成交付。
              </p>
            </div>

            <div className="bg-gray-50 rounded-2xl p-8">
              <h3 className="text-xl font-bold mb-4 text-gray-800">2. 印尼支付系统出租的费用如何计算？</h3>
              <p className="text-gray-600 leading-relaxed">
                印尼支付系统出租价格非常实惠，主要分为两部分：服务器费用（按月收取）和系统维护费（按交易量计费，也就是跑量费用，最低可达千1）。我们的定价透明合理，性价比极高。具体价格请联系Telegram客服(@zfxt5)获取最新的优惠活动和详细报价，我们会根据您的业务需求提供最合适的方案。
              </p>
            </div>

            <div className="bg-gray-50 rounded-2xl p-8">
              <h3 className="text-xl font-bold mb-4 text-gray-800">3. 印尼支付系统支持哪些支付通道？</h3>
              <p className="text-gray-600 leading-relaxed">
                我们的印尼支付系统支持印尼市场所有主流支付通道，包括OVO、DANA、GoPay三大数字钱包（覆盖80%+市场份额），以及BCA、Mandiri等主要银行转账，Indomaret、Alfamart便利店支付，Visa、MasterCard信用卡支付等。作为印尼支付通道运营方，我们能提供最优的通道费率和最快的结算速度。
              </p>
            </div>

            <div className="bg-gray-50 rounded-2xl p-8">
              <h3 className="text-xl font-bold mb-4 text-gray-800">4. 印尼三方支付系统技术支持包含哪些服务？</h3>
              <p className="text-gray-600 leading-relaxed">
                印尼三方支付系统技术支持包括：系统问题诊断与修复、性能优化建议、新支付通道对接协助、安全审计与风控优化、系统升级与功能扩展、7×24小时技术支持等全方位服务。我们的技术团队拥有丰富的印尼支付行业经验，能够快速解决各类技术问题，保障您的印尼支付系统稳定运行。
              </p>
            </div>

            <div className="bg-gray-50 rounded-2xl p-8">
              <h3 className="text-xl font-bold mb-4 text-gray-800">5. 印尼支付系统的安全性如何保障？</h3>
              <p className="text-gray-600 leading-relaxed">
                我们的印尼支付系统采用银行级安全标准，通过PCI DSS Level 1认证，严格符合印尼央行监管要求。系统采用HTTPS/TLS加密传输、数据加密存储、数字签名防篡改、多层次风控体系等安全措施。同时，我们提供实时交易监控、异常预警、反欺诈系统等安全服务，全方位保护交易安全。
              </p>
            </div>

            <div className="bg-gray-50 rounded-2xl p-8">
              <h3 className="text-xl font-bold mb-4 text-gray-800">6. 可以先试用印尼支付系统吗？</h3>
              <p className="text-gray-600 leading-relaxed">
                完全可以！我们提供完整的演示系统供您试用。如果您愿意，您可以使用我们的演示系统进行全面的测试，不限时间，直到您完全满意为止。演示系统包含所有核心功能，支持真实的印尼支付通道对接测试。您可以在演示系统中完成所有技术对接、业务流程测试和功能验证，确保系统完全符合您的需求后再正式使用。
              </p>
            </div>
          </div>

          <div className="text-center mt-12">
            <p className="text-gray-600 mb-6">还有其他关于印尼支付系统的问题？</p>
            <Link
              href="https://t.me/zfxt5"
              className="bg-gradient-to-r from-blue-600 to-purple-600 text-white font-bold py-4 px-8 rounded-full text-lg hover:shadow-lg transform hover:-translate-y-1 transition-all duration-200 inline-flex items-center gap-2"
            >
              <MessageSquare className="w-5 h-5" />
              立即咨询印尼支付系统专家
            </Link>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 px-6 bg-gradient-to-r from-blue-600 to-purple-600 text-white">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-4xl font-bold mb-8">
            开启您的印尼支付系统之旅
          </h2>
          <p className="text-xl mb-4 opacity-90">
            印尼支付系统搭建 | 印尼支付系统出租 | 印尼三方支付系统技术支持
          </p>
          <p className="text-lg mb-8 opacity-80">
            免费咨询，快速响应，专业团队为您定制最适合的印尼支付解决方案
          </p>
          <Link
            href="https://t.me/zfxt5"
            className="bg-white text-blue-600 font-bold py-4 px-8 rounded-full text-lg hover:shadow-lg transform hover:-translate-y-1 transition-all duration-200 inline-flex items-center gap-2"
          >
            <MessageSquare className="w-5 h-5" />
            立即咨询印尼支付系统方案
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
                专业的印尼支付系统服务商，提供印尼支付系统搭建、印尼支付系统出租、印尼三方支付系统技术支持等全方位服务。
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
              <h4 className="font-bold mb-4 text-white">核心服务</h4>
              <ul className="space-y-3 text-gray-400">
                <li className="hover:text-white transition-colors">印尼支付系统搭建</li>
                <li className="hover:text-white transition-colors">印尼支付系统出租</li>
                <li className="hover:text-white transition-colors">印尼三方支付系统技术支持</li>
                <li className="hover:text-white transition-colors">印尼支付通道接入</li>
                <li className="hover:text-white transition-colors">印尼支付解决方案</li>
              </ul>
            </div>
            <div>
              <h4 className="font-bold mb-4 text-white">支付通道</h4>
              <ul className="space-y-3 text-gray-400">
                <li className="hover:text-white transition-colors">OVO数字钱包</li>
                <li className="hover:text-white transition-colors">DANA移动支付</li>
                <li className="hover:text-white transition-colors">GoPay支付</li>
                <li className="hover:text-white transition-colors">印尼银行转账</li>
                <li className="hover:text-white transition-colors">便利店支付</li>
              </ul>
            </div>
            <div>
              <h4 className="font-bold mb-4 text-white">快速链接</h4>
              <ul className="space-y-3 text-gray-400">
                <li><Link href="/" className="hover:text-white transition-colors">首页</Link></li>
                <li><Link href="/payment-system" className="hover:text-white transition-colors">印尼支付系统</Link></li>
                <li><Link href="/#payment-methods" className="hover:text-white transition-colors">支付方式</Link></li>
                <li><Link href="/#features" className="hover:text-white transition-colors">服务优势</Link></li>
                <li><Link href="https://t.me/zfxt5" className="hover:text-white transition-colors">立即咨询</Link></li>
              </ul>
            </div>
          </div>

          <div className="border-t border-gray-700 mt-12 pt-8">
            <div className="flex flex-col md:flex-row justify-between items-center">
              <div className="text-center md:text-left mb-4 md:mb-0">
                <p className="text-gray-400">&copy; 2025 indonesiapayments.com. 专注印尼支付系统解决方案.</p>
                <p className="text-sm text-gray-500 mt-2">印尼支付系统搭建 | 印尼支付系统出租 | 印尼三方支付系统技术支持</p>
              </div>
              <div className="flex space-x-6 text-sm text-gray-400">
                <span>印尼支付系统</span>
                <span>•</span>
                <span>印尼支付通道</span>
                <span>•</span>
                <span>技术运营方</span>
              </div>
            </div>
          </div>
        </div>
      </footer>
    </div>
  )
}
