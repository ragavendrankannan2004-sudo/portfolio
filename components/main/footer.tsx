import Link from "next/link";

import { FOOTER_DATA } from "@/constants";

export const Footer = () => {
  return (
    <div className="w-full h-full bg-transparent text-gray-200 shadow-lg p-[15px]">
      <div className="w-full flex flex-col items-center justify-center m-auto">
        
        {/* Links Section */}
        <div className="w-full flex flex-row items-center justify-around flex-wrap">
          {FOOTER_DATA.map((column) => (
            <div
              key={column.title}
              className="min-w-[200px] flex flex-col items-center"
            >
              <h3 className="font-bold text-[16px] mb-2">
                {column.title}
              </h3>

              {column.data.map(({ icon: Icon, name, link }) => (
                <Link
                  key={`${column.title}-${name}`}
                  href={link}
                  target="_blank"
                  rel="noreferrer noopener"
                  className="flex items-center my-[10px] hover:text-purple-400 transition"
                >
                  {Icon && <Icon />}
                  <span className="text-[15px] ml-[6px]">{name}</span>
                </Link>
              ))}
            </div>
          ))}
        </div>

        {/* Copyright */}
        <div className="mt-6 text-[14px] text-center text-gray-400">
          © {new Date().getFullYear()} Ragavendran. All rights reserved.
        </div>

      </div>
    </div>
  );
};