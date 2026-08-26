import { motion , useInView, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import { Mail, Heart, Code2, ArrowUp } from "lucide-react";
import { useTheme } from "../../context/ThemeContext";
import { FiGithub, FiLinkedin, FiTwitter } from "react-icons/fi";
import { containerVariants, itemVariants } from "../../utils/helper";

function Footer() {
  const { isDarkMode } = useTheme();
  const footerRef = useRef(null);
  const isInView = useInView(footerRef, { once: false, margin: "-50px" });

  const MotionDev = motion.div;

  const { scrollY } = useScroll();

  // Transform scroll position into opacity for the button
  const buttonOpacity = useTransform(scrollY, [0, 300], [0, 1]);

  const socialLinks = [
    {
      name: "GitHub",
      icon: FiGithub,
      url: "https://github.com/Georgeshabch",
      color: "hover:text-gray-400",
    },
    {
      name: "LinkedIn",
      icon: FiLinkedin,
      url: "https://www.linkedin.com/in/georges-habchi-6a541821b",
      color: "hover:text-blue-400",
    },
    {
      name: "Twitter",
      icon: FiTwitter,
      url: "https://x.com/GeorgesHab95010",
      color: "hover:text-sky-400",
    },
    {
      name: "Email",
      icon: Mail,
      url: "mailto:georges.habchi2000@gmail.com",
      color: "hover:text-green-400",
    },
  ];

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  // Animated Gradient Line
  const AnimatedGradientLine = () => (
    <div className="absolute top-0 left-0 w-full h-px overflow-hidden">
      <motion.div
        className={`h-px bg-linear-to-r ${
          isDarkMode
            ? "from-transparent via-blue-500 to-transparent"
            : "from-transparent via-blue-600 to-transparent"
        }`}
        initial={{ width: "0%", opacity: 0 }}
        animate={isInView ? { width: "100%", opacity: 1 } : {}}
        transition={{ duration: 1.5, ease: "easeInOut" }}
      />
      <motion.div
        className={`absolute top-0 h-px w-32 bg-linear-to-r ${
          isDarkMode
            ? "from-blue-400 via-purple-500 to-blue-400"
            : "from-blue-500 via-purple-600 to-blue-500"
        } blur-sm`}
        animate={{ x: ["-50%", "calc(100vw + 50%)"] }}
        transition={{
          x: {
            repeat: Infinity,
            repeatType: "loop",
            duration: 6,
            ease: "linear",
            delay: 1,
          },
        }}
      />
    </div>
  );

  return (
    <footer
      ref={footerRef}
      className={`relative ${
        isDarkMode ? "bg-gray-900 text-white" : "bg-white text-gray-900"
      } overflow-hidden`}
    >
      {/* Gradient Line */}
      <AnimatedGradientLine />

      {/* Background Blurs */}
      <motion.div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div
          className={`absolute bottom-10 left-1/4 w-64 h-64 rounded-full blur-3xl opacity-3 ${
            isDarkMode ? "bg-blue-500" : "bg-blue-400"
          }`}
        />
        <div
          className={`absolute top-10 right-1/3 w-48 h-48 rounded-full blur-3xl opacity-3 ${
            isDarkMode ? "bg-purple-500" : "bg-purple-400"
          }`}
        />
      </motion.div>

      {/* Main Footer Content */}
      <div className="relative z-10 px-6 py-12 md:py-20">
        <div className="max-w-6xl mx-auto">
          <motion.div
            initial="hidden"
            animate={isInView ? "visible" : "hidden"}
            variants={containerVariants}
            className="text-center space-y-8"
          >
            {/* Logo / Brand */}
            <motion.div variants={itemVariants}>
              <motion.div
                className="inline-flex items-center space-x-3 text-2xl font-semibold"
                whileHover={{ scale: 1.05 }}
                transition={{ type: "spring", stiffness: 400 }}
              >
                <motion.div
                  animate={{ rotate: 360 }}
                  transition={{
                    duration: 20,
                    repeat: Infinity,
                    ease: "linear",
                  }}
                  className="text-blue-500"
                >
                  <Code2 size={28} />
                </motion.div>
                <span>Georges Habchi</span>
              </motion.div>

              <motion.p
                variants={itemVariants}
                className={`text-sm ${
                  isDarkMode ? "text-gray-400" : "text-gray-600"
                } max-w-md mx-auto`}
              >
                Crafting digital experiences with passion, precision, and a touch
                of magic.
              </motion.p>
            </motion.div>

            {/* Social Links */}
            <motion.div
              variants={itemVariants}
              className="flex justify-center space-x-6"
            >
              {socialLinks.map((social, index) => (
                <motion.a
                  key={social.name}
                  href={social.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`p-3 rounded-full transition-all duration-300 ${
                    isDarkMode
                      ? "bg-gray-800/50 hover:bg-gray-700/50"
                      : "bg-gray-100/50 hover:bg-gray-200/50"
                  } ${social.color} backdrop-blur-sm`}
                  whileHover={{
                    scale: 1.1,
                    y: -2,
                    rotate: [0, -5, 5, 0],
                  }}
                  whileTap={{ scale: 0.95 }}
                  transition={{
                    delay: index * 0.1 + 0.5,
                    scale: { type: "spring", stiffness: 300 },
                    rotate: { type: "tween", duration: 0.6, ease: "easeInOut" },
                  }}
                >
                  <social.icon size={20} />
                </motion.a>
              ))}
            </motion.div>

            {/* Divider */}
            <motion.div
              variants={itemVariants}
              className="flex items-center justify-center space-x-4"
            >
              <div
                className={`h-px w-16 ${
                  isDarkMode ? "bg-gray-700" : "bg-gray-300"
                }`}
              />
              <motion.div
                animate={{ scale: [1, 1.2, 1] }}
                transition={{ duration: 2, repeat: Infinity }}
                className="text-red-500"
              >
                <Heart size={16} fill="currentColor" />
              </motion.div>
              <div
                className={`h-px w-16 ${
                  isDarkMode ? "bg-gray-700" : "bg-gray-300"
                }`}
              />
            </motion.div>

            {/* Copyright */}
            <motion.div variants={itemVariants} className="space-y-2">
              <p
                className={`text-sm ${
                  isDarkMode ? "text-gray-500" : "text-gray-600"
                }`}
              >
                © {new Date().getFullYear()} Time To Program. All rights reserved.
              </p>
              <p
                className={`text-sm ${
                  isDarkMode ? "text-gray-600" : "text-gray-500"
                }`}
              >
                Built with React & Framer Motion • Designed with core
              </p>
            </motion.div>
          </motion.div>
        </div>
      </div>

      {/* Scroll To Top Button (appears after scroll) */}
      <motion.button
        onClick={scrollToTop}
        className={`fixed bottom-8 right-8 p-3 rounded-full shadow-lg ${
          isDarkMode
            ? "bg-blue-600 text-white hover:bg-blue-500"
            : "bg-blue-500 text-white hover:bg-blue-400"
        }`}
        style={{ opacity: buttonOpacity }}
        whileHover={{ scale: 1.1, y: -3 }}
        whileTap={{ scale: 0.95 }}
        transition={{ type: "spring", stiffness: 300 }}
        aria-label="Scroll to top"
      >
        <ArrowUp size={20} />
      </motion.button>
    </footer>
  );
}

export default Footer;
