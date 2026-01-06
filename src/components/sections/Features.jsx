import {
  LayoutTemplate,
  Send,
  CreditCard,
  Bell,
  BarChart3,
  Users,
  Globe,
  Smartphone,
} from 'lucide-react';

export default function Features() {
  const features = [
    {
      icon: LayoutTemplate,
      title: 'Template Invoice Professional',
      description:
        '10+ template yang bisa di-customize dengan logo dan branding Anda. Langsung terlihat professional tanpa perlu design skill.',
      highlight: '10+ templates',
    },
    {
      icon: Send,
      title: 'Kirim Langsung ke Klien',
      description:
        'Kirim invoice via email atau WhatsApp dengan satu klik. Klien terima invoice yang bisa langsung di-view dan bayar.',
      highlight: '1-click send',
    },
    {
      icon: CreditCard,
      title: 'Terima Pembayaran Online',
      description:
        'Integrasi dengan bank transfer, e-wallet (GoPay, OVO, Dana), dan kartu kredit. Klien bayar, uang langsung masuk.',
      highlight: 'All payment methods',
    },
    {
      icon: Bell,
      title: 'Reminder Otomatis',
      description:
        'Set reminder otomatis untuk invoice yang belum dibayar. Tidak perlu awkward follow up manual.',
      highlight: 'Auto follow-up',
    },
    {
      icon: BarChart3,
      title: 'Dashboard Real-Time',
      description:
        'Lihat semua invoice dalam satu view. Filter by status, klien, tanggal. Export report untuk accounting.',
      highlight: 'Full visibility',
    },
    {
      icon: Users,
      title: 'Database Klien',
      description:
        'Simpan data klien sekali, pakai berulang. History invoice per klien, outstanding balance, payment behavior.',
      highlight: 'Client CRM',
    },
    {
      icon: Globe,
      title: 'Multi Currency Support',
      description:
        'Buat invoice dalam Rupiah, USD, SGD, atau currency lain. Automatic conversion rate.',
      highlight: '50+ currencies',
    },
    {
      icon: Smartphone,
      title: 'Mobile App',
      description:
        'Buat dan kirim invoice dari HP. Terima notification saat dibayar. iOS dan Android.',
      highlight: 'iOS & Android',
    },
  ];

  return (
    <section id="features" className="py-16 md:py-24 px-4 md:px-8 bg-[#F8FAFC]">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-[#1E293B] mb-6">
            Semua yang Anda Butuhkan untuk{' '}
            <span className="text-[#2563EB]">Invoicing</span>
          </h2>
          <p className="text-lg text-gray-600">
            Powerful features, simple interface. Semua yang Anda butuhkan untuk
            mengelola invoice dan pembayaran dalam satu platform.
          </p>
        </div>

        {/* Features Grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {features.map((feature, index) => (
            <div
              key={index}
              className="group bg-white hover:bg-[#2563EB] rounded-2xl p-6 transition-all duration-300 border border-gray-100 hover:border-[#2563EB] hover:shadow-xl cursor-default"
            >
              {/* Icon */}
              <div className="w-12 h-12 bg-[#2563EB]/10 group-hover:bg-white/20 rounded-xl flex items-center justify-center mb-4 transition-colors">
                <feature.icon className="w-6 h-6 text-[#2563EB] group-hover:text-white transition-colors" />
              </div>

              {/* Highlight Badge */}
              <span className="inline-block text-xs font-medium text-[#2563EB] group-hover:text-white/80 bg-[#2563EB]/10 group-hover:bg-white/20 px-2 py-1 rounded mb-3 transition-colors">
                {feature.highlight}
              </span>

              {/* Title */}
              <h3 className="text-lg font-semibold text-[#1E293B] group-hover:text-white mb-2 transition-colors">
                {feature.title}
              </h3>

              {/* Description */}
              <p className="text-gray-600 group-hover:text-white/80 text-sm leading-relaxed transition-colors">
                {feature.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
