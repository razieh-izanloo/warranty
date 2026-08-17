"use client";

import { useState } from "react";
import Link from "next/link";
import {
  Menu,
  // ShoppingBag,
  User,
  X,
} from "lucide-react";
import Image from "next/image";

export default function Navbar() {
  const [openMenu, setOpenMenu] = useState(false);

  const links = [
    {
      title: "لیست گارانتی محصولات",
      href: "/listGaranty",
    },
    {
      title: "درخواست گارانتی",
      href: "/receiveReturnedProduct",
    },
  ];

  return (
    <>
      <header
        dir="rtl"
        className="
          w-full
          bg-white
          border-b
          border-gray-100
          sticky
          top-0
          z-50
          shadow-sm
        "
      >
        <div
          className="
            max-w-7xl
            mx-auto
            px-4
            lg:px-8
            h-[78px]
            flex
            items-center
            justify-between
          "
        >
          {/* Mobile Menu Button */}
          <button
            onClick={() =>
              setOpenMenu(!openMenu)
            }
            className="
              lg:hidden
              w-11
              h-11
              rounded-xl
              flex
              items-center
              justify-center
              hover:bg-gray-100
              transition
            "
          >
            {openMenu ? (
              <X size={24} />
            ) : (
              <Menu size={24} />
            )}
          </button>

          {/* Desktop Menu */}
          <nav className="hidden lg:flex items-center gap-10">
            {links.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="
                  text-[#1f1f1f]
                  font-semibold
                  hover:text-orange-500
                  transition
                "
              >
                {link.title}
              </Link>
            ))}
          </nav>

          {/* Logo */}
          <Link
            href="/"
            className="flex items-center"
          >
            <Image
              src="/logo.png"
              width={150}
              height={50}
              alt="ریویژن"
              priority
            />
          </Link>

          {/* Actions */}
          <div className="flex items-center gap-3">
            {/* Cart */}
            {/* <button
              className="
                relative
                w-11
                h-11
                rounded-xl
                border
                border-gray-200
                flex
                items-center
                justify-center
                hover:border-orange-500
                hover:text-orange-500
                transition
              "
            >
              <ShoppingBag size={21} />

              <span
                className="
                  absolute
                  -top-1
                  -right-1
                  bg-orange-500
                  text-white
                  text-[10px]
                  w-5
                  h-5
                  rounded-full
                  flex
                  items-center
                  justify-center
                  font-bold
                "
              >
                0
              </span>
            </button> */}

            {/* Login */}
            <Link
              href="/login"
              className="
                hidden
                md:flex
                items-center
                gap-2
                bg-orange-500
                hover:bg-orange-600
                text-white
                h-11
                px-5
                rounded-xl
                font-bold
                transition-all
                duration-300
              "
            >
              <User size={18} />
                    مسئول گارانتی
            </Link>
          </div>
        </div>
      </header>

      {/* Mobile Menu */}
      <div
        className={`
          fixed
          top-0
          right-0
          h-full
          w-[280px]
          bg-white
          z-[999]
          shadow-2xl
          transition-all
          duration-300
          p-6
          lg:hidden
          ${
            openMenu
              ? "translate-x-0"
              : "translate-x-full"
          }
        `}
      >
        {/* Top */}
        <div className="flex items-center justify-between mb-10">
          <Image
            src="/logo.png"
            width={120}
            height={40}
            alt="ریویژن"
          />

          <button
            onClick={() =>
              setOpenMenu(false)
            }
            className="
              w-10
              h-10
              rounded-xl
              bg-gray-100
              flex
              items-center
              justify-center
            "
          >
            <X size={20} />
          </button>
        </div>

        {/* Links */}
        <div className="flex flex-col gap-2">
          {links.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              onClick={() =>
                setOpenMenu(false)
              }
              className="
                h-12
                rounded-xl
                px-4
                flex
                items-center
                text-[#222]
                font-semibold
                hover:bg-orange-50
                hover:text-orange-500
                transition
              "
            >
              {link.title}
            </Link>
          ))}
        </div>

        {/* Login Button */}
        <Link
          href="/login"
          className="
            mt-8
            h-12
            rounded-xl
            bg-orange-500
            text-white
            flex
            items-center
            justify-center
            gap-2
            font-bold
          "
        >
          <User size={18} />
          پنل کاربری
        </Link>
      </div>

      {/* Overlay */}
      {openMenu && (
        <div
          onClick={() =>
            setOpenMenu(false)
          }
          className="
            fixed
            inset-0
            bg-black/40
            z-[998]
            lg:hidden
          "
        />
      )}
    </>
  );
}