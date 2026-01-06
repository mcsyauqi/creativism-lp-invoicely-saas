import { UserPlus, FileText, Send, CheckCircle, ArrowRight } from 'lucide-react';

export default function HowItWorks() {
  const steps = [
    {
      number: '01',
      icon: UserPlus,
      title: 'Daftar Gratis',
      description:
        'Sign up dengan email atau Google. Tidak perlu kartu kredit. Langsung bisa pakai.',
      time: '30 detik',
      color: '#2563EB',
    },
    {
      number: '02',
      icon: FileText,
      title: 'Buat Invoice',
      description:
        'Pilih template, isi detail klien dan items. Preview sebelum kirim.',
      time: '2 menit',
      color: '#7C3AED',
    },
    {
      number: '03',
      icon: Send,
      title: 'Kirim ke Klien',
      description:
        'Kirim via email atau WhatsApp. Klien terima link ke invoice professional.',
      time: '1 klik',
      color: '#0891B2',
    },
    {
      number: '04',
      icon: CheckCircle,
      title: 'Terima Pembayaran',
      description:
        'Klien klik bayar, pilih metode, selesai. Anda dapat notification dan uang masuk.',
      time: 'Instant',
      color: '#10B981',
    },
  ];

  return (
    <section className="py-16 md:py-24 px-4 md:px-8 bg-white">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-[#1E293B] mb-6">
            Semudah <span className="text-[#2563EB]">1-2-3</span>
          </h2>
          <p className="text-lg text-gray-600">
            Dari daftar sampai terima uang, hanya butuh beberapa menit.
          </p>
        </div>

        {/* Steps */}
        <div className="relative">
          {/* Connection Line - Desktop */}
          <div className="hidden lg:block absolute top-24 left-0 right-0 h-0.5 bg-gradient-to-r from-[#2563EB] via-[#7C3AED] via-[#0891B2] to-[#10B981] opacity-20" />

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-6">
            {steps.map((step, index) => (
              <div key={index} className="relative">
                <div className="bg-[#F8FAFC] hover:bg-white rounded-2xl p-6 lg:p-8 transition-all duration-300 hover:shadow-xl border border-transparent hover:border-gray-200 h-full">
                  {/* Step Number */}
                  <div
                    className="text-6xl font-extrabold mb-4 opacity-10"
                    style={{ color: step.color }}
                  >
                    {step.number}
                  </div>

                  {/* Icon */}
                  <div
                    className="w-14 h-14 rounded-xl flex items-center justify-center mb-4"
                    style={{ backgroundColor: `${step.color}20` }}
                  >
                    <step.icon
                      className="w-7 h-7"
                      style={{ color: step.color }}
                    />
                  </div>

                  {/* Title */}
                  <h3 className="text-xl font-bold text-[#1E293B] mb-2">
                    {step.title}
                  </h3>

                  {/* Description */}
                  <p className="text-gray-600 mb-4 leading-relaxed">
                    {step.description}
                  </p>

                  {/* Time Badge */}
                  <div
                    className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-sm font-medium"
                    style={{
                      backgroundColor: `${step.color}10`,
                      color: step.color,
                    }}
                  >
                    <span className="w-1.5 h-1.5 rounded-full" style={{ backgroundColor: step.color }} />
                    {step.time}
                  </div>
                </div>

                {/* Arrow - Desktop */}
                {index < steps.length - 1 && (
                  <div className="hidden lg:flex absolute top-24 -right-3 z-10">
                    <ArrowRight className="w-6 h-6 text-gray-300" />
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>

        {/* CTA */}
        <div className="text-center mt-16">
          <a
            href="#"
            className="inline-flex items-center justify-center gap-2 bg-[#2563EB] hover:bg-[#1D4ED8] text-white font-semibold py-4 px-8 rounded-lg transition-all duration-200 shadow-lg hover:shadow-xl text-lg"
          >
            Coba Sekarang - Gratis
            <ArrowRight className="w-5 h-5" />
          </a>
        </div>
      </div>
    </section>
  );
}
