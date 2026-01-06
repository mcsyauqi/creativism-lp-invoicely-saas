import { Lock, Shield, Server, CreditCard } from 'lucide-react';

export default function Security() {
  const securityFeatures = [
    {
      icon: Lock,
      title: '256-bit SSL Encryption',
      description: 'Data encrypted at rest dan in transit. Komunikasi Anda dengan server kami selalu terenkripsi.',
      color: '#2563EB',
    },
    {
      icon: Shield,
      title: 'Compliant dengan Regulasi',
      description: 'Compliant dengan regulasi Indonesia. Invoice format sesuai standar pajak yang berlaku.',
      color: '#10B981',
    },
    {
      icon: Server,
      title: 'Infrastructure di Indonesia',
      description: 'Hosted di Indonesia dengan 99.9% uptime guarantee. Regular backups untuk keamanan data.',
      color: '#7C3AED',
    },
    {
      icon: CreditCard,
      title: 'Payment Security',
      description: 'PCI DSS compliant payment partners. Tidak menyimpan data kartu kredit di server kami.',
      color: '#F59E0B',
    },
  ];

  return (
    <section className="py-16 md:py-24 px-4 md:px-8 bg-[#1E293B]">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-white mb-6">
            Data Anda <span className="text-[#10B981]">Aman</span> Bersama Kami
          </h2>
          <p className="text-lg text-white/70">
            Keamanan adalah prioritas utama kami. Kami menggunakan teknologi
            terbaik untuk melindungi data bisnis Anda.
          </p>
        </div>

        {/* Security Features Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {securityFeatures.map((feature, index) => (
            <div
              key={index}
              className="bg-white/5 backdrop-blur-sm rounded-2xl p-6 border border-white/10 hover:border-white/20 transition-all duration-300"
            >
              {/* Icon */}
              <div
                className="w-14 h-14 rounded-xl flex items-center justify-center mb-4"
                style={{ backgroundColor: `${feature.color}20` }}
              >
                <feature.icon
                  className="w-7 h-7"
                  style={{ color: feature.color }}
                />
              </div>

              {/* Title */}
              <h3 className="text-lg font-semibold text-white mb-2">
                {feature.title}
              </h3>

              {/* Description */}
              <p className="text-white/60 text-sm leading-relaxed">
                {feature.description}
              </p>
            </div>
          ))}
        </div>

        {/* Trust Badges */}
        <div className="mt-12 flex flex-wrap justify-center items-center gap-8">
          <div className="flex items-center gap-2 text-white/60">
            <Shield className="w-5 h-5" />
            <span className="text-sm">ISO 27001</span>
          </div>
          <div className="flex items-center gap-2 text-white/60">
            <Lock className="w-5 h-5" />
            <span className="text-sm">SSL Secured</span>
          </div>
          <div className="flex items-center gap-2 text-white/60">
            <CreditCard className="w-5 h-5" />
            <span className="text-sm">PCI DSS Compliant</span>
          </div>
          <div className="flex items-center gap-2 text-white/60">
            <Server className="w-5 h-5" />
            <span className="text-sm">99.9% Uptime</span>
          </div>
        </div>
      </div>
    </section>
  );
}
