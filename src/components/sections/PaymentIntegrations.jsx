import { CreditCard, Wallet, Building2 } from 'lucide-react';

export default function PaymentIntegrations() {
  const banks = [
    { name: 'BCA', color: '#003D79' },
    { name: 'Mandiri', color: '#003366' },
    { name: 'BNI', color: '#F15A22' },
    { name: 'BRI', color: '#00529C' },
    { name: 'CIMB Niaga', color: '#EC1C24' },
    { name: 'Permata', color: '#007B3B' },
  ];

  const ewallets = [
    { name: 'GoPay', color: '#00AA13' },
    { name: 'OVO', color: '#4C3494' },
    { name: 'Dana', color: '#118EEA' },
    { name: 'ShopeePay', color: '#EE4D2D' },
    { name: 'LinkAja', color: '#E31E26' },
  ];

  const cards = [
    { name: 'Visa', color: '#1A1F71' },
    { name: 'Mastercard', color: '#EB001B' },
    { name: 'JCB', color: '#0B4EA2' },
  ];

  return (
    <section className="py-16 md:py-24 px-4 md:px-8 bg-white">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-[#1E293B] mb-6">
            Terima Pembayaran dengan{' '}
            <span className="text-[#2563EB]">Berbagai Metode</span>
          </h2>
          <p className="text-lg text-gray-600">
            Makin mudah klien bayar, makin cepat Anda terima uang. Support semua
            metode pembayaran populer di Indonesia.
          </p>
        </div>

        {/* Payment Methods */}
        <div className="grid md:grid-cols-3 gap-8 mb-12">
          {/* Bank Transfer */}
          <div className="bg-[#F8FAFC] rounded-2xl p-6">
            <div className="flex items-center gap-3 mb-6">
              <div className="w-12 h-12 bg-[#2563EB]/10 rounded-xl flex items-center justify-center">
                <Building2 className="w-6 h-6 text-[#2563EB]" />
              </div>
              <div>
                <h3 className="font-semibold text-[#1E293B]">Bank Transfer</h3>
                <p className="text-sm text-gray-500">Virtual Account</p>
              </div>
            </div>
            <div className="grid grid-cols-3 gap-3">
              {banks.map((bank, index) => (
                <div
                  key={index}
                  className="bg-white rounded-lg p-3 text-center border border-gray-100 hover:border-gray-300 transition-colors"
                >
                  <span
                    className="text-xs font-bold"
                    style={{ color: bank.color }}
                  >
                    {bank.name}
                  </span>
                </div>
              ))}
            </div>
            <p className="text-xs text-gray-500 mt-4 text-center">
              + semua bank via Virtual Account
            </p>
          </div>

          {/* E-Wallets */}
          <div className="bg-[#F8FAFC] rounded-2xl p-6">
            <div className="flex items-center gap-3 mb-6">
              <div className="w-12 h-12 bg-[#10B981]/10 rounded-xl flex items-center justify-center">
                <Wallet className="w-6 h-6 text-[#10B981]" />
              </div>
              <div>
                <h3 className="font-semibold text-[#1E293B]">E-Wallets</h3>
                <p className="text-sm text-gray-500">Dompet Digital</p>
              </div>
            </div>
            <div className="grid grid-cols-3 gap-3">
              {ewallets.map((wallet, index) => (
                <div
                  key={index}
                  className="bg-white rounded-lg p-3 text-center border border-gray-100 hover:border-gray-300 transition-colors"
                >
                  <span
                    className="text-xs font-bold"
                    style={{ color: wallet.color }}
                  >
                    {wallet.name}
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* Cards */}
          <div className="bg-[#F8FAFC] rounded-2xl p-6">
            <div className="flex items-center gap-3 mb-6">
              <div className="w-12 h-12 bg-[#7C3AED]/10 rounded-xl flex items-center justify-center">
                <CreditCard className="w-6 h-6 text-[#7C3AED]" />
              </div>
              <div>
                <h3 className="font-semibold text-[#1E293B]">Credit/Debit Card</h3>
                <p className="text-sm text-gray-500">Kartu Kredit & Debit</p>
              </div>
            </div>
            <div className="grid grid-cols-3 gap-3">
              {cards.map((card, index) => (
                <div
                  key={index}
                  className="bg-white rounded-lg p-3 text-center border border-gray-100 hover:border-gray-300 transition-colors"
                >
                  <span
                    className="text-xs font-bold"
                    style={{ color: card.color }}
                  >
                    {card.name}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Partners & Fees */}
        <div className="bg-[#1E293B] rounded-2xl p-8 text-center">
          <p className="text-white/80 mb-4">
            Powered by trusted payment partners
          </p>
          <div className="flex justify-center items-center gap-8 mb-6">
            <span className="text-xl font-bold text-white">Midtrans</span>
            <span className="text-white/40">|</span>
            <span className="text-xl font-bold text-white">Xendit</span>
          </div>
          <div className="flex flex-wrap justify-center gap-6 text-sm">
            <div className="text-white/60">
              <span className="text-[#10B981] font-medium">Free</span> - Bank Transfer
            </div>
            <div className="text-white/60">
              <span className="text-[#10B981] font-medium">1.5%</span> - E-Wallet
            </div>
            <div className="text-white/60">
              <span className="text-[#10B981] font-medium">2.9%</span> - Credit Card
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
