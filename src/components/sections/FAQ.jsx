import { useState } from 'react';
import { ChevronDown, ChevronUp } from 'lucide-react';

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState(0);

  const faqs = [
    {
      question: 'Apakah benar-benar gratis?',
      answer:
        'Ya! Free plan gratis selamanya untuk 10 invoice per bulan. Tidak ada trial period, tidak ada hidden fees. Upgrade hanya jika butuh lebih banyak fitur atau invoice.',
    },
    {
      question: 'Bagaimana dengan pajak? Bisa buat invoice dengan PPN?',
      answer:
        'Bisa! Anda bisa set tax rate (PPN 11% atau custom), dan akan otomatis dihitung di invoice. Format invoice juga comply dengan standar pajak Indonesia.',
    },
    {
      question: 'Berapa lama uang masuk ke rekening saya?',
      answer:
        'Untuk bank transfer, biasanya instant atau maksimal 1 hari kerja. Untuk e-wallet dan kartu, settlement dalam 2 hari kerja ke rekening yang Anda daftarkan.',
    },
    {
      question: 'Bisa buat invoice dalam bahasa Inggris?',
      answer:
        'Tentu! Anda bisa pilih bahasa Indonesia atau English untuk setiap invoice. Berguna untuk klien international atau perusahaan multinasional.',
    },
    {
      question: 'Apakah data bisa di-export?',
      answer:
        'Ya. Semua invoice bisa di-export ke PDF atau Excel. Report juga bisa di-export untuk keperluan accounting dan tax filing.',
    },
    {
      question: 'Bagaimana jika saya cancel subscription?',
      answer:
        'Data Anda tetap aman. Anda bisa downgrade ke Free plan dan tetap access semua invoice lama. Tidak ada lock-in dan tidak ada data yang hilang.',
    },
  ];

  return (
    <section id="faq" className="py-16 md:py-24 px-4 md:px-8 bg-white">
      <div className="max-w-3xl mx-auto">
        {/* Header */}
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-[#1E293B] mb-6">
            Frequently Asked{' '}
            <span className="text-[#2563EB]">Questions</span>
          </h2>
          <p className="text-lg text-gray-600">
            Pertanyaan yang sering ditanyakan oleh pengguna kami.
          </p>
        </div>

        {/* FAQ Accordion */}
        <div className="space-y-4">
          {faqs.map((faq, index) => (
            <div
              key={index}
              className="border border-gray-200 rounded-xl overflow-hidden"
            >
              <button
                className="w-full flex items-center justify-between p-6 text-left bg-white hover:bg-[#F8FAFC] transition-colors"
                onClick={() => setOpenIndex(openIndex === index ? -1 : index)}
              >
                <span className="font-semibold text-[#1E293B] pr-4">
                  {faq.question}
                </span>
                {openIndex === index ? (
                  <ChevronUp className="w-5 h-5 text-[#2563EB] flex-shrink-0" />
                ) : (
                  <ChevronDown className="w-5 h-5 text-gray-400 flex-shrink-0" />
                )}
              </button>
              {openIndex === index && (
                <div className="px-6 pb-6">
                  <p className="text-gray-600 leading-relaxed">{faq.answer}</p>
                </div>
              )}
            </div>
          ))}
        </div>

        {/* More Questions */}
        <div className="text-center mt-12">
          <p className="text-gray-600 mb-4">Masih punya pertanyaan?</p>
          <a
            href="#"
            className="inline-flex items-center gap-2 text-[#2563EB] hover:text-[#1D4ED8] font-medium transition-colors"
          >
            Hubungi tim support kami
          </a>
        </div>
      </div>
    </section>
  );
}
