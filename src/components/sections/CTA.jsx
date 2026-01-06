import { ArrowRight, CheckCircle, MessageCircle } from 'lucide-react';

export default function CTA() {
  const reassurances = [
    'No credit card required',
    'Setup dalam 5 menit',
    'Free forever option',
  ];

  return (
    <section className="py-16 md:py-24 px-4 md:px-8 bg-gradient-to-br from-[#2563EB] to-[#1D4ED8]">
      <div className="max-w-4xl mx-auto text-center">
        {/* Headline */}
        <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-white mb-6">
          Siap Upgrade Invoicing Anda?
        </h2>

        {/* Subheadline */}
        <p className="text-xl text-white/80 mb-8">
          Join 10,000+ bisnis Indonesia yang sudah pakai Invoicepedia
        </p>

        {/* CTA Button */}
        <a
          href="#"
          className="inline-flex items-center justify-center gap-2 bg-white hover:bg-gray-100 text-[#2563EB] font-semibold py-4 px-8 rounded-lg transition-all duration-200 shadow-lg hover:shadow-xl text-lg mb-8"
        >
          Mulai Gratis Sekarang
          <ArrowRight className="w-5 h-5" />
        </a>

        {/* Reassurances */}
        <div className="flex flex-wrap justify-center gap-6 mb-8">
          {reassurances.map((item, index) => (
            <div key={index} className="flex items-center gap-2 text-white/80">
              <CheckCircle className="w-5 h-5 text-[#10B981]" />
              <span>{item}</span>
            </div>
          ))}
        </div>

        {/* Alternative CTA */}
        <div className="pt-8 border-t border-white/20">
          <a
            href="#"
            className="inline-flex items-center gap-2 text-white hover:text-white/80 font-medium transition-colors"
          >
            <MessageCircle className="w-5 h-5" />
            Ada pertanyaan? Chat dengan tim kami
          </a>
        </div>
      </div>
    </section>
  );
}
