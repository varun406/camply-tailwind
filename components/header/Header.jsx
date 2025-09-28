"use client";
import { Logo } from "@/assets/svg";
import { motion } from "framer-motion";

const menuItems = ["Home", "About", "Services", "Contact"];

const Header = () => {
  return (
    <div className="container flex justify-between py-[20px] fixed top-0 left-0 right-0 z-50 bg-transparent">
      <motion.div
        initial={{ opacity: 0, translateX: -500 }}
        animate={{ opacity: 1, translateX: 0 }}
        transition={{
          duration: 0.5,
          type: "spring",
          stiffness: 100,
          damping: 16,
        }}
        className="font-poppins flex items-center gap-2"
      >
        <Logo className="h-[30px] w-[30px]" />{" "}
        <span className="text-black text-[18px]">Camply.</span>
      </motion.div>

      <ul className="font-poppins flex items-center gap-[40px]">
        {menuItems.map((item, i) => (
          <motion.li
            initial={{ opacity: 0, translateX: 100 * (i + 1) }}
            animate={{ opacity: 1, translateX: 0 }}
            transition={{
              duration: 0.5 * (i + 1),
              type: "spring",
              stiffness: 100,
              damping: 16,
            }}
            key={item}
          >
            <a href="#">{item}</a>
          </motion.li>
        ))}
      </ul>

      <div className="flex items-center gap-5">
        <motion.div
          initial={{ opacity: 0, x: 200 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{
            duration: 0.5,
            type: "spring",
            stiffness: 100,
            damping: 16,
          }}
        >
          <button className="border bg-black text-white px-6 py-2 rounded-full hover:bg-white hover:text-black transition-all duration-300 cursor-pointer">
            Login
          </button>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, x: 200 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{
            duration: 0.5,
            type: "spring",
            stiffness: 100,
            damping: 16,
            delay: 0.1,
          }}
        >
          <button className="border bg-white text-black px-6 py-2 rounded-full cursor-pointer hover:bg-black hover:text-white transition-all duration-300">
            Register
          </button>
        </motion.div>
      </div>
    </div>
  );
};

export default Header;
