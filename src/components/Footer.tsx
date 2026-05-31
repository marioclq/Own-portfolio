import { useLang } from "@/context/LangContext";

export default function Footer() {
  const { t } = useLang();
  return (
    <footer className="px-6 py-10 text-center text-sm text-slate-500">
      <p>
        © {new Date().getFullYear()} Mario Elvey Ccallo Luque · {t("footer")}
      </p>
    </footer>
  );
}
