import { Button } from "@/components/ui/button";
import {
  NavigationMenu,
  NavigationMenuContent,
  NavigationMenuItem,
  NavigationMenuLink,
  NavigationMenuList,
  NavigationMenuTrigger,
  navigationMenuTriggerStyle,
  MenuContent,
} from "@/components/ui/navigation-menu";
import { Menu, ChevronDown, User } from "lucide-react";
import Link from "next/link";
import { useState } from "react";

const logo = "/images/logo/certopus_logo.svg";

const HeaderLanding = ({
  showLoginButton = true,
}: {
  showLoginButton?: boolean;
}) => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <>
      <nav aria-label="Main" data-orientation="horizontal" dir="ltr">
        {/* Spacer to prevent layout shifting since header is fixed */}
        <div className="h-[60px] w-full"></div>

        <header className="fixed inset-x-0 top-0 z-[100] h-[60px]">
          {/* Backdrop blur layer */}
          <div className="absolute inset-0 bg-white/60 backdrop-blur-[25px] transition duration-0 delay-100"></div>

          <div className="fixed top-0 flex h-[60px] w-full flex-col justify-between border-b border-gray-200 text-[#011E53]">
            <div className="relative mx-auto flex h-full w-full max-w-[1440px] items-center justify-between px-4 transition-colors duration-150 md:px-8 lg:px-12 xl:px-16">

              {/* Logo Area */}
              <div className="relative z-20 flex items-center">
                <Link href="/">
                  <img
                    src={logo}
                    alt="Certopus Logo"
                    className="h-5 md:h-6 object-contain"
                  />
                </Link>
              </div>

              <div className="flex items-center space-x-4 lg:hidden">
                <div className="flex-1 focus:outline-none lg:flex-none">
                  {showLoginButton && (
                    <Link
                      className="block w-full flex-1 rounded-md px-4 py-2 text-center text-[14px] font-medium leading-[1.2rem] text-gray-700 bg-gray-100 hover:bg-gray-200 transition-colors"
                      href="https://app.certopus.com/login"
                    >
                      Login
                    </Link>
                  )}
                </div>
                <button
                  type="button"
                  onClick={() => setIsMenuOpen(!isMenuOpen)}
                  className="flex h-10 w-10 items-center justify-center rounded-md bg-transparent p-2 text-gray-700 hover:bg-gray-100 transition-colors"
                >
                  <Menu className="w-6 h-6" />
                </button>
              </div>

              {/* Desktop Navigation Center */}
              <div className="hidden lg:flex">
                <div className="lg:absolute lg:left-1/2 lg:top-1/2 lg:-translate-y-1/2 lg:-translate-x-1/2">
                  <NavigationMenu className="mx-auto" />
                </div>
              </div>

              {/* Desktop CTA Buttons */}
              <div className="hidden lg:block relative z-20">
                <div className="flex items-center gap-x-4">
                  {showLoginButton && (
                    <Link href="https://app.certopus.com/login">
                      <Button
                        variant="outline"
                        className="h-10 px-6 font-medium text-[15px] rounded-md transition duration-300 bg-transparent border-gray-300 text-gray-700 hover:bg-gray-50"
                      >
                        Login
                      </Button>
                    </Link>
                  )}
                  <Link href="https://app.certopus.com">
                    <Button
                      variant="primary"
                      className="h-10 px-6 font-medium text-[15px] rounded-md transition duration-300 bg-[#011E53] hover:bg-[#0A2E6B] text-white"
                    >
                      Start Issuing
                    </Button>
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </header>
      </nav>

      {/* Mobile Menu */}
      <div
        className={`fixed inset-0 bg-white z-[110] lg:hidden transition-transform duration-300 ${isMenuOpen ? "translate-x-0" : "translate-x-full"
          }`}
      >
        <div className="p-4 h-full flex flex-col overflow-y-auto">
          <div className="flex items-center justify-between mb-8">
            <Link href="/">
              <img src={logo} alt="Certopus Logo" className="h-6 object-contain" />
            </Link>
            <button
              onClick={() => setIsMenuOpen(false)}
              className="p-2 text-gray-700"
            >
              ✕
            </button>
          </div>

          <div className="space-y-4 pb-12">
            {MenuContent.map((item, i) => (
              <div key={i} className="py-2">
                {item.subItems ? (
                  <details className="group">
                    <summary className="flex items-center justify-between list-none cursor-pointer text-lg font-medium text-[#011E53]">
                      {item.itemName}
                      <ChevronDown className="w-5 h-5 transition-transform group-open:rotate-180" />
                    </summary>
                    <div className="pl-4 mt-4 space-y-4">
                      {item.subItems.map((subItem, j) => (
                        <Link
                          key={j}
                          href={subItem.itemRoute}
                          className="block text-[#011E53]/80 hover:text-[#011E53]"
                          onClick={() => setIsMenuOpen(false)}
                        >
                          {subItem.itemName}
                        </Link>
                      ))}
                    </div>
                  </details>
                ) : (
                  <Link
                    href={item.itemRoute}
                    className="block text-lg font-medium text-[#011E53] hover:text-[#FF6E30]"
                    onClick={() => setIsMenuOpen(false)}
                  >
                    {item.itemName}
                  </Link>
                )}
              </div>
            ))}

            <div className="flex flex-col gap-3 pt-6 border-t border-gray-100">
              {showLoginButton && (
                <Link href="https://app.certopus.com/login">
                  <Button
                    variant="outline"
                    className="w-full h-[52px] text-[16px] text-gray-700 border-gray-300"
                    onClick={() => setIsMenuOpen(false)}
                  >
                    Login
                  </Button>
                </Link>
              )}
              <Link href="https://app.certopus.com">
                <Button
                  variant="primary"
                  className="w-full h-[52px] text-[16px] bg-[#011E53] hover:bg-[#0A2E6B] text-white"
                  onClick={() => setIsMenuOpen(false)}
                >
                  Start Issuing
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default HeaderLanding;
