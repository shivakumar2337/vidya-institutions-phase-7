interface Props
  extends React.InputHTMLAttributes<HTMLInputElement> {
  label: string;
}

export default function Input({
  label,
  ...props
}: Props) {
  return (
    <div>
      <label className="mb-2 block text-sm font-medium text-gray-800">
        {label}
      </label>

      <input
        {...props}
        className="
          w-full
          rounded-md
          border
          border-gray-300
          px-3 
          py-2
          focus:ring-blue-500
          focus:ring-2
          focus:border-blue-500
          outline-none
        "
      />
    </div>
  );
}