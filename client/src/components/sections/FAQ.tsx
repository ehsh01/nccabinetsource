import { ChevronDown } from "lucide-react";
import { faqs } from "@/content/faq";

/**
 * FAQ uses native <details> so every answer is always in the DOM (and in the prerendered HTML)
 * for search engines and AI crawlers, while staying collapsible for visitors.
 */
export function FAQ() {
  return (
    <section id="faq" className="py-24 bg-slate-50">
      <div className="container mx-auto px-4 max-w-3xl">
        <div className="text-center mb-12">
          <span className="text-primary font-bold tracking-wider uppercase text-sm mb-2 block">FAQ</span>
          <h2 className="text-3xl md:text-5xl font-heading font-bold text-gray-900 mb-4">Frequently Asked Questions</h2>
          <p className="text-gray-600 text-lg">
            Kitchen cabinets, bathroom vanities and outdoor kitchens in Hickory, NC and the Catawba Valley.
          </p>
        </div>
        <div className="space-y-4">
          {faqs.map((item) => (
            <details
              key={item.q}
              className="group bg-white rounded-xl border border-gray-200 shadow-sm open:shadow-md transition-shadow"
            >
              <summary className="flex items-center justify-between gap-4 cursor-pointer list-none px-6 py-5 font-heading font-semibold text-gray-900 text-lg [&::-webkit-details-marker]:hidden">
                <h3 className="text-lg font-semibold">{item.q}</h3>
                <ChevronDown className="w-5 h-5 shrink-0 text-primary transition-transform group-open:rotate-180" aria-hidden="true" />
              </summary>
              <p className="px-6 pb-6 text-gray-600 leading-relaxed">{item.a}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
