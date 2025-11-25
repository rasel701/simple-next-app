import Link from "next/link";
import React from "react";

export const metadata = {
  title: "About us",
  description: "This is a blog for about",
};

const AboutLayout = ({ children }) => {
  return (
    <div>
      <nav>
        <ul className="flex gap-6">
          <li>
            <Link href={"/about/mission"}>Mission</Link>
          </li>
          <li>
            <Link href={"/about/vision"}>Vision</Link>
          </li>
          <li>
            <Link href={"/about/rijon"}>Rijon</Link>
          </li>
        </ul>
      </nav>
      {children}
    </div>
  );
};

export default AboutLayout;
