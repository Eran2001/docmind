import { CheckIcon, FileIcon, UploadIcon } from "@/components/shared/icons";

import { HOW_FILES } from "@/constant/how-data";

/** What the right-hand side shows for each of the four steps. Each part rises into place. */
export const HowStage = ({ step }: { step: number }) => (
  <div className="stage" key={step}>
    {step === 0 && (
      <>
        {HOW_FILES.map((name, position) => (
          <div key={name} className="file rise" style={{ animationDuration: `${0.55 + position * 0.15}s` }}>
            <FileIcon />
            {name}
            <span className="file-ok">
              <CheckIcon size={18} />
              Ready
            </span>
          </div>
        ))}
        <div className="drop">
          <UploadIcon size={30} />
          <br />
          PDF, Word (DOCX and DOC), plain text, Markdown
        </div>
      </>
    )}
    {step === 1 && (
      <>
        <div className="bubble rise">Can employees enroll in the health plan?</div>
        <div className="bubble rise" style={{ animationDuration: "0.7s" }}>
          And for contractors?
        </div>
        <div className="rewrite rise" style={{ animationDuration: "0.9s" }}>
          <p className="rewrite-old">And for contractors?</p>
          <p className="rewrite-new">Can contractors enroll in the health plan?</p>
        </div>
      </>
    )}
    {step === 2 && (
      <>
        <div className="bubble bubble-small rise">How many PTO days do new hires get?</div>
        <div className="reply rise" style={{ animationDuration: "0.75s" }}>
          New hires get 25 days of paid time off a year, added to their balance month by month. <span className="chip">1</span> Unused days carry over up to 5 days
          into the next year. <span className="chip">1</span>
        </div>
      </>
    )}
    {step === 3 && (
      <div className="paper rise stage-page">
        <p className="stage-page-file">Employee handbook · Page 12</p>
        <p className="stage-page-text">
          Time off. <span className="hl sweep">Every new hire receives 25 days of paid time off per year, accrued monthly</span>, and may carry over to 5 unused days.
        </p>
      </div>
    )}
  </div>
);
