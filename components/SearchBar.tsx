
import { Input } from "antd";

type SearchBarProps = {
  searchText: string;
  onSearchChange: (value: string) => void;
};

export default function SearchBar({
  searchText,
  onSearchChange,
}: SearchBarProps) {
  return (
    <div className="mb-5">
      <Input
        placeholder="Search by name, email or course..."
        value={searchText}
        onChange={(e) => onSearchChange(e.target.value)}
        allowClear
        size="large"
        className="max-w-md"
      />
    </div>
  );
}
