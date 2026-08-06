interface Props {
  children: React.ReactNode;
}

export default function FormRow({
  children,
}: Props) {
  return (
    <div className="grid gap-6 md:grid-cols-2">
      {children}
    </div>
  );
}