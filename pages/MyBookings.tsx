import React from 'react';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { Calendar, Clock, MapPin, XCircle } from 'lucide-react';
import { Button, Card, Skeleton, Badge } from '../components/ui';
import { appointmentService } from '../api';
import { formatJalaliDate, toPersianDigits, formatPrice } from '../utils';

export const MyBookings = () => {
    const queryClient = useQueryClient();
    const { data: bookings, isLoading } = useQuery({
        queryKey: ['my-bookings'],
        queryFn: appointmentService.getMyBookings
    });

    const cancelMutation = useMutation({
        mutationFn: appointmentService.cancel,
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: ['my-bookings'] });
        }
    });

    return (
        <div className="space-y-6 pb-20">
            <h1 className="text-2xl font-bold px-4 md:px-0">نوبت‌های من</h1>

            {isLoading ? (
                Array(3).fill(0).map((_, i) => <Skeleton key={i} className="h-40 w-full rounded-xl" />)
            ) : bookings?.length === 0 ? (
                <div className="text-center py-20 text-gray-500">
                    هنوز نوبتی رزرو نکرده‌اید
                </div>
            ) : (
                <div className="grid gap-4 px-4 md:px-0">
                    {bookings?.map(booking => (
                        <Card key={booking.id} className="p-5 flex flex-col gap-4 border-l-4 border-l-rose-500">
                            <div className="flex justify-between items-start">
                                <div>
                                    <h3 className="font-bold text-lg text-gray-900">{booking.serviceName}</h3>
                                    <p className="text-sm text-gray-500 flex items-center gap-1 mt-1">
                                        <MapPin size={12} />
                                        {booking.salonName}
                                    </p>
                                </div>
                                <StatusBadge status={booking.status} />
                            </div>

                            <div className="flex gap-4 text-sm text-gray-700 bg-gray-50 p-3 rounded-lg">
                                <div className="flex items-center gap-1">
                                    <Calendar size={14} className="text-rose-600" />
                                    {formatJalaliDate(new Date(booking.date))}
                                </div>
                                <div className="flex items-center gap-1">
                                    <Clock size={14} className="text-rose-600" />
                                    {toPersianDigits(booking.time)}
                                </div>
                            </div>

                            <div className="flex justify-between items-center pt-2 border-t mt-auto">
                                <div className="flex items-center gap-2">
                                     <img src={`https://ui-avatars.com/api/?name=${booking.staffName}&background=random`} className="w-6 h-6 rounded-full" />
                                     <span className="text-sm text-gray-600">{booking.staffName}</span>
                                </div>
                                {booking.status === 'CONFIRMED' && (
                                    <Button 
                                        variant="ghost" 
                                        size="sm" 
                                        className="text-red-500 hover:text-red-700 hover:bg-red-50"
                                        onClick={() => {
                                            if(window.confirm('آیا از لغو نوبت اطمینان دارید؟')) {
                                                cancelMutation.mutate(booking.id);
                                            }
                                        }}
                                    >
                                        <XCircle size={14} className="ml-1" />
                                        لغو نوبت
                                    </Button>
                                )}
                            </div>
                        </Card>
                    ))}
                </div>
            )}
        </div>
    );
};

const StatusBadge = ({ status }: { status: string }) => {
    switch (status) {
        case 'CONFIRMED': return <Badge variant="success">قطعی شده</Badge>;
        case 'CANCELLED': return <Badge variant="default" className="bg-red-100 text-red-700">لغو شده</Badge>;
        case 'PENDING': return <Badge variant="warning">در انتظار پرداخت</Badge>;
        default: return <Badge>{status}</Badge>;
    }
}
