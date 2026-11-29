"use client";

import { motion } from "motion/react";
import { Button } from "@/components/ui/button";
import { FaFacebookF, FaLinkedinIn, FaXTwitter } from "react-icons/fa6";
import Link from "next/link"; 

const socials = [
  {
    name: "Facebook",
    href: "https://facebook.com/your-page",
    icon: FaFacebookF,
  },
  {
    name: "LinkedIn",
    href: "https://linkedin.com/company/your-page",
    icon: FaLinkedinIn,
  },
  {
    name: "Twitter",
    href: "https://x.com/your-handle",
    icon: FaXTwitter,
  },
];

export default function SocialLinks() {
  return (
    <div className="flex items-center gap-3">
      {socials.map(({ name, href, icon: Icon }, index) => (
        <motion.div
          key={name}
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4, delay: index * 0.1 }}
          whileHover={{ y: -4, scale: 1.1 }}
          whileTap={{ scale: 0.95 }}
        >
          <Button
            size="icon"
            className="rounded-full transition-colors duration-300 hover:bg-[#818CF8] hover:border-[#818CF8] hover:text-white">
            <Link
              href={href}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={name}
            >
              <Icon className="size-5" />
            </Link>
          </Button>
        </motion.div>
      ))}
    </div>
  );
}
