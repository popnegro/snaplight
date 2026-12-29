import { useState } from 'react';
import { ChevronDown } from 'lucide-react';
import type { FAQItem } from '../types';

interface FAQAccordionProps {
  items: FAQItem[];
  defaultOpenId?: string;
}

export function FAQAccordion({ items, defaultOpenId }: FAQAccordionProps) {
  const [openId, setOpenId] = useState<string | null>(defaultOpenId ?? items[0]?.id ?? null);

  return (
    <div className="divide-y divide-ice-200 border-y border-ice-200">
      {items.map((item) => {
        const isOpen = openId === item.id;
        return (
          <div key={item.id}>
            <button
              type="button"
              aria-expanded={isOpen}
              aria-controls={`faq-panel-${item.id}`}
              onClick={() => setOpenId(isOpen ? null : item.id)}
              className="w-full py-5 flex items-center justify-between gap-6 text-left group cursor-pointer"
            >
              <span className="font-display text-base sm:text-lg font-semibold text-navy-900 group-hover:text-electric-600 transition-colors">
                {item.question}
              </span>
              <ChevronDown
                className={`w-5 h-5 text-ink-500 shrink-0 transition-transform duration-200 ${
                  isOpen ? 'rotate-180 text-electric-600' : ''
                }`}
                aria-hidden="true"
              />
            </button>
            {isOpen && (
              <div
                id={`faq-panel-${item.id}`}
                role="region"
                className="pb-6 pr-8 text-[15px] leading-relaxed text-ink-500 max-w-[68ch]"
              >
                <p>{item.answerClean}</p>
              </div>
            )}
          </div>
        );
      })}
    </div>
  );
}
