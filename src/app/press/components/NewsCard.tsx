import Link from "next/link";
import Image from "next/image";

export default function NewsCard({ title, date, excerpt, image, link, badge }) {
  const isExternal = link.startsWith("http");

  return (
    <div className="relative overflow-hidden rounded-lg shadow-md transition-shadow duration-300 hover:shadow-lg">
      {badge && (
        <div className="absolute right-2 top-2 z-10 rounded bg-blue-600 px-2 py-1 text-xs font-bold text-white shadow">
          {badge}
        </div>
      )}
      <Image
        src={image}
        alt={title}
        width={400}
        height={250}
        className="h-48 w-full object-cover"
      />
      <div className="p-4">
        <h3 className="mb-2 text-lg font-semibold">{title}</h3>
        <p className="mb-4 text-sm text-gray-500">{date}</p>
        <p className="text-gray-700">{excerpt}</p>
        <Link 
          href={link} 
          target={isExternal ? "_blank" : undefined} 
          rel={isExternal ? "noopener noreferrer" : undefined}
        >
          <span className="mt-2 block text-blue-600 hover:underline">
            Xem thêm →
          </span>
        </Link>
      </div>
    </div>
  );
}
