import React, { useState, useEffect } from 'react';
import { useLocation, useNavigate, Navigate } from 'react-router-dom';
import { useQuery, useMutation } from '@tanstack/react-query';
import { ChevronRight, Calendar as CalendarIcon, Clock, User, CheckCircle, CreditCard } from 'lucide-react';
import { Button, Card, Badge, Skeleton, Input } from '../components/ui';
import { salonService, appointmentService, authService } from '../api';
import { formatJalaliDate, getNextDays, toPersianDigits, formatPrice, cn } from '../utils';
import { Salon, Service, Staff, TimeSlot } from '../types';

type BookingStep = 'STAFF' | 'DATETIME' | 'AUTH' | 'REVIEW';

export const BookingFlow = () => {
    const location = useLocation();
    const navigate = useNavigate();
    
    // Initial State from Navigation
    const initialState = location.state as { salon: Salon, service: Service } | null;

    const [currentStep, setCurrentStep] = useState<BookingStep>('STAFF');
    const [selectedStaff, setSelectedStaff] = useState<Staff | null>(null);
    const [selectedDate, setSelectedDate] = useState<Date>(new Date());
    const [selectedTime, setSelectedTime] = useState<string | null>(null);
    const [userPhone, setUserPhone] = useState(localStorage.getItem('user_phone') || '');
    const [authCode, setAuthCode] = useState('');
    const [isAuthSent, setIsAuthSent] = useState(false);
    const [userName, setUserName] = useState('');

    if (!initialState) return <Navigate to="/" />;
    const { salon, service } = initialState;

    // Fetch Slots
    const { data: slots, isLoading: loadingSlots } = useQuery({
        queryKey: ['slots', salon.id, selectedDate.toISOString().split('T')[0], selectedStaff?.id],
        queryFn: () => salonService.getSlots(salon.id, selectedDate.toISOString(), selectedStaff?.id || ''),
        enabled: currentStep === 'DATETIME'
    });

    // Mutations
    const bookMutation = useMutation({
        mutationFn: appointmentService.create,
        onSuccess: () => {
            navigate('/my-bookings');
        },
        onError: () => alert('خطا در ثبت نوبت')
    });

    const sendOtpMutation = useMutation({
        mutationFn: authService.sendOtp,
        onSuccess: () => setIsAuthSent(true)
    });

    const verifyOtpMutation = useMutation({
        mutationFn: () => authService.verifyOtp(userPhone, authCode),
        onSuccess: (data) => {
             localStorage.setItem('auth_token', 'mock_token'); // data.token
             localStorage.setItem('user_phone', userPhone);
             setCurrentStep('REVIEW');
        }
    });

    const handleStaffSelect = (staff: Staff | null) => {
        setSelectedStaff(staff);
        setCurrentStep('DATETIME');
    };

    const handleTimeSelect = (time: string) => {
        setSelectedTime(time);
        const hasAuth = !!localStorage.getItem('auth_token');
        setCurrentStep(hasAuth ? 'REVIEW' : 'AUTH');
    };

    const handleAuth = () => {
        if (!isAuthSent) {
            sendOtpMutation.mutate(userPhone);
        } else {
            verifyOtpMutation.mutate();
        }
    };

    const handleConfirm = () => {
        // Payment Logic would go here (Redirect to Zarinpal)
        // For demo, we create directly
        bookMutation.mutate({
            salonId: salon.id,
            serviceId: service.id,
            staffId: selectedStaff?.id,
            date: selectedDate.toISOString(),
            time: selectedTime,
            name: userName
        });
    };

    const steps = [
        { id: 'STAFF', label: 'متخصص' },
        { id: 'DATETIME', label: 'زمان' },
        { id: 'AUTH', label: 'احراز' },
        { id: 'REVIEW', label: 'تایید' },
    ];

    return (
        <div className="max-w-xl mx-auto pb-20 pt-4">
            {/* Progress */}
            <div className="flex items-center justify-between mb-8 px-4">
                {steps.map((s, idx) => {
                    const isDone = steps.findIndex(x => x.id === currentStep) > idx;
                    const isCurrent = s.id === currentStep;
                    return (
                        <div key={s.id} className="flex flex-col items-center gap-1">
                            <div className={cn("w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold transition-colors", 
                                isDone ? "bg-rose-600 text-white" : isCurrent ? "border-2 border-rose-600 text-rose-600" : "bg-gray-200 text-gray-500"
                            )}>
                                {isDone ? <CheckCircle size={16} /> : idx + 1}
                            </div>
                            <span className="text-[10px] text-gray-500">{s.label}</span>
                        </div>
                    );
                })}
            </div>

            <div className="px-4">
                {/* Step 1: Staff */}
                {currentStep === 'STAFF' && (
                    <div className="space-y-4 animate-in fade-in slide-in-from-right-4">
                        <h2 className="text-lg font-bold">انتخاب متخصص</h2>
                        <Card className="p-4 flex items-center gap-4 cursor-pointer hover:border-rose-400" onClick={() => handleStaffSelect(null)}>
                            <div className="w-12 h-12 rounded-full bg-rose-100 flex items-center justify-center text-rose-600">
                                <User />
                            </div>
                            <div>
                                <h3 className="font-medium">اولین وقت آزاد</h3>
                                <p className="text-xs text-gray-500">سریع‌ترین زمان ممکن با هر متخصصی</p>
                            </div>
                            <ChevronRight className="mr-auto text-gray-400" />
                        </Card>
                        {salon.staff.map(staff => (
                            <Card key={staff.id} className="p-4 flex items-center gap-4 cursor-pointer hover:border-rose-400" onClick={() => handleStaffSelect(staff)}>
                                <img src={staff.avatar} alt={staff.name} className="w-12 h-12 rounded-full object-cover" />
                                <div>
                                    <h3 className="font-medium">{staff.name}</h3>
                                    <p className="text-xs text-gray-500">{staff.specialties.join('، ')}</p>
                                </div>
                                <ChevronRight className="mr-auto text-gray-400" />
                            </Card>
                        ))}
                    </div>
                )}

                {/* Step 2: Date & Time */}
                {currentStep === 'DATETIME' && (
                    <div className="space-y-6 animate-in fade-in slide-in-from-right-4">
                        <h2 className="text-lg font-bold">انتخاب زمان</h2>
                        
                        {/* Date Scroller */}
                        <div className="flex gap-3 overflow-x-auto pb-4 hide-scrollbar">
                            {getNextDays(14).map((date, i) => {
                                const isSelected = date.toDateString() === selectedDate.toDateString();
                                return (
                                    <div 
                                        key={i} 
                                        onClick={() => setSelectedDate(date)}
                                        className={cn(
                                            "min-w-[80px] h-20 rounded-xl border flex flex-col items-center justify-center gap-1 cursor-pointer transition-colors",
                                            isSelected ? "bg-rose-600 text-white border-rose-600" : "bg-white text-gray-700 hover:border-rose-300"
                                        )}
                                    >
                                        <span className="text-sm font-medium">{formatJalaliDate(date).split(' ')[3]}</span>
                                        <span className="text-lg font-bold">{toPersianDigits(new Intl.DateTimeFormat('fa-IR', { day: 'numeric' }).format(date))}</span>
                                    </div>
                                )
                            })}
                        </div>

                        {/* Slots */}
                        {loadingSlots ? <div className="text-center py-10">در حال دریافت زمان‌ها...</div> : (
                            <div className="grid grid-cols-3 md:grid-cols-4 gap-3">
                                {slots?.map((slot, i) => (
                                    <Button 
                                        key={i} 
                                        disabled={!slot.available} 
                                        variant={slot.available ? "outline" : "ghost"}
                                        className={cn("h-12", slot.available && "hover:bg-rose-50 hover:border-rose-300 hover:text-rose-700")}
                                        onClick={() => handleTimeSelect(slot.time)}
                                    >
                                        {toPersianDigits(slot.time)}
                                    </Button>
                                ))}
                            </div>
                        )}
                        <Button variant="ghost" className="w-full mt-4" onClick={() => setCurrentStep('STAFF')}>بازگشت</Button>
                    </div>
                )}

                {/* Step 3: Auth */}
                {currentStep === 'AUTH' && (
                    <div className="space-y-4 animate-in fade-in slide-in-from-right-4">
                        <h2 className="text-lg font-bold">ورود به حساب کاربری</h2>
                        <Card className="p-6 space-y-4">
                            {!isAuthSent ? (
                                <>
                                    <div className="space-y-2">
                                        <label className="text-sm font-medium">شماره موبایل</label>
                                        <Input placeholder="09xxxxxxxxx" value={userPhone} onChange={e => setUserPhone(e.target.value)} dir="ltr" className="text-center text-lg" />
                                    </div>
                                    <Button className="w-full bg-rose-600" onClick={handleAuth} disabled={userPhone.length < 11 || sendOtpMutation.isPending}>
                                        {sendOtpMutation.isPending ? 'در حال ارسال...' : 'ارسال کد تایید'}
                                    </Button>
                                </>
                            ) : (
                                <>
                                    <div className="space-y-2">
                                        <label className="text-sm font-medium">کد تایید پیامک شده</label>
                                        <Input placeholder="- - - - -" value={authCode} onChange={e => setAuthCode(e.target.value)} dir="ltr" className="text-center text-lg tracking-widest" />
                                    </div>
                                    <div className="space-y-2">
                                        <label className="text-sm font-medium">نام و نام خانوادگی</label>
                                        <Input value={userName} onChange={e => setUserName(e.target.value)} />
                                    </div>
                                    <Button className="w-full bg-rose-600" onClick={handleAuth} disabled={authCode.length < 4 || verifyOtpMutation.isPending}>
                                        {verifyOtpMutation.isPending ? 'در حال بررسی...' : 'ورود و ادامه'}
                                    </Button>
                                    <button onClick={() => setIsAuthSent(false)} className="text-xs text-gray-500 w-full text-center mt-2 underline">تغییر شماره</button>
                                </>
                            )}
                        </Card>
                         <Button variant="ghost" className="w-full" onClick={() => setCurrentStep('DATETIME')}>بازگشت</Button>
                    </div>
                )}

                {/* Step 4: Review & Pay */}
                {currentStep === 'REVIEW' && (
                    <div className="space-y-6 animate-in fade-in slide-in-from-right-4">
                        <h2 className="text-lg font-bold">تایید نهایی و پرداخت</h2>
                        
                        <Card className="p-6 space-y-4 bg-rose-50 border-rose-100">
                            <div className="flex justify-between items-center border-b border-rose-200 pb-2">
                                <span className="text-gray-600">سرویس</span>
                                <span className="font-bold">{service.name}</span>
                            </div>
                             <div className="flex justify-between items-center border-b border-rose-200 pb-2">
                                <span className="text-gray-600">متخصص</span>
                                <span className="font-bold">{selectedStaff ? selectedStaff.name : 'هر متخصصی'}</span>
                            </div>
                            <div className="flex justify-between items-center border-b border-rose-200 pb-2">
                                <span className="text-gray-600">زمان</span>
                                <span className="font-bold" dir="rtl">{formatJalaliDate(selectedDate)} ساعت {toPersianDigits(selectedTime || '')}</span>
                            </div>
                            <div className="flex justify-between items-center pt-2">
                                <span className="text-gray-900 font-bold">مبلغ کل</span>
                                <span className="font-bold text-rose-700 text-lg">{formatPrice(service.price)}</span>
                            </div>
                        </Card>

                        <div className="bg-blue-50 p-4 rounded-lg text-sm text-blue-800 flex gap-2">
                             <CreditCard size={16} className="shrink-0 mt-0.5" />
                             <p>برای نهایی کردن رزرو، پرداخت بیعانه (۲۰٪ مبلغ) الزامی است. مابقی مبلغ در سالن دریافت می‌شود.</p>
                        </div>

                        <div className="fixed bottom-0 left-0 right-0 p-4 bg-white border-t md:relative md:bg-transparent md:border-0 md:p-0">
                            <div className="flex gap-4 items-center">
                                <div className="flex-1 md:hidden">
                                     <span className="text-xs text-gray-500 block">قابل پرداخت</span>
                                     <span className="font-bold text-rose-700">{formatPrice(service.price * 0.2)}</span>
                                </div>
                                <Button size="lg" className="w-2/3 md:w-full bg-green-600 hover:bg-green-700" onClick={handleConfirm} disabled={bookMutation.isPending}>
                                    {bookMutation.isPending ? 'در حال ثبت...' : 'پرداخت و ثبت نهایی'}
                                </Button>
                            </div>
                        </div>
                    </div>
                )}
            </div>
        </div>
    );
};
