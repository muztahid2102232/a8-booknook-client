"use client";

import Link from "next/link";
import { motion } from "motion/react";

export default function NavLink({ href, children }) {
  return (
    <motion.li
      className="relative list-none text-xl font-dmsans cursor-pointer"
      initial="rest"
      animate="rest"
      whileHover="hover"
    >
      <Link href={href} className="block py-1">
        {children}
      </Link>

      <motion.span
        className="absolute bottom-0 left-0 h-0.5 w-full origin-left bg-[#4338CA]"
        variants={{
          rest: { scaleX: 0 },
          hover: { scaleX: 1 },
        }}
        transition={{ duration: 0.3, ease: "easeOut" }}
      />
    </motion.li>
  );
}
