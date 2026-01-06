import { ArrowRight, Code } from 'lucide-react';

export default function Integrations() {
  const integrations = {
    accounting: [
      { name: 'Jurnal.id', status: 'available' },
      { name: 'Accurate', status: 'available' },
      { name: 'Excel Export', status: 'available' },
    ],
    ecommerce: [
      { name: 'Tokopedia', status: 'coming_soon' },
      { name: 'Shopee', status: 'coming_soon' },
      { name: 'Bukalapak', status: 'coming_soon' },
    ],
    productivity: [
      { name: 'Google Workspace', status: 'available' },
      { name: 'Slack', status: 'available' },
      { name: 'WhatsApp Business', status: 'available' },
    ],
  };

  return (
    <section className="py-16 md:py-24 px-4 md:px-8 bg-[#F8FAFC]">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-[#1E293B] mb-6">
            Connect dengan <span className="text-[#2563EB]">Tools Favorit</span>{' '}
            Anda
          </h2>
          <p className="text-lg text-gray-600">
            Invoicepedia terintegrasi dengan berbagai tools yang sudah Anda
            gunakan untuk workflow yang lebih seamless.
          </p>
        </div>

        {/* Integration Categories */}
        <div className="grid md:grid-cols-3 gap-8 mb-12">
          {/* Accounting */}
          <div className="bg-white rounded-2xl p-6 border border-gray-100">
            <h3 className="font-semibold text-[#1E293B] mb-4">Accounting</h3>
            <div className="space-y-3">
              {integrations.accounting.map((item, index) => (
                <div
                  key={index}
                  className="flex items-center justify-between p-3 bg-[#F8FAFC] rounded-lg"
                >
                  <span className="font-medium text-[#1E293B]">{item.name}</span>
                  <span className="text-xs text-[#10B981] bg-[#10B981]/10 px-2 py-1 rounded-full">
                    Available
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* E-commerce */}
          <div className="bg-white rounded-2xl p-6 border border-gray-100">
            <h3 className="font-semibold text-[#1E293B] mb-4">E-commerce</h3>
            <div className="space-y-3">
              {integrations.ecommerce.map((item, index) => (
                <div
                  key={index}
                  className="flex items-center justify-between p-3 bg-[#F8FAFC] rounded-lg"
                >
                  <span className="font-medium text-[#1E293B]">{item.name}</span>
                  <span className="text-xs text-[#F59E0B] bg-[#F59E0B]/10 px-2 py-1 rounded-full">
                    Coming Soon
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* Productivity */}
          <div className="bg-white rounded-2xl p-6 border border-gray-100">
            <h3 className="font-semibold text-[#1E293B] mb-4">Productivity</h3>
            <div className="space-y-3">
              {integrations.productivity.map((item, index) => (
                <div
                  key={index}
                  className="flex items-center justify-between p-3 bg-[#F8FAFC] rounded-lg"
                >
                  <span className="font-medium text-[#1E293B]">{item.name}</span>
                  <span className="text-xs text-[#10B981] bg-[#10B981]/10 px-2 py-1 rounded-full">
                    Available
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* API Section */}
        <div className="bg-[#1E293B] rounded-2xl p-8 lg:p-12">
          <div className="flex flex-col lg:flex-row items-center justify-between gap-8">
            <div className="flex items-start gap-4">
              <div className="w-14 h-14 bg-[#2563EB]/20 rounded-xl flex items-center justify-center flex-shrink-0">
                <Code className="w-7 h-7 text-[#2563EB]" />
              </div>
              <div>
                <h3 className="text-xl font-bold text-white mb-2">REST API</h3>
                <p className="text-white/70 max-w-lg">
                  Butuh custom integration? REST API tersedia untuk Business
                  plan. Dokumentasi lengkap dan support dedicated untuk
                  implementasi.
                </p>
              </div>
            </div>
            <a
              href="#"
              className="inline-flex items-center gap-2 bg-[#2563EB] hover:bg-[#1D4ED8] text-white font-semibold py-3 px-6 rounded-lg transition-all duration-200 whitespace-nowrap"
            >
              Lihat API Docs
              <ArrowRight className="w-5 h-5" />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
