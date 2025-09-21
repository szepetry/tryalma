type UserAvatarProps = {
  name: string;
};

export default function UserAvatar({ name }: UserAvatarProps) {
  return (
    <div className="flex h-10 w-10 items-center justify-center rounded-full bg-gray-300 text-sm font-semibold text-gray-700">
      {name.charAt(0)}
    </div>
  );
}
