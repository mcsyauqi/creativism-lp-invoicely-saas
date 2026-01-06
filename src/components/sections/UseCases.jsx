import { Palette, ShoppingBag, Building, Wrench, Quote } from 'lucide-react';

export default function UseCases() {
  const useCases = [
    {
      icon: Palette,
      iconColor: '#7C3AED',
      iconBg: '#7C3AED',
      title: 'Freelancer & Consultant',
      description:
        'Designer, developer, consultant - kirim invoice professional ke klien tanpa ribet. Track project payments dengan mudah.',
      quote:
        'Sebelumnya invoice pakai Word, sering telat dibayar karena klien lupa. Sekarang dengan auto reminder, rata-rata dibayar 3 hari lebih cepat.',
      user: 'Andi',
      role: 'Freelance Developer',
    },
    {
      icon: ShoppingBag,
      iconColor: '#EC4899',
      iconBg: '#EC4899',
      title: 'Online Sellers',
      description:
        'Jualan custom order yang butuh invoice? Buat invoice dengan item details, kirim ke customer, terima pembayaran.',
      quote:
        'Customer jadi lebih percaya karena invoice-nya keliatan professional. Plus payment link langsung, conversion naik.',
      user: 'Sinta',
      role: 'Custom Cake Business',
    },
    {
      icon: Building,
      iconColor: '#2563EB',
      iconBg: '#2563EB',
      title: 'Agencies & Studios',
      description:
        'Manage multiple clients dan projects. Buat invoice per project, track payment status, generate reports bulanan.',
      quote:
        'Finance team hemat 5 jam per minggu karena tidak perlu manual tracking dan reconciliation.',
      user: 'Budi',
      role: 'Creative Agency Owner',
    },
    {
      icon: Wrench,
      iconColor: '#F59E0B',
      iconBg: '#F59E0B',
      title: 'Service Providers',
      description:
        'Bengkel, salon, home service - buat invoice untuk setiap job, kirim ke customer untuk record keeping.',
      quote:
        'Customer appreciate dapat invoice proper. Bisnis keliatan lebih kredibel.',
      user: 'Hendra',
      role: 'Workshop Owner',
    },
  ];

  return (
    <section className="py-16 md:py-24 px-4 md:px-8 bg-[#F8FAFC]">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-[#1E293B] mb-6">
            Siapa yang Pakai <span className="text-[#2563EB]">Invoicepedia?</span>
          </h2>
          <p className="text-lg text-gray-600">
            Dari freelancer sampai small business, Invoicepedia membantu ribuan
            bisnis Indonesia mengelola invoice dengan lebih baik.
          </p>
        </div>

        {/* Use Case Cards */}
        <div className="grid md:grid-cols-2 gap-6 lg:gap-8">
          {useCases.map((useCase, index) => (
            <div
              key={index}
              className="bg-white rounded-2xl p-6 lg:p-8 border border-gray-100 hover:border-gray-200 hover:shadow-xl transition-all duration-300"
            >
              {/* Header */}
              <div className="flex items-start gap-4 mb-6">
                <div
                  className="w-14 h-14 rounded-xl flex items-center justify-center flex-shrink-0"
                  style={{ backgroundColor: `${useCase.iconBg}15` }}
                >
                  <useCase.icon
                    className="w-7 h-7"
                    style={{ color: useCase.iconColor }}
                  />
                </div>
                <div>
                  <h3 className="text-xl font-bold text-[#1E293B] mb-1">
                    {useCase.title}
                  </h3>
                  <p className="text-gray-600 text-sm">{useCase.description}</p>
                </div>
              </div>

              {/* Quote */}
              <div className="bg-[#F8FAFC] rounded-xl p-5 relative">
                <Quote
                  className="w-8 h-8 absolute -top-2 -left-2 opacity-10"
                  style={{ color: useCase.iconColor }}
                />
                <p className="text-gray-700 italic mb-4 relative z-10">
                  &ldquo;{useCase.quote}&rdquo;
                </p>
                <div className="flex items-center gap-3">
                  <div
                    className="w-10 h-10 rounded-full flex items-center justify-center text-white font-bold"
                    style={{ backgroundColor: useCase.iconBg }}
                  >
                    {useCase.user.charAt(0)}
                  </div>
                  <div>
                    <p className="font-medium text-[#1E293B]">{useCase.user}</p>
                    <p className="text-sm text-gray-500">{useCase.role}</p>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
