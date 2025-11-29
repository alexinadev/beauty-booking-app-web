import React from 'react';
import { useSearchParams, Link } from 'react-router-dom';
import { useQuery } from '@tanstack/react-query';
import { MapPin, Star, Filter } from 'lucide-react';
import { Button, Card, Skeleton } from '../components/ui';
import { salonService } from '../api';
import { toPersianDigits } from '../utils';

export const SalonList = () => {
    const [searchParams] = useSearchParams();
    const category = searchParams.get('category');
    
    const { data: salons, isLoading } = useQuery({
        queryKey: ['salons', category],
        queryFn: () => salonService.getAll({ category: category || undefined })
    });

    return (
        <div className="space-y-6">
            {/* Filter Bar */}
            <div className="flex gap-2 overflow-x-auto pb-2 px-4 md:px-0">
                <Button variant="outline" size="sm" className="rounded-full flex items-center gap-1">
                    <Filter size={14} />
                    فیلترها
                </Button>
                <Button variant={category === 'hair' ? 'primary' : 'outline'} size="sm" className="rounded-full">مو</Button>
                <Button variant={category === 'skin' ? 'primary' : 'outline'} size="sm" className="rounded-full">پوست</Button>
                <Button variant={category === 'nail' ? 'primary' : 'outline'} size="sm" className="rounded-full">ناخن</Button>
            </div>

            <div className="grid gap-4 px-4 md:px-0">
                {isLoading ? (
                    Array(3).fill(0).map((_, i) => <Skeleton key={i} className="h-32 w-full rounded-xl" />)
                ) : (
                    salons?.map(salon => (
                        <Link key={salon.id} to={`/salons/${salon.slug}`}>
                            <Card className="flex overflow-hidden h-32 hover:shadow-md transition-shadow">
                                <img src={salon.image} className="w-32 h-full object-cover" alt={salon.name} />
                                <div className="p-3 flex flex-col flex-1 justify-between">
                                    <div>
                                        <div className="flex justify-between items-start">
                                            <h3 className="font-bold text-gray-900 line-clamp-1">{salon.name}</h3>
                                            <div className="flex items-center text-xs font-bold text-gray-900 bg-gray-100 px-1.5 py-0.5 rounded">
                                                <Star size={10} className="fill-yellow-400 text-yellow-400 ml-1" />
                                                {toPersianDigits(salon.rating)}
                                            </div>
                                        </div>
                                        <p className="text-xs text-gray-500 mt-1 flex items-center gap-1 line-clamp-1">
                                            <MapPin size={10} />
                                            {salon.address}
                                        </p>
                                    </div>
                                    <div className="flex justify-between items-end">
                                        <span className="text-xs text-gray-400">{toPersianDigits(salon.reviewCount)} نظر</span>
                                        <Button size="sm" className="h-7 text-xs bg-rose-600">رزرو</Button>
                                    </div>
                                </div>
                            </Card>
                        </Link>
                    ))
                )}
            </div>
        </div>
    );
};
