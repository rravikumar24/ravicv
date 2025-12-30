import Link from "next/link";
import { FaPhoneVolume, FaGithub } from "react-icons/fa6";
import { MdEmail } from "react-icons/md";

export default function Header() {
  return (
    <header className="text-center pb-2 mb-4">
      {/* Name */}
      <h1 className="text-2xl font-bold text-gray-900">
        Ravi Kumar
      </h1>

      {/* Title */}
      <p className="text-sm font-semibold text-gray-600 mt-1">
        Front-End Developer & Reporting Manager
      </p>

      {/* Contact Info */}
      <ul className="flex flex-wrap justify-center gap-x-5 gap-y-2 mt-3 text-sm text-gray-700">
        {/* Phone */}
        <li className="flex items-center gap-1 hover:text-blue-600">
          <FaPhoneVolume className="text-xs" />
          <Link href="tel:6201955696">
            6201955696
          </Link>
        </li>

        {/* Email */}
        <li className="flex items-center gap-1 hover:text-blue-600">
          <MdEmail className="text-sm" />
          <Link href="mailto:ravikumarofficial24@gmail.com">
            ravikumarofficial24@gmail.com
          </Link>
        </li>

        {/* GitHub */}
        <li className="flex items-center gap-1 hover:text-blue-600">
          <FaGithub className="text-sm" />
          <Link
            href="https://www.linkedin.com/in/ravi-kumar-aa18611b2/"
            target="_blank"
            rel="noopener noreferrer"
          >
            https://www.linkedin.com/in/ravi-kumar-aa18611b2/
          </Link>
        </li>
      </ul>
    </header>
  );
}
