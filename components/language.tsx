import { useRouter } from "next/router";
import { useState } from "react";
import { ChevronUpIcon } from "@heroicons/react/24/solid"; // Adjusted import for Heroicons v2

export default function Language() {
  const router = useRouter();
  const [click1, setClick1] = useState<boolean>(false);

  const handleClick1 = () => setClick1(!click1);

  const onToggleLanguageClick = (newLocale: string) => {
    const { pathname, asPath, query } = router;
    router.push({ pathname, query }, asPath, { locale: newLocale });
    handleClick1();
  };

  const changeTo: string | undefined = router.locale;

  return (
    <div className="inline-block text-right">
      <button
        className="text-gray-700 py-2 px-4 rounded-lg focus:outline-none flex items-center "
        onClick={handleClick1}
        type="button"
      >
        {changeTo}
        <ChevronUpIcon className="w-3 h-3 ml-1" aria-hidden="true" />{" "}
        {/* Smaller up arrow icon */}
      </button>
      <div
        className={`${
          click1 ? "block" : "hidden"
        } absolute bottom-12 w-56 rounded-md shadow-lg bg-white ring-1 ring-black ring-opacity-5 -right-0.5`}
      >
        <button
          className="block w-full text-left px-4 py-2 text-gray-700 hover:bg-gray-100"
          onClick={() => onToggleLanguageClick("hi")}
        >
          <span>हिंदी</span>
        </button>
        <button
          className="block w-full text-left px-4 py-2 text-gray-700 hover:bg-gray-100"
          onClick={() => onToggleLanguageClick("en")}
        >
          <span>English</span>
        </button>
        <button
          className="block w-full text-left px-4 py-2 text-gray-700 hover:bg-gray-100"
          onClick={() => onToggleLanguageClick("es")}
        >
          <span>Español</span>
        </button>
        <button
          className="block w-full text-left px-4 py-2 text-gray-700 hover:bg-gray-100"
          onClick={() => onToggleLanguageClick("de")}
        >
          <span>Deutsch</span>
        </button>
        <button
          className="block w-full text-left px-4 py-2 text-gray-700 hover:bg-gray-100"
          onClick={() => onToggleLanguageClick("pt")}
        >
          <span>Português</span>
        </button>
        <button
          className="block w-full text-left px-4 py-2 text-gray-700 hover:bg-gray-100"
          onClick={() => onToggleLanguageClick("pt-BR")}
        >
          <span>Português Brasileiro</span>
        </button>
        <button
          className="block w-full text-left px-4 py-2 text-gray-700 hover:bg-gray-100"
          onClick={() => onToggleLanguageClick("ar")}
        >
          <span>عربي</span>
        </button>
        <button
          className="block w-full text-left px-4 py-2 text-gray-700 hover:bg-gray-100"
          onClick={() => onToggleLanguageClick("fr")}
        >
          <span>Français</span>
        </button>
        <button
          className="block w-full text-left px-4 py-2 text-gray-700 hover:bg-gray-100"
          onClick={() => onToggleLanguageClick("ro")}
        >
          <span>Românește</span>
        </button>
        <button
          className="block w-full text-left px-4 py-2 text-gray-700 hover:bg-gray-100"
          onClick={() => onToggleLanguageClick("vi")}
        >
          <span>tiếng Việt</span>
        </button>
        <button
          className="block w-full text-left px-4 py-2 text-gray-700 hover:bg-gray-100"
          onClick={() => onToggleLanguageClick("ru")}
        >
          <span>русский язык</span>
        </button>
        <button
          className="block w-full text-left px-4 py-2 text-gray-700 hover:bg-gray-100"
          onClick={() => onToggleLanguageClick("uk")}
        >
          <span>українська мова</span>
        </button>
        <button
          className="block w-full text-left px-4 py-2 text-gray-700 hover:bg-gray-100"
          onClick={() => onToggleLanguageClick("el")}
        >
          <span>Ελληνικά</span>
        </button>
      </div>
    </div>
  );
}
