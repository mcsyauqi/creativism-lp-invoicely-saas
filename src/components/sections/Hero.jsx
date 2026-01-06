import { CheckCircle, Play, ArrowRight } from 'lucide-react';

export default function Hero() {
  const trustItems = [
    'No credit card required',
    'Free forever plan',
    'Setup dalam 5 menit',
  ];

  const logos = [
    'Tokopedia Seller',
    'Shopee Seller',
    'Instagram Shop',
    'TikTok Shop',
    'Freelance ID',
  ];

  return (
    <section className="pt-24 pb-16 md:pt-32 md:pb-24 px-4 md:px-8 bg-gradient-to-b from-white to-[#F8FAFC]">
      <div className="max-w-7xl mx-auto">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left Content */}
          <div className="space-y-8">
            {/* Badge */}
            <div className="inline-flex items-center gap-2 bg-[#2563EB]/10 text-[#2563EB] px-4 py-2 rounded-full text-sm font-medium">
              <span className="w-2 h-2 bg-[#10B981] rounded-full animate-pulse"></span>
              Trusted by 10,000+ Indonesian Businesses
            </div>

            {/* Headline */}
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-extrabold text-[#1E293B] leading-tight">
              Buat Invoice Profesional dalam{' '}
              <span className="text-[#2563EB]">30 Detik</span>
            </h1>

            {/* Subheadline */}
            <p className="text-lg md:text-xl text-gray-600 leading-relaxed max-w-xl">
              Platform invoicing yang simple tapi powerful untuk UMKM Indonesia.
              Buat invoice, kirim ke klien, terima pembayaran online, track
              semua dalam satu dashboard.{' '}
              <span className="font-semibold text-[#10B981]">
                Gratis untuk selamanya.
              </span>
            </p>

            {/* CTAs */}
            <div className="flex flex-col sm:flex-row gap-4">
              <a
                href="#"
                className="inline-flex items-center justify-center gap-2 bg-[#2563EB] hover:bg-[#1D4ED8] text-white font-semibold py-4 px-8 rounded-lg transition-all duration-200 shadow-lg hover:shadow-xl text-lg"
              >
                Mulai Gratis Sekarang
                <ArrowRight className="w-5 h-5" />
              </a>
              <a
                href="#"
                className="inline-flex items-center justify-center gap-2 bg-white hover:bg-gray-50 text-[#1E293B] font-semibold py-4 px-8 rounded-lg border border-gray-200 transition-all duration-200 text-lg"
              >
                <Play className="w-5 h-5 text-[#2563EB]" />
                Lihat Demo
              </a>
            </div>

            {/* Trust Elements */}
            <div className="flex flex-wrap gap-4">
              {trustItems.map((item, index) => (
                <div key={index} className="flex items-center gap-2 text-gray-600">
                  <CheckCircle className="w-5 h-5 text-[#10B981]" />
                  <span className="text-sm">{item}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Right Content - Product Mockup */}
          <div className="relative">
            <div className="bg-white rounded-2xl shadow-2xl p-6 border border-gray-100">
              {/* Invoice Preview Mockup */}
              <div className="space-y-6">
                {/* Header */}
                <div className="flex justify-between items-start">
                  <div>
                    <div className="w-12 h-12 bg-[#2563EB] rounded-lg flex items-center justify-center mb-2">
                      <span className="text-white font-bold text-lg">IP</span>
                    </div>
                    <p className="text-sm text-gray-500">Your Business Name</p>
                  </div>
                  <div className="text-right">
                    <p className="text-2xl font-bold text-[#1E293B]">INVOICE</p>
                    <p className="text-sm text-gray-500">#INV-2024-001</p>
                  </div>
                </div>

                {/* Invoice Details */}
                <div className="grid grid-cols-2 gap-4 text-sm">
                  <div>
                    <p className="text-gray-500">Bill To:</p>
                    <p className="font-medium text-[#1E293B]">PT Client Indonesia</p>
                    <p className="text-gray-500">Jakarta, Indonesia</p>
                  </div>
                  <div className="text-right">
                    <p className="text-gray-500">Date: Jan 15, 2024</p>
                    <p className="text-gray-500">Due: Jan 30, 2024</p>
                  </div>
                </div>

                {/* Items Table */}
                <div className="border rounded-lg overflow-hidden">
                  <table className="w-full text-sm">
                    <thead className="bg-gray-50">
                      <tr>
                        <th className="text-left py-3 px-4 text-gray-600 font-medium">Item</th>
                        <th className="text-right py-3 px-4 text-gray-600 font-medium">Amount</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr className="border-t">
                        <td className="py-3 px-4 text-[#1E293B]">Web Design Services</td>
                        <td className="py-3 px-4 text-right text-[#1E293B]">Rp 5.000.000</td>
                      </tr>
                      <tr className="border-t">
                        <td className="py-3 px-4 text-[#1E293B]">Logo Design</td>
                        <td className="py-3 px-4 text-right text-[#1E293B]">Rp 2.500.000</td>
                      </tr>
                    </tbody>
                  </table>
                </div>

                {/* Total */}
                <div className="flex justify-between items-center pt-4 border-t">
                  <span className="font-semibold text-[#1E293B]">Total</span>
                  <span className="text-2xl font-bold text-[#2563EB]">Rp 7.500.000</span>
                </div>

                {/* Payment Button */}
                <button className="w-full bg-[#10B981] hover:bg-[#059669] text-white font-semibold py-3 rounded-lg transition-colors">
                  Bayar Sekarang
                </button>
              </div>
            </div>

            {/* Floating Elements */}
            <div className="absolute -top-4 -right-4 bg-white p-3 rounded-xl shadow-lg border border-gray-100 hidden lg:block">
              <div className="flex items-center gap-2">
                <div className="w-8 h-8 bg-[#10B981]/20 rounded-full flex items-center justify-center">
                  <CheckCircle className="w-4 h-4 text-[#10B981]" />
                </div>
                <div className="text-sm">
                  <p className="font-medium text-[#1E293B]">Payment Received!</p>
                  <p className="text-gray-500 text-xs">Just now</p>
                </div>
              </div>
            </div>

            <div className="absolute -bottom-4 -left-4 bg-white p-3 rounded-xl shadow-lg border border-gray-100 hidden lg:block">
              <div className="flex items-center gap-3">
                <div className="text-sm">
                  <p className="text-gray-500">Total Invoices</p>
                  <p className="font-bold text-[#1E293B]">Rp 125.5M</p>
                </div>
                <div className="w-16 h-8 bg-gradient-to-r from-[#2563EB] to-[#10B981] rounded-md opacity-20"></div>
              </div>
            </div>
          </div>
        </div>

        {/* Social Proof */}
        <div className="mt-16 pt-16 border-t border-gray-200">
          <p className="text-center text-gray-500 mb-8">Dipercaya oleh bisnis di seluruh Indonesia</p>
          <div className="flex flex-wrap justify-center items-center gap-8 md:gap-16 opacity-60">
            {logos.map((logo, index) => (
              <div key={index} className="text-lg font-semibold text-gray-400">
                {logo}
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
