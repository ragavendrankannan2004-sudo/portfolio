import Image from "next/image";
import Link from "next/link";

type ProjectCardProps = {
  src: string;
  title: string;
  description: string;
  link: string;
};

export const ProjectCard = ({
  src,
  title,
  description,
  link,
}: ProjectCardProps) => {
  return (
    <Link
      href={link}
      target="_blank"
      rel="noreferrer noopener"
      className="group relative overflow-hidden rounded-2xl border border-[#2A0E61] bg-[#0f0f1a] transition-all duration-300 hover:scale-105 hover:shadow-[0_0_20px_rgba(112,66,248,0.6)]"
    >
      {/* Image */}
      <div className="overflow-hidden">
        <Image
          src={src}
          alt={title}
          width={1000}
          height={1000}
          className="w-full h-[200px] object-cover transition-transform duration-500 group-hover:scale-110"
        />
      </div>

      {/* Content */}
      <div className="p-5 flex flex-col gap-2">
        <h1 className="text-xl font-semibold text-white group-hover:text-purple-400 transition-colors">
          {title}
        </h1>

        <p className="text-gray-400 text-sm leading-relaxed">
          {description}
        </p>

        {/* CTA */}
        <span className="text-sm text-cyan-400 mt-2 opacity-0 group-hover:opacity-100 transition-opacity">
          View Project →
        </span>
      </div>
    </Link>
  );
};