import type { Metadata } from 'next'
import { Inter } from 'next/font/google'
import './globals.css'

const inter = Inter({ subsets: ['latin'] })

export const metadata: Metadata = {
  title: '印尼支付网关接入指南2025 | OVO/DANA/GoPay全渠道解决方案',
  description: '专业印尼支付解决方案提供商，支持OVO、DANA、GoPay等主流钱包，覆盖2.7亿用户。提供API接入、技术支持、合规咨询一站式服务。7×24小时技术支持，最快24小时完成接入。立即获取免费测试账号！',
  keywords: '印尼支付,印尼支付网关,OVO支付,DANA支付,GoPay支付,印度尼西亚支付,支付接口,API接入',
  authors: [{ name: 'Indonesia Payments' }],
  viewport: 'width=device-width, initial-scale=1',
  robots: 'index, follow',
  generator: 'Next.js',
  applicationName: 'Indonesia Payments',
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
    title: '印尼支付网关接入指南2025 | OVO/DANA/GoPay全渠道解决方案',
    description: '专业印尼支付解决方案提供商，支持OVO、DANA、GoPay等主流钱包，覆盖2.7亿用户。提供API接入、技术支持、合规咨询一站式服务。',
    url: 'https://indonesiapayments.com/',
    siteName: 'Indonesia Payments',
    type: 'website',
    locale: 'zh_CN',
  },
  twitter: {
    card: 'summary_large_image',
    title: '印尼支付网关接入指南2025 | OVO/DANA/GoPay全渠道解决方案',
    description: '专业印尼支付解决方案提供商，支持OVO、DANA、GoPay等主流钱包，覆盖2.7亿用户。',
  },
  alternates: {
    canonical: 'https://indonesiapayments.com/',
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="zh">
      <body className={inter.className}>{children}</body>
    </html>
  )
}