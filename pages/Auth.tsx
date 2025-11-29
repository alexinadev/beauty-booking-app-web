import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Button, Input, Card } from '../components/ui';
import { authService } from '../api';

export const Auth = () => {
    const navigate = useNavigate();
    const [phone, setPhone] = useState('');
    const [code, setCode] = useState('');
    const [step, setStep] = useState(1);

    const handleSend = async () => {
        await authService.sendOtp(phone);
        setStep(2);
    };

    const handleVerify = async () => {
        await authService.verifyOtp(phone, code);
        localStorage.setItem('auth_token', 'mock_token');
        localStorage.setItem('user_phone', phone);
        navigate(-1); // Go back
    };

    return (
        <div className="min-h-[80vh] flex items-center justify-center px-4">
            <Card className="w-full max-w-md p-8 space-y-6">
                <div className="text-center">
                    <h1 className="text-2xl font-bold text-gray-900">ورود به زیبانو</h1>
                    <p className="text-gray-500 mt-2 text-sm">برای رزرو نوبت، لطفا شماره موبایل خود را وارد کنید</p>
                </div>

                {step === 1 ? (
                    <div className="space-y-4">
                        <Input 
                            placeholder="شماره موبایل (مثلا 0912)" 
                            dir="ltr" 
                            className="text-center text-lg" 
                            value={phone} 
                            onChange={e => setPhone(e.target.value)}
                        />
                        <Button className="w-full h-12 text-lg bg-rose-600" onClick={handleSend}>دریافت کد تایید</Button>
                    </div>
                ) : (
                    <div className="space-y-4">
                        <Input 
                            placeholder="کد تایید" 
                            dir="ltr" 
                            className="text-center text-lg tracking-[1em]" 
                            value={code}
                            onChange={e => setCode(e.target.value)}
                        />
                        <Button className="w-full h-12 text-lg bg-rose-600" onClick={handleVerify}>تایید و ورود</Button>
                        <Button variant="ghost" className="w-full" onClick={() => setStep(1)}>تغییر شماره</Button>
                    </div>
                )}
            </Card>
        </div>
    );
};
