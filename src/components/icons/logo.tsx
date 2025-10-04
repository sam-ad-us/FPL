import Image from 'next/image';

export function Logo({ className }: { className?: string }) {
  return (
    <Image
      src="https://ik.imagekit.io/2fj5e40ob2/FPL%20img/WhatsApp%20Image%202025-09-24%20at%2019.30.17_16bfe269.jpg?updatedAt=1758728736756"
      alt="FRIENDS PREMIER LEAGUE Logo"
      width={100}
      height={100}
      className={className}
      priority
    />
  );
}
