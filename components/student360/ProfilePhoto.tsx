interface Props {
  image?: string | null;
  name: string;
}

export default function ProfilePhoto({
  image,
  name,
}: Props) {
  return (
    <div className="flex flex-col items-center">
      <img
        src={image || "/images/default-avatar.png"}
        alt={name}
        className="h-36 w-36 rounded-full border-4 border-blue-100 object-cover"
      />

      <button className="mt-4 rounded-lg bg-blue-600 px-4 py-2 text-white">
        Upload Photo
      </button>
    </div>
  );
}