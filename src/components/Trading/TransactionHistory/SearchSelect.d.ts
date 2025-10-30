interface SearchOption {
    label: string;
    value: string;
}
interface SearchSelectProps {
    value: string;
    onChange: (val: string) => void;
    options: Array<SearchOption>;
    [key: string]: any;
}
declare const SearchSelect: ({ value, onChange, options, ...otherProps }: SearchSelectProps) => import("react/jsx-runtime").JSX.Element;
export default SearchSelect;
