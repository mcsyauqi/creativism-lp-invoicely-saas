import { Star, Users, FileText, TrendingUp, Award } from 'lucide-react';

export default function Testimonials() {
  const testimonials = [
    {
      stars: 5,
      quote:
        'Game changer untuk bisnis freelance saya. Dulu invoice pakai Excel dan follow up manual. Sekarang semua automated. Rata-rata dibayar 40% lebih cepat.',
      name: 'Reza Pratama',
      role: 'Freelance UI Designer',
      avatar: 'RP',
      metric: 'Dari rata-rata dibayar 14 hari jadi 8 hari',
      metricColor: '#10B981',
    },
    {
      stars: 5,
      quote:
        'Untuk harga Rp 99k/bulan, value-nya luar biasa. Unlimited invoice, reminder otomatis, reports yang berguna. ROI dalam minggu pertama.',
      name: 'Amanda Wijaya',
      role: 'Owner, Digital Agency',
      avatar: 'AW',
      metric: 'Save 5+ jam per minggu',
      metricColor: '#2563EB',
    },
    {
      stars: 5,
      quote:
        'Suka banget sama mobile app-nya. Bisa buat dan kirim invoice langsung dari lokasi client. Professional dan convenient.',
      name: 'Hendro Santoso',
      role: 'Home Service Provider',
      avatar: 'HS',
      metric: 'Create invoice on the go',
      metricColor: '#7C3AED',
    },
  ];

  const stats = [
    { icon: Users, value: '10,000+', label: 'businesses' },
    { icon: FileText, value: '500,000+', label: 'invoices sent' },
    { icon: TrendingUp, value: 'Rp 50B+', label: 'processed' },
    { icon: Award, value: '4.8/5', label: 'average rating' },
  ];

  return (
    <section id="testimonials" className="py-16 md:py-24 px-4 md:px-8 bg-white">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-[#1E293B] mb-6">
            <span className="text-[#2563EB]">10,000+</span> Bisnis Sudah Pakai
            Invoicepedia
          </h2>
          <p className="text-lg text-gray-600">
            Lihat apa kata mereka tentang pengalaman menggunakan Invoicepedia.
          </p>
        </div>

        {/* Testimonials Grid */}
        <div className="grid md:grid-cols-3 gap-6 lg:gap-8 mb-16">
          {testimonials.map((testimonial, index) => (
            <div
              key={index}
              className="bg-[#F8FAFC] rounded-2xl p-6 lg:p-8 hover:shadow-xl transition-all duration-300 border border-transparent hover:border-gray-200"
            >
              {/* Stars */}
              <div className="flex gap-1 mb-4">
                {[...Array(testimonial.stars)].map((_, i) => (
                  <Star
                    key={i}
                    className="w-5 h-5 text-[#F59E0B] fill-current"
                  />
                ))}
              </div>

              {/* Quote */}
              <p className="text-gray-700 mb-6 leading-relaxed">
                &ldquo;{testimonial.quote}&rdquo;
              </p>

              {/* Metric */}
              <div
                className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full text-sm font-medium mb-6"
                style={{
                  backgroundColor: `${testimonial.metricColor}15`,
                  color: testimonial.metricColor,
                }}
              >
                <TrendingUp className="w-4 h-4" />
                {testimonial.metric}
              </div>

              {/* Author */}
              <div className="flex items-center gap-3 pt-4 border-t border-gray-200">
                <div className="w-12 h-12 bg-[#2563EB] rounded-full flex items-center justify-center text-white font-bold">
                  {testimonial.avatar}
                </div>
                <div>
                  <p className="font-semibold text-[#1E293B]">
                    {testimonial.name}
                  </p>
                  <p className="text-sm text-gray-500">{testimonial.role}</p>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Stats */}
        <div className="bg-[#1E293B] rounded-2xl p-8 lg:p-12">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {stats.map((stat, index) => (
              <div key={index} className="text-center">
                <stat.icon className="w-8 h-8 text-[#2563EB] mx-auto mb-3" />
                <p className="text-3xl lg:text-4xl font-bold text-white mb-1">
                  {stat.value}
                </p>
                <p className="text-white/60 text-sm">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>

        {/* App Store Badges */}
        <div className="flex flex-col sm:flex-row justify-center items-center gap-4 mt-12">
          <a
            href="#"
            className="flex items-center gap-3 bg-[#1E293B] hover:bg-[#334155] text-white px-6 py-3 rounded-xl transition-colors"
          >
            <svg className="w-8 h-8" viewBox="0 0 24 24" fill="currentColor">
              <path d="M18.71 19.5c-.83 1.24-1.71 2.45-3.05 2.47-1.34.03-1.77-.79-3.29-.79-1.53 0-2 .77-3.27.82-1.31.05-2.3-1.32-3.14-2.53C4.25 17 2.94 12.45 4.7 9.39c.87-1.52 2.43-2.48 4.12-2.51 1.28-.02 2.5.87 3.29.87.78 0 2.26-1.07 3.81-.91.65.03 2.47.26 3.64 1.98-.09.06-2.17 1.28-2.15 3.81.03 3.02 2.65 4.03 2.68 4.04-.03.07-.42 1.44-1.38 2.83M13 3.5c.73-.83 1.94-1.46 2.94-1.5.13 1.17-.34 2.35-1.04 3.19-.69.85-1.83 1.51-2.95 1.42-.15-1.15.41-2.35 1.05-3.11z" />
            </svg>
            <div className="text-left">
              <p className="text-xs text-white/60">Download on the</p>
              <p className="font-semibold">App Store</p>
            </div>
          </a>
          <a
            href="#"
            className="flex items-center gap-3 bg-[#1E293B] hover:bg-[#334155] text-white px-6 py-3 rounded-xl transition-colors"
          >
            <svg className="w-8 h-8" viewBox="0 0 24 24" fill="currentColor">
              <path d="M3,20.5V3.5C3,2.91 3.34,2.39 3.84,2.15L13.69,12L3.84,21.85C3.34,21.6 3,21.09 3,20.5M16.81,15.12L6.05,21.34L14.54,12.85L16.81,15.12M20.16,10.81C20.5,11.08 20.75,11.5 20.75,12C20.75,12.5 20.53,12.9 20.18,13.18L17.89,14.5L15.39,12L17.89,9.5L20.16,10.81M6.05,2.66L16.81,8.88L14.54,11.15L6.05,2.66Z" />
            </svg>
            <div className="text-left">
              <p className="text-xs text-white/60">Get it on</p>
              <p className="font-semibold">Google Play</p>
            </div>
          </a>
        </div>
      </div>
    </section>
  );
}
