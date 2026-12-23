import { useState } from "react";

import { HOW_STEPS } from "@/constant/how-data";

import { HowStage } from "./how-stage";

export const HowItWorks = () => {
  const [step, setStep] = useState(0);

  return (
    <section className="section" id="how">
      <div className="wrap split">
        <div>
          <p className="eyebrow">How it works</p>
          <h2 className="h2-medium">From a folder of files to an answer you can verify</h2>
          <div>
            {HOW_STEPS.map((item, position) => (
              <button key={item.title} type="button" className="step" aria-expanded={position === step} onClick={() => setStep(position)}>
                <h3>{item.title}</h3>
                {position === step && <p>{item.body}</p>}
              </button>
            ))}
          </div>
        </div>
        <HowStage step={step} />
      </div>
    </section>
  );
};
