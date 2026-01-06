import { Check, Sparkles, Building2 } from 'lucide-react';

export default function Pricing() {
  const plans = [
    {
      name: 'FREE',
      price: 'Rp 0',
      period: '/bulan',
      badge: 'Forever Free',
      badgeColor: 'bg-[#10B981]',
      limits: '10 invoices/bulan',
      features: [
        'Professional templates (3 pilihan)',
        'Email sending',
        'Basic payment link',
        'Dashboard',
        'Mobile app',
      ],
      bestFor: 'Freelancer dan side hustlers',
      cta: 'Mulai Gratis',
      ctaStyle: 'border border-[#2563EB] text-[#2563EB] hover:bg-[#2563EB] hover:text-white',
      popular: false,
    },
    {
      name: 'PRO',
      price: 'Rp 99.000',
      period: '/bulan',
      badge: 'Most Popular',
      badgeColor: 'bg-[#2563EB]',
      limits: 'Unlimited invoices',
      features: [
        'Everything in Free, plus:',
        'All templates (10+)',
        'Custom branding (logo, colors)',
        'WhatsApp sending',
        'Auto reminders',
        'Recurring invoices',
        'Priority support',
        'Export to PDF/Excel',
      ],
      bestFor: 'Small businesses dan agencies',
      cta: 'Coba Pro 14 Hari Gratis',
      ctaStyle: 'bg-[#2563EB] text-white hover:bg-[#1D4ED8]',
      popular: true,
    },
    {
      name: 'BUSINESS',
      price: 'Rp 249.000',
      period: '/bulan',
      badge: null,
      badgeColor: '',
      limits: 'Unlimited everything',
      features: [
        'Everything in Pro, plus:',
        'Multiple users (up to 5)',
        'Advanced reports',
        'API access',
        'Dedicated account manager',
        'Custom integrations',
        'Expense tracking',
      ],
      bestFor: 'Growing businesses dengan tim',
      cta: 'Contact Sales',
      ctaStyle: 'border border-gray-300 text-[#1E293B] hover:bg-gray-50',
      popular: false,
    },
  ];

  return (
    <section id="pricing" className="py-16 md:py-24 px-4 md:px-8 bg-[#F8FAFC]">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-[#1E293B] mb-6">
            Pricing yang <span className="text-[#2563EB]">Fair</span>
          </h2>
          <p className="text-lg text-gray-600">
            Mulai gratis, upgrade saat bisnis Anda berkembang. Tidak ada hidden
            fees, tidak ada surprise charges.
          </p>
        </div>

        {/* Pricing Cards */}
        <div className="grid md:grid-cols-3 gap-8 lg:gap-6">
          {plans.map((plan, index) => (
            <div
              key={index}
              className={`relative bg-white rounded-2xl p-8 transition-all duration-300 ${
                plan.popular
                  ? 'border-2 border-[#2563EB] shadow-xl scale-105 lg:scale-110 z-10'
                  : 'border border-gray-200 hover:border-gray-300 hover:shadow-lg'
              }`}
            >
              {/* Badge */}
              {plan.badge && (
                <div
                  className={`absolute -top-4 left-1/2 -translate-x-1/2 ${plan.badgeColor} text-white text-sm font-medium px-4 py-1 rounded-full whitespace-nowrap`}
                >
                  {plan.badge}
                </div>
              )}

              {/* Plan Name */}
              <div className="text-center mb-6">
                <h3 className="text-lg font-bold text-[#1E293B] mb-2">{plan.name}</h3>
                <div className="flex items-baseline justify-center gap-1">
                  <span className="text-4xl font-extrabold text-[#1E293B]">
                    {plan.price}
                  </span>
                  <span className="text-gray-500">{plan.period}</span>
                </div>
                <p className="text-sm text-[#2563EB] font-medium mt-2">
                  {plan.limits}
                </p>
              </div>

              {/* Features */}
              <ul className="space-y-3 mb-8">
                {plan.features.map((feature, featureIndex) => (
                  <li key={featureIndex} className="flex items-start gap-3">
                    {feature.includes('Everything in') ? (
                      <Sparkles className="w-5 h-5 text-[#2563EB] flex-shrink-0 mt-0.5" />
                    ) : (
                      <Check className="w-5 h-5 text-[#10B981] flex-shrink-0 mt-0.5" />
                    )}
                    <span className={`text-sm ${feature.includes('Everything in') ? 'font-medium text-[#2563EB]' : 'text-gray-600'}`}>
                      {feature}
                    </span>
                  </li>
                ))}
              </ul>

              {/* Best For */}
              <div className="flex items-center gap-2 mb-6 text-sm text-gray-500">
                <Building2 className="w-4 h-4" />
                Best for: {plan.bestFor}
              </div>

              {/* CTA */}
              <a
                href="#"
                className={`block text-center font-semibold py-3 px-6 rounded-lg transition-all duration-200 ${plan.ctaStyle}`}
              >
                {plan.cta}
              </a>
            </div>
          ))}
        </div>

        {/* Additional Info */}
        <div className="mt-12 text-center space-y-4">
          <p className="text-gray-600">
            Tidak yakin?{' '}
            <span className="font-medium text-[#1E293B]">
              Mulai dengan Free, upgrade kapan saja.
            </span>
          </p>
          <div className="flex items-center justify-center gap-2 text-sm text-[#10B981]">
            <Check className="w-4 h-4" />
            30 hari uang kembali untuk paid plans
          </div>
        </div>
      </div>
    </section>
  );
}
