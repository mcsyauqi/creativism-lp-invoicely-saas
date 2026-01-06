import { FileSpreadsheet, Bell, CreditCard, BarChart3, ArrowRight, X, Check } from 'lucide-react';

export default function ProblemStatement() {
  const problems = [
    {
      icon: FileSpreadsheet,
      problem: 'Buat invoice di Word/Excel, formatting berantakan',
      solution: 'Template professional yang tinggal isi, otomatis rapi',
      beforeLabel: 'Manual formatting',
      afterLabel: 'Auto-formatted',
    },
    {
      icon: Bell,
      problem: 'Lupa follow up invoice yang belum dibayar',
      solution: 'Automatic reminder ke klien, notification untuk Anda',
      beforeLabel: 'Forgot to follow up',
      afterLabel: 'Auto reminders',
    },
    {
      icon: CreditCard,
      problem: 'Klien susah bayar karena harus transfer manual',
      solution: 'Payment link langsung di invoice, terima berbagai metode',
      beforeLabel: 'Manual transfer',
      afterLabel: 'One-click pay',
    },
    {
      icon: BarChart3,
      problem: 'Tidak tahu mana invoice yang sudah dibayar atau belum',
      solution: 'Dashboard real-time dengan status tracking',
      beforeLabel: 'No visibility',
      afterLabel: 'Real-time tracking',
    },
  ];

  return (
    <section className="py-16 md:py-24 px-4 md:px-8 bg-white">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-[#1E293B] mb-6">
            Invoicing Masih Pakai Excel?{' '}
            <span className="text-[#2563EB]">Saatnya Upgrade.</span>
          </h2>
          <p className="text-lg text-gray-600">
            Masalah-masalah yang sering dialami pelaku UMKM dan freelancer saat
            membuat invoice secara manual.
          </p>
        </div>

        {/* Problem-Solution Grid */}
        <div className="grid md:grid-cols-2 gap-6 lg:gap-8">
          {problems.map((item, index) => (
            <div
              key={index}
              className="group bg-[#F8FAFC] hover:bg-white rounded-2xl p-6 lg:p-8 transition-all duration-300 border border-transparent hover:border-gray-200 hover:shadow-xl"
            >
              {/* Icon */}
              <div className="w-14 h-14 bg-[#2563EB]/10 rounded-xl flex items-center justify-center mb-6">
                <item.icon className="w-7 h-7 text-[#2563EB]" />
              </div>

              {/* Problem */}
              <div className="mb-6">
                <div className="flex items-start gap-3 mb-4">
                  <div className="w-6 h-6 bg-red-100 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5">
                    <X className="w-4 h-4 text-red-500" />
                  </div>
                  <p className="text-gray-600">
                    <span className="font-medium text-[#1E293B]">Masalah: </span>
                    {item.problem}
                  </p>
                </div>

                {/* Solution */}
                <div className="flex items-start gap-3">
                  <div className="w-6 h-6 bg-[#10B981]/20 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5">
                    <Check className="w-4 h-4 text-[#10B981]" />
                  </div>
                  <p className="text-gray-600">
                    <span className="font-medium text-[#10B981]">Solusi: </span>
                    {item.solution}
                  </p>
                </div>
              </div>

              {/* Before/After Visual */}
              <div className="flex items-center gap-4">
                <div className="flex-1 bg-red-50 rounded-lg px-4 py-2 text-center">
                  <p className="text-xs text-red-400 mb-1">Before</p>
                  <p className="text-sm font-medium text-red-600">{item.beforeLabel}</p>
                </div>
                <ArrowRight className="w-5 h-5 text-gray-400 flex-shrink-0" />
                <div className="flex-1 bg-[#10B981]/10 rounded-lg px-4 py-2 text-center">
                  <p className="text-xs text-[#10B981] mb-1">After</p>
                  <p className="text-sm font-medium text-[#10B981]">{item.afterLabel}</p>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Transition CTA */}
        <div className="text-center mt-16">
          <p className="text-xl md:text-2xl text-[#1E293B] font-medium">
            Invoicepedia solves all of these.{' '}
            <span className="text-[#10B981] font-bold">And it&apos;s free.</span>
          </p>
        </div>
      </div>
    </section>
  );
}
