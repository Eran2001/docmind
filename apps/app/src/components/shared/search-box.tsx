import { Input } from "@/components/ui/field";

interface SearchBoxProps {
  label: string;
  placeholder: string;
  value: string;
  onChange: (value: string) => void;
}

export const SearchBox = ({ label, placeholder, value, onChange }: SearchBoxProps) => (
  <div className="top-search">
    <Input type="search" aria-label={label} placeholder={placeholder} value={value} onChange={(event) => onChange(event.target.value)} />
  </div>
);
