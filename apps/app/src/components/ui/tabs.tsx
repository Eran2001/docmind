interface TabItem {
  value: string;
  label: string;
}

interface TabsProps {
  tabs: TabItem[];
  value: string;
  onValueChange: (value: string) => void;
  label?: string;
  /** Kept so old call sites compile; there is one look. */
  variant?: string;
}

/** A row of choices where one is selected, drawn as the segmented control. */
export const Tabs = ({ tabs, value, onValueChange, label }: TabsProps) => (
  <div className="seg" role="group" aria-label={label}>
    {tabs.map((tab) => (
      <button key={tab.value} type="button" aria-pressed={tab.value === value} onClick={() => onValueChange(tab.value)}>
        {tab.label}
      </button>
    ))}
  </div>
);
