import React, { useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useQuery } from '@tanstack/react-query';
import { MapPin, Star, Clock, ChevronLeft } from 'lucide-react';
import { Button, Card, Skeleton, Badge } from '../components/ui';
import { salonService } from '../api';
import { formatPrice, toPersianDigits } from '../utils';
import { Service } from '../types';

export const SalonDetail = () => {
    const { slug } = useParams<{ slug: string }>();
    const navigate = useNavigate();
    
    const { data: salon, isLoading } = useQuery({
        queryKey: ['salon', slug],
        queryFn: () => salonService.getBySlug(slug || ''),
        enabled: !!slug
    });

    if (isLoading) return <DetailSkeleton />;
    if (!salon) return <div className="p-10 text-center">سالن یافت نشد</div>;

    const handleBook = (service: Service) => {
        // Navigate to booking flow with state
        navigate('/booking', { state: { salon, service } });
    };

    return (
        <div className="pb-24">
            {/* Header Image */}
            <div className="relative h-64 md:h-80 -mx-4 md:mx-0 md:rounded-2xl overflow-hidden">
                <img src={salon.image} alt={salon.name} className="w-full h-full object-cover" />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
                <div className="absolute bottom-4 right-4 text-white">
                    <h1 className="text-2xl font-bold mb-1">{salon.name}</h1>
                    <div className="flex items-center gap-2 text-sm opacity-90">
                        <MapPin size={14} />
                        {salon.address}
                    </div>
                </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mt-6">
                {/* Main Content */}
                <div className="lg:col-span-2 space-y-6">
                    {/* Info */}
                    <div className="flex items-center gap-4 text-sm">
                        <div className="flex items-center gap-1 text-yellow-500 font-bold">
                            <Star size={16} className="fill-current" />
                            {toPersianDigits(salon.rating)}
                        </div>
                        <span className="text-gray-400">|</span>
                        <span className="text-gray-600">{toPersianDigits(salon.reviewCount)} نظر</span>
                        <span className="text-gray-400">|</span>
                        <span className="text-green-600 font-medium">باز است</span>
                    </div>

                    <p className="text-gray-600 leading-relaxed text-sm text-justify">
                        {salon.description}
                    </p>

                    {/* Staff */}
                    <div>
                        <h2 className="font-bold text-gray-900 mb-4">متخصصین</h2>
                        <div className="flex gap-4 overflow-x-auto pb-4 hide-scrollbar">
                            {salon.staff.map(member => (
                                <div key={member.id} className="flex flex-col items-center gap-2 min-w-[80px]">
                                    <img src={member.avatar} alt={member.name} className="w-16 h-16 rounded-full object-cover border-2 border-white shadow-sm" />
                                    <span className="text-xs font-medium text-gray-700 text-center truncate w-full">{member.name}</span>
                                </div>
                            ))}
                        </div>
                    </div>

                    {/* Services */}
                    <div>
                        <h2 className="font-bold text-gray-900 mb-4">خدمات</h2>
                        <div className="space-y-3">
                            {salon.services.map(service => (
                                <Card key={service.id} className="p-4 flex items-center justify-between hover:border-rose-200 transition-colors">
                                    <div>
                                        <h3 className="font-medium text-gray-900">{service.name}</h3>
                                        <div className="flex items-center gap-3 mt-1">
                                            <span className="text-xs text-gray-500 flex items-center gap-1">
                                                <Clock size={12} />
                                                {toPersianDigits(service.duration)} دقیقه
                                            </span>
                                            <Badge variant="default" className="text-[10px]">{service.category}</Badge>
                                        </div>
                                    </div>
                                    <div className="flex flex-col items-end gap-2">
                                        <span className="font-bold text-gray-900 text-sm">{formatPrice(service.price)}</span>
                                        <Button size="sm" variant="outline" className="h-8 border-rose-200 text-rose-600 hover:bg-rose-50 hover:border-rose-300" onClick={() => handleBook(service)}>
                                            انتخاب
                                        </Button>
                                    </div>
                                </Card>
                            ))}
                        </div>
                    </div>
                </div>

                {/* Desktop Sticky Sidebar (Contact/Map placeholder) */}
                <div className="hidden lg:block space-y-4">
                     <Card className="p-6 sticky top-24">
                        <h3 className="font-bold mb-4">اطلاعات تماس</h3>
                        <div className="space-y-3 text-sm text-gray-600">
                             <div className="flex items-center gap-2">
                                <MapPin size={16} className="text-rose-600"/>
                                {salon.address}
                             </div>
                             <div className="w-full h-40 bg-gray-100 rounded-lg mt-4 flex items-center justify-center text-gray-400">
                                 نقشه
                             </div>
                        </div>
                     </Card>
                </div>
            </div>
        </div>
    );
};

const DetailSkeleton = () => (
    <div className="space-y-6">
        <Skeleton className="h-64 w-full rounded-none md:rounded-2xl" />
        <div className="space-y-2">
            <Skeleton className="h-8 w-1/3" />
            <Skeleton className="h-4 w-full" />
            <Skeleton className="h-4 w-2/3" />
        </div>
        <div className="space-y-4">
             <Skeleton className="h-20 w-full" />
             <Skeleton className="h-20 w-full" />
        </div>
    </div>
);
