import Image from "next/image";
import SocialLinks from "./SocialLinks";
import { Mail, Phone, MapPin, Clock } from "lucide-react";

const Footer = () => {
  const contacts = [
    {
      icon: Mail,
      text: "support@booknook.com",
      href: "mailto:support@booknook.com",
    },
    { icon: Phone, text: "+880 1970 831 890", href: "tel:+8801234567890" },
    { icon: MapPin, text: "Mymensingh, Bangladesh" },
    { icon: Clock, text: "Sat to Thu, 9 AM to 6 PM" },
  ];
  return (
    <footer className="flex flex-col gap-6 px-4 py-8 sm:px-6 md:px-10 bg-[#111111] text-[#CFCFCF] border-t border-[#EAEAEA]">
      {/* Row: logo, social links, contact info */}
      <div className="flex flex-col gap-8 lg:flex-row lg:items-start lg:justify-between">
        <div>
          <Image
            alt="BookNook logo"
            width={200}
            height={200}
            className="h-auto max-w-full"
            src="/booknook-logo-dark.svg"
          />
          <p className="text-[16px] font-dmsans">
            The best place to find your next favorite book.
          </p>
        </div>

        <div>
          <p className="text-xl font-dmsans mb-2">Follow us on:</p>
          <SocialLinks />
        </div>

        <div>
          <h4 className="text-xl font-dmsans mb-2">Contact us</h4>
          <ul className="flex flex-col gap-3 font-dmsans">
            {contacts.map(({ icon: Icon, text, href }) => (
              <li key={text} className="flex items-center gap-3 break-all">
                <Icon className="size-4.5 shrink-0 text-[#818CF8]" />
                {href ? (
                  <a
                    href={href}
                    className="hover:text-[#818CF8] transition-colors"
                  >
                    {text}
                  </a>
                ) : (
                  <span>{text}</span>
                )}
              </li>
            ))}
          </ul>
        </div>
      </div>

      {/* Copyright below the row, on the left */}
      <p className="text-sm font-dmsans text-left border-t border-[#2A2A2A] pt-4">
        &copy; 2026 BookNook. All rights reserved.
      </p>
    </footer>
  );
};

export default Footer;
