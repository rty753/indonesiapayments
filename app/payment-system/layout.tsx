import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: '印尼支付系统 - 搭建/出租/技术支持 | 成熟的印尼三方支付系统解决方案',
  description: '专业印尼支付系统服务商，提供印尼支付系统搭建、印尼支付系统出租、印尼三方支付系统技术支持。作为印尼支付通道运营方，我们的系统已服务500+企业，日处理100万+笔交易，系统稳定性99.9%。支持OVO、DANA、GoPay等主流印尼支付通道。',
  keywords: '印尼支付系统,印尼支付系统搭建,印尼支付系统出租,印尼三方支付系统,印尼支付通道,印尼支付,OVO支付,DANA支付,GoPay支付,印尼支付解决方案,印尼支付接入',
  authors: [{ name: 'Indonesia Payments' }],
  viewport: 'width=device-width, initial-scale=1',
  robots: 'index, follow',
  generator: 'Next.js',
  applicationName: 'Indonesia Payments System',
  referrer: 'origin-when-cross-origin',
  colorScheme: 'light',
  creator: 'Indonesia Payments Team',
  publisher: 'Indonesia Payments',
  formatDetection: {
    email: false,
    address: false,
    telephone: false,
  },
  openGraph: {
    title: '印尼支付系统 - 搭建/出租/技术支持 | 成熟的印尼三方支付系统解决方案',
    description: '专业印尼支付系统服务商，提供印尼支付系统搭建、印尼支付系统出租、印尼三方支付系统技术支持。支持OVO、DANA、GoPay等主流印尼支付通道，系统稳定性99.9%。',
    url: 'https://indonesiapayments.com/payment-system/',
    siteName: 'Indonesia Payments System',
    type: 'website',
    locale: 'zh_CN',
  },
  twitter: {
    card: 'summary_large_image',
    title: '印尼支付系统 - 搭建/出租/技术支持',
    description: '专业印尼支付系统服务商，提供印尼支付系统搭建、出租与技术支持服务。',
  },
  alternates: {
    canonical: 'https://indonesiapayments.com/payment-system/',
  },
}

export default function PaymentSystemLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return children
}
