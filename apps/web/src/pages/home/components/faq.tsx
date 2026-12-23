import { PlusIcon } from "@/components/shared/icons";

import { FAQ } from "@/constant/faq-data";

export const Faq = () => (
  <section className="section" id="faq">
    <div className="wrap split split-top">
      <div>
        <p className="eyebrow">FAQ</p>
        <h2 className="h2-top">Questions people ask first</h2>
      </div>
      <div>
        {FAQ.map((item, position) => (
          <details key={item.question} className="faq" open={position === 0}>
            <summary>
              {item.question}
              <PlusIcon size={26} />
            </summary>
            <p className="lead">{item.answer}</p>
          </details>
        ))}
      </div>
    </div>
  </section>
);
