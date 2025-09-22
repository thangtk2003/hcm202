import { Link, useLocation } from "react-router-dom";
import { motion } from "framer-motion";
import { cn } from "@/lib/utils";

const Navbar = () => {
  const location = useLocation();

  const navItems = [
    { name: "Trang chủ", path: "/" },
    { name: "Câu chuyện ngắn", path: "/cau-chuyen-ngan" },
    { name: "Câu hỏi CQ", path: "/cau-hoi-cq" },
    { name: "Quiz", path: "/quiz" },
  ];

  return (
    <motion.nav 
      initial={{ y: -100, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.8, ease: "easeOut" }}
      className="fixed top-0 left-0 right-0 z-50 bg-background/95 backdrop-blur-sm border-b border-border shadow-elegant"
    >
      <div className="container mx-auto px-6 py-4">
        <div className="flex items-center justify-between">
          {/* Logo/Title */}
          <Link to="/" className="flex items-center space-x-2 group">
            <div className="w-24 h-8 bg-gradient-vietnam rounded-full flex items-center justify-center">
              <span className="text-white font-bold text-sm">HCM202</span>
            </div>
            <span className="vietnam-heading text-xl text-primary group-hover:text-vietnam-red transition-colors">
              Tư Tưởng Hồ Chí Minh
            </span>
          </Link>

          {/* Navigation Links */}
          <div className="flex space-x-8">
            {navItems.map((item) => (
              <Link
                key={item.name}
                to={item.path}
                className={cn(
                  "relative px-4 py-2 rounded-lg transition-all duration-300 hover-lift",
                  location.pathname === item.path
                    ? "bg-primary text-primary-foreground shadow-elegant"
                    : "text-foreground hover:text-primary hover:bg-accent/20"
                )}
              >
                <span className="relative z-10 font-medium">{item.name}</span>
                
                {/* Active indicator */}
                {location.pathname === item.path && (
                  <motion.div
                    layoutId="activeTab"
                    className="absolute inset-0 bg-gradient-vietnam rounded-lg"
                    initial={false}
                    transition={{ type: "spring", stiffness: 500, damping: 30 }}
                  />
                )}
                
                {/* Hover underline */}
                <motion.div
                  className="absolute bottom-0 left-0 right-0 h-0.5 bg-vietnam-gold"
                  initial={{ scaleX: 0 }}
                  whileHover={{ scaleX: 1 }}
                  transition={{ duration: 0.3 }}
                />
              </Link>
            ))}
          </div>
        </div>
      </div>
    </motion.nav>
  );
};

export default Navbar;