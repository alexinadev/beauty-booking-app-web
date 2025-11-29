import React from 'react';
import { NavLink, useLocation, Outlet } from 'react-router-dom';
import { Home, Search, Calendar, User } from 'lucide-react';
import { cn } from '../utils';

export const Layout = () => {
  return (
    <div className="min-h-screen bg-gray-50 pb-20 md:pb-0">
      <header className="sticky top-0 z-40 w-full border-b bg-white/80 backdrop-blur-md hidden md:block">
        <div className="container mx-auto flex h-16 items-center justify-between px-4">
            <div className="flex items-center gap-2">
                <div className="h-8 w-8 rounded-full bg-rose-600 flex items-center justify-center text-white font-bold">Z</div>
                <span className="text-xl font-bold text-gray-900">زیبانو</span>
            </div>
            <nav className="flex gap-6">
                <NavLink to="/" className={({isActive}) => cn("text-sm font-medium transition-colors hover:text-rose-600", isActive ? "text-rose-600" : "text-gray-600")}>خانه</NavLink>
                <NavLink to="/salons" className={({isActive}) => cn("text-sm font-medium transition-colors hover:text-rose-600", isActive ? "text-rose-600" : "text-gray-600")}>سالن‌ها</NavLink>
                <NavLink to="/my-bookings" className={({isActive}) => cn("text-sm font-medium transition-colors hover:text-rose-600", isActive ? "text-rose-600" : "text-gray-600")}>نوبت‌های من</NavLink>
            </nav>
            <div className="flex items-center gap-2">
                 <NavLink to="/auth" className="text-sm font-medium text-gray-700 hover:text-gray-900">ورود / ثبت نام</NavLink>
            </div>
        </div>
      </header>

      <main className="container mx-auto min-h-[calc(100vh-4rem)] md:px-4 md:py-6">
        <Outlet />
      </main>

      {/* Mobile Bottom Nav */}
      <div className="fixed bottom-0 left-0 right-0 z-50 border-t bg-white md:hidden">
        <nav className="grid grid-cols-4 h-16">
            <MobileNavItem to="/" icon={<Home size={20} />} label="خانه" />
            <MobileNavItem to="/salons" icon={<Search size={20} />} label="جستجو" />
            <MobileNavItem to="/my-bookings" icon={<Calendar size={20} />} label="نوبت‌ها" />
            <MobileNavItem to="/auth" icon={<User size={20} />} label="پروفایل" />
        </nav>
      </div>
    </div>
  );
};

const MobileNavItem = ({ to, icon, label }: { to: string, icon: React.ReactNode, label: string }) => {
    return (
        <NavLink to={to} className={({ isActive }) => cn(
            "flex flex-col items-center justify-center gap-1 transition-colors",
            isActive ? "text-rose-600" : "text-gray-500 hover:text-gray-900"
        )}>
            {icon}
            <span className="text-[10px] font-medium">{label}</span>
        </NavLink>
    );
}
