import * as React from "react";
import * as NavigationMenuPrimitive from "@radix-ui/react-navigation-menu";
import {
  ChevronDown,
  BookText,
  FileCode,
  Wrench,
  Users,
  Award,
  Brain,
  Plane,
  Landmark,
  GraduationCap,
  HardHat,
  Building2,
  Building,
  Siren,
  School,
  type LucideIcon,
} from "lucide-react";
import Link from "next/link"; // Import Link from Next.js
import { cn } from "@/lib/utils";
import { useCases } from "@/lib/use-case-data";

const useCaseIconMap: Record<string, LucideIcon> = {
  Plane,
  Landmark,
  GraduationCap,
  HardHat,
  Building2,
  Building,
  Siren,
  School,
};

type MenuItem = {
  itemName: string;
  itemRoute: string;
  description?: string;
  subItems?: {
    itemName: string;
    itemRoute: string;
    description: string;
    icon: React.ReactNode;
  }[];
};

const menuContent: MenuItem[] = [
  { itemName: "About", itemRoute: "/about" },
  { itemName: "Pricing", itemRoute: "/pricing" },
  {
    itemName: "Solutions",
    itemRoute: "#",
    subItems: useCases.map((uc) => {
      const IconComponent = useCaseIconMap[uc.icon || ""] || Award;
      return {
        itemName: uc.industry,
        itemRoute: `/use-cases/${uc.slug}`,
        description: uc.shortDescription,
        icon: <IconComponent className="w-5 h-5" />,
      };
    }),
  },
  {
    itemName: "Resources",
    itemRoute: "/resources",
    subItems: [
      {
        itemName: "Blog",
        itemRoute: "https://certopus.com/blog",
        description: "Latest insights and articles",
        icon: <BookText className="w-5 h-5" />,
      },
      {
        itemName: "API Docs",
        itemRoute: "https://certopus.readme.io",
        description: "Complete API documentation",
        icon: <FileCode className="w-5 h-5" />,
      },
      {
        itemName: "Learn",
        itemRoute: "https://learn.certopus.com",
        description: "Learning resources and tutorials",
        icon: <Brain className="w-5 h-5" />,
      },
      {
        itemName: "Badges",
        itemRoute: "/badges",
        description: "Issue and manage digital badges",
        icon: <Award className="w-5 h-5" />,
      },
      {
        itemName: "Tools",
        itemRoute: "/tools",
        description: "Signature creator and design tools",
        icon: <Wrench className="w-5 h-5" />,
      },
      {
        itemName: "Customers",
        itemRoute: "/customers",
        description: "Success stories and case studies",
        icon: <Users className="w-5 h-5" />,
      },
    ],
  },
  {
    itemName: "Verify",
    itemRoute: "/verify",
    description: "Verify your identity and access.",
  },
  {
    itemName: "Book a meeting",
    itemRoute: "https://cal.com/vraj-certopus/30min",
    description: "Schedule a meeting with our team.",
  },
];

const NavigationMenu = React.forwardRef<
  React.ElementRef<typeof NavigationMenuPrimitive.Root>,
  React.ComponentPropsWithoutRef<typeof NavigationMenuPrimitive.Root>
>(({ className, children, ...props }, ref) => (
  <NavigationMenuPrimitive.Root
    ref={ref}
    className={cn(className || "")}
    {...props}
  >
    <NavigationMenuPrimitive.List className="flex items-center space-x-1 lg:space-x-2">
      {menuContent.map((val, i) => (
        <NavigationMenuPrimitive.Item key={i} className="relative">
          {val.subItems ? (
            <>
              <NavigationMenuPrimitive.Trigger className="group inline-flex w-max cursor-pointer items-center justify-center rounded-md px-5 py-2.5 font-medium leading-none transition-[background] duration-100 ease-in-out hover:bg-[#F3F4F6] hover:text-[#011E53] focus:bg-[#F3F4F6] focus:text-[#011E53] focus:outline-none disabled:pointer-events-none disabled:opacity-50 data-[active]:bg-[#F3F4F6] data-[state=open]:bg-[#F3F4F6] data-[active]:text-[#011E53] data-[state=open]:text-[#011E53] text-[15px] text-gray-700">
                {val.itemName}
                <ChevronDown
                  className="relative top-[1px] ml-1 h-4 w-4 transition duration-200 group-data-[state=open]:rotate-180"
                  aria-hidden="true"
                />
              </NavigationMenuPrimitive.Trigger>
              <NavigationMenuPrimitive.Content className="absolute left-0 top-full mt-2 w-[700px] rounded-lg shadow-xl shadow-black/5 bg-white border border-gray-100 p-4 data-[state=open]:animate-in">
                <div className="grid grid-cols-2 gap-4">
                  {val.subItems?.map((subItem, j) => (
                    <Link
                      key={j}
                      href={subItem.itemRoute}
                      className="flex items-start p-3 space-x-3 leading-none no-underline transition-colors border border-transparent rounded-md outline-none select-none hover:bg-slate-100 hover:border-slate-200"
                    >
                      <div className="flex items-center justify-center w-10 h-10 border rounded-md border-slate-200 bg-slate-50 text-slate-600">
                        {subItem.icon}
                      </div>
                      <div className="space-y-1">
                        <div className="text-base font-medium leading-none text-gray-900">
                          {subItem.itemName}
                        </div>
                        <p className="text-sm leading-snug text-gray-600 line-clamp-1">
                          {subItem.description}
                        </p>
                      </div>
                    </Link>
                  ))}
                </div>
              </NavigationMenuPrimitive.Content>
            </>
          ) : (
            <Link
              href={val.itemRoute}
              className="group inline-flex w-max cursor-pointer items-center justify-center rounded-md px-5 py-2.5 font-medium leading-none transition-[background] duration-100 ease-in-out hover:bg-[#F3F4F6] hover:text-[#011E53] focus:bg-[#F3F4F6] focus:text-[#011E53] focus:outline-none disabled:pointer-events-none disabled:opacity-50 data-[active]:bg-[#F3F4F6] data-[state=open]:bg-[#F3F4F6] data-[active]:text-[#011E53] data-[state=open]:text-[#011E53] text-[15px] text-gray-700"
            >
              {val.itemName}
            </Link>
          )}
        </NavigationMenuPrimitive.Item>
      ))}
    </NavigationMenuPrimitive.List>
  </NavigationMenuPrimitive.Root>
));

NavigationMenu.displayName = "NavigationMenu";

const NavigationMenuLink = NavigationMenuPrimitive.Link;
const NavigationMenuList = NavigationMenuPrimitive.List;
const NavigationMenuItem = NavigationMenuPrimitive.Item;
const NavigationMenuContent = NavigationMenuPrimitive.Content;
const NavigationMenuTrigger = NavigationMenuPrimitive.Trigger;

const navigationMenuTriggerStyle = () =>
  cn(
    "group inline-flex items-center justify-center rounded-md px-4 py-2 text-sm font-medium hover:bg-accent hover:text-accent-foreground focus:bg-accent focus:text-accent-foreground focus:outline-none disabled:pointer-events-none disabled:opacity-50 data-[active]:bg-accent/50 data-[state=open]:bg-accent/50"
  );

const MenuContent = menuContent;

export {
  NavigationMenu,
  NavigationMenuList,
  NavigationMenuItem,
  NavigationMenuContent,
  NavigationMenuTrigger,
  NavigationMenuLink,
  navigationMenuTriggerStyle,
  MenuContent,
};
