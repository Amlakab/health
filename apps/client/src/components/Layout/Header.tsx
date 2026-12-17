import { useState } from "react";
import { Link } from "react-router-dom";
import { Search, User, Users, Settings, FileText, Mail, Lock, Stethoscope, BarChart, Briefcase, Key } from "lucide-react";
import { useTranslation } from "react-i18next";
import { useAuthStore } from "../../store/authStore";
import { NotificationBell } from "../notifications/NotificationBell";
import ProfileSwitcher from "./ProfileSwitcher";
import { ThemeToggle } from "./ThemeToggle";
import { LanguageSwitcher } from "./LanguageSwitcher";

export default function Header({ onOpenSearch }: { onOpenSearch?: () => void }) {
  const user = useAuthStore((state) => state.user);
  const { t } = useTranslation(["common", "a11y"]);
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);

  return (
    <header className="sticky top-0 z-20 flex h-16 w-full items-center justify-between border-b border-border bg-card/90 px-4 shadow-sm backdrop-blur sm:px-6 lg:px-8">
      
      {/* Left Side */}
      <div className="min-w-0">
        <div className="truncate text-sm font-semibold uppercase tracking-wide text-muted-foreground">
          {t("common:appName")}
        </div>
        {user?.role && (
          <div className="truncate text-base font-semibold text-foreground">
            {user.role.replace("_", " ")} workspace
          </div>
        )}
      </div>

      {/* Right Side */}
      <div className="flex items-center gap-2 sm:gap-3">
        {onOpenSearch && (
          <button
            type="button"
            onClick={onOpenSearch}
            className="flex h-9 items-center gap-2 rounded-md border border-border bg-background/80 px-3 text-sm text-muted-foreground shadow-sm transition hover:bg-accent hover:text-accent-foreground"
          >
            <Search className="h-4 w-4" />
            <span className="hidden sm:inline">{t("common:search")}</span>
            <kbd className="hidden rounded border border-border px-1 text-xs sm:inline">Ctrl K</kbd>
          </button>
        )}

        {user?.role === "PATIENT" && <ProfileSwitcher />}
        <LanguageSwitcher />
        <ThemeToggle />
        <NotificationBell />

        {/* 🔥 USER PROFILE DROPDOWN */}
        <div className="relative">
          <div 
            className="flex items-center gap-3 cursor-pointer select-none ml-2"
            onClick={() => setIsDropdownOpen(!isDropdownOpen)}
          >
            <div className="hidden text-right text-sm font-medium xl:block">
              <div className="truncate">{user?.role === "ADMIN" ? "Sysadmin" : user?.email}</div>
            </div>
            <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-primary/10 font-bold text-primary ring-1 ring-primary/20">
              {user?.email?.[0]?.toUpperCase() || "A"}
            </div>
          </div>

          {/* Dropdown Menu */}
          {isDropdownOpen && (
            <>
              {/* Invisible overlay to close dropdown when clicking outside */}
              <div className="fixed inset-0 z-40" onClick={() => setIsDropdownOpen(false)}></div>
              
              <div className="absolute right-0 top-12 w-56 bg-white text-gray-800 border rounded-md shadow-lg py-1 z-50">
                <Link to="/users" className="flex items-center gap-3 px-4 py-2 hover:bg-gray-100 text-sm" onClick={() => setIsDropdownOpen(false)}>
                  <User className="text-gray-500 h-4 w-4" /> Users
                </Link>
                <Link to="/groups" className="flex items-center gap-3 px-4 py-2 hover:bg-gray-100 text-sm" onClick={() => setIsDropdownOpen(false)}>
                  <Users className="text-gray-500 h-4 w-4" /> Groups
                </Link>
                <div className="flex items-center gap-3 px-4 py-2 hover:bg-gray-100 text-sm cursor-pointer">
                  <Key className="text-gray-500 h-4 w-4" /> Access Control
                </div>
                <div className="flex items-center gap-3 px-4 py-2 hover:bg-gray-100 text-sm cursor-pointer">
                  <FileText className="text-gray-500 h-4 w-4" /> Eventlogs
                </div>
                <Link to="/settings" className="flex items-center gap-3 px-4 py-2 hover:bg-gray-100 text-sm" onClick={() => setIsDropdownOpen(false)}>
                  <Settings className="text-gray-500 h-4 w-4" /> Settings
                </Link>
                
                <div className="border-t my-1"></div>
                
                <div className="flex items-center gap-3 px-4 py-2 hover:bg-gray-100 text-sm cursor-pointer">
                  <FileText className="text-gray-500 h-4 w-4" /> Files
                </div>
                <div className="flex items-center gap-3 px-4 py-2 hover:bg-gray-100 text-sm cursor-pointer">
                  <Mail className="text-gray-500 h-4 w-4" /> Mails
                </div>
                <div className="flex items-center gap-3 px-4 py-2 hover:bg-gray-100 text-sm cursor-pointer">
                  <Lock className="text-gray-500 h-4 w-4" /> Locks
                </div>
                <div className="flex items-center gap-3 px-4 py-2 hover:bg-gray-100 text-sm cursor-pointer">
                  <Stethoscope className="text-gray-500 h-4 w-4" /> Cases
                </div>
                <div className="flex items-center gap-3 px-4 py-2 hover:bg-gray-100 text-sm cursor-pointer">
                  <BarChart className="text-gray-500 h-4 w-4" /> Stats
                </div>
                <div className="flex items-center gap-3 px-4 py-2 hover:bg-gray-100 text-sm cursor-pointer">
                  <Briefcase className="text-gray-500 h-4 w-4" /> Jobs
                </div>
              </div>
            </>
          )}
        </div>
      </div>
    </header>
  );
}