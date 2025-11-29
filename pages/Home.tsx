import React from 'react';
import { Link } from 'react-router-dom';
import { Search, MapPin, Star } from 'lucide-react';
import { Button, Card, Skeleton } from '../components/ui';
import { useQuery } from '@tanstack/react-query';
import { salonService } from '../api';
import { formatPrice, toPersianDigits } from '../utils';

export const Home = () => {
    const { data: popularSalons, isLoading } = useQuery({
        queryKey: ['salons', 'popular'],
        queryFn: () => salonService.getAll()
    });

    return (
        <div className="space-y-8 animate-in fade-in duration-500">
            {/* Hero Section */}
            <section className="relative overflow-hidden rounded-b-3xl md:rounded-3xl bg-rose-600 text-white px-6 py-12 md:py-20 shadow-lg">
                <div className="relative z-10 max-w-2xl mx-auto text-center space-y-6">
                    <h1 className="text-3xl md:text-5xl font-extrabold leading-tight">
                        زیبایی خود را به ما بسپارید
                    </h1>
                    <p className="text-rose-100 text-lg">
                        رزرو آنلاین بهترین سالن‌های زیبایی، کلینیک‌ها و مراکز اسپا در شهر شما
                    </p>
                    
                    <div className="mt-8 flex flex-col md:flex-row gap-2 bg-white p-2 rounded-xl shadow-xl">
                        <div className="relative flex-1">
                            <MapPin className="absolute right-3 top-3 text-gray-400" size={20} />
                            <input 
                                type="text" 
                                placeholder="شهر یا محله (مثلا: تهران، سعادت آباد)"
                                className="w-full h-12 pr-10 pl-4 rounded-lg bg-gray-50 text-gray-900 placeholder:text-gray-400 focus:outline-none"
                            />
                        </div>
                        <Button size="lg" className="w-full md:w-auto bg-rose-600 hover:bg-rose-700">
                            <Search className="ml-2" size={18} />
                            جستجو
                        </Button>
                    </div>
                </div>
                {/* Decorative Pattern */}
                <div className="absolute top-0 left-0 w-full h-full opacity-10 pointer-events-none">
                     <svg width="100%" height="100%"><pattern id="pattern" x="0" y="0" width="40" height="40" patternUnits="userSpaceOnUse"><circle cx="2" cy="2" r="1" fill="currentColor"></circle></pattern><rect x="0" y="0" width="100%" height="100%" fill="url(#pattern)"></rect></svg>
                </div>
            </section>

            {/* Categories */}
            <section className="px-4 md:px-0">
                <h2 className="text-xl font-bold text-gray-900 mb-4">خدمات محبوب</h2>
                <div className="grid grid-cols-4 md:grid-cols-6 gap-4">
                    {categories.map((cat) => (
                        <Link to={`/salons?category=${cat.id}`} key={cat.id} className="flex flex-col items-center gap-2 group">
                            <div className="w-16 h-16 rounded-full bg-rose-50 flex items-center justify-center text-rose-600 transition-colors group-hover:bg-rose-100 group-hover:scale-105">
                                {cat.icon}
                            </div>
                            <span className="text-xs md:text-sm font-medium text-gray-700">{cat.name}</span>
                        </Link>
                    ))}
                </div>
            </section>

            {/* Popular Salons */}
            <section className="px-4 md:px-0 pb-10">
                <div className="flex items-center justify-between mb-4">
                    <h2 className="text-xl font-bold text-gray-900">برترین‌های هفته</h2>
                    <Link to="/salons" className="text-sm text-rose-600 hover:underline font-medium">مشاهده همه</Link>
                </div>
                
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                    {isLoading ? (
                        Array(4).fill(0).map((_, i) => <Skeleton key={i} className="h-64 w-full rounded-xl" />)
                    ) : (
                        popularSalons?.slice(0, 4).map((salon) => (
                            <Link to={`/salons/${salon.slug}`} key={salon.id}>
                                <Card className="overflow-hidden hover:shadow-md transition-shadow h-full flex flex-col">
                                    <div className="relative aspect-[4/3]">
                                        <img src={salon.image} alt={salon.name} className="object-cover w-full h-full" />
                                        <div className="absolute top-2 right-2 bg-white/90 backdrop-blur px-2 py-1 rounded-md flex items-center gap-1 text-xs font-bold text-gray-900 shadow-sm">
                                            <Star size={12} className="fill-yellow-400 text-yellow-400" />
                                            {toPersianDigits(salon.rating)}
                                        </div>
                                    </div>
                                    <div className="p-4 flex flex-col flex-1">
                                        <h3 className="font-bold text-gray-900 mb-1">{salon.name}</h3>
                                        <p className="text-gray-500 text-xs mb-3 flex items-center gap-1">
                                            <MapPin size={12} />
                                            {salon.address}
                                        </p>
                                        <div className="mt-auto pt-3 border-t flex items-center justify-between">
                                            <span className="text-xs text-gray-500">{toPersianDigits(salon.reviewCount)} نظر</span>
                                            <span className="text-xs font-medium text-rose-600 bg-rose-50 px-2 py-1 rounded">رزرو آنلاین</span>
                                        </div>
                                    </div>
                                </Card>
                            </Link>
                        ))
                    )}
                </div>
            </section>
        </div>
    );
};

const categories = [
    { id: 'hair', name: 'مو', icon: <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/></svg> },
    { id: 'skin', name: 'پوست', icon: <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10"/><path d="M8 14s1.5 2 4 2 4-2 4-2"/><line x1="9" y1="9" x2="9.01" y2="9"/><line x1="15" y1="9" x2="15.01" y2="9"/></svg> },
    { id: 'nail', name: 'ناخن', icon: <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14 2 14 8 20 8"/></svg> },
    { id: 'makeup', name: 'میکاپ', icon: <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M7 21a2 2 0 0 1-2-2V9a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2v10a2 2 0 0 1-2 2H7z"/></svg> },
    { id: 'massage', name: 'ماساژ', icon: <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M7 17m-2 0a2 2 0 1 0 4 0a2 2 0 1 0-4 0"/><path d="M17 17m-2 0a2 2 0 1 0 4 0a2 2 0 1 0-4 0"/></svg> },
    { id: 'laser', name: 'لیزر', icon: <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"/></svg> },
];
