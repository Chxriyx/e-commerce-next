import React, { useState, FormEvent, useEffect } from 'react';
import { Button, Input } from '@nextui-org/react';
import 'react-phone-number-input/style.css';
import PhoneInput, { Country } from 'react-phone-number-input';
import { getCountries, getCountryCallingCode } from 'react-phone-number-input/input';
import en from 'react-phone-number-input/locale/en.json';

interface EnquireModalProps {
    isOpen: boolean;
    onClose: () => void;
    brochureUrl: string;
    source: string;
}

interface FormState {
    firstName: string;
    lastName: string;
    email: string;
    phone: string;
    countryId: Country;
    type: string;
    source: string;
}

interface Errors {
    firstName?: string;
    lastName?: string;
    email?: string;
    phone?: string;
    countryId?: string;
}

function BrochureModal({ isOpen, onClose, brochureUrl, source }: EnquireModalProps) {
    const [formData, setFormData] = useState<FormState>({
        firstName: '',
        lastName: '',
        email: '',
        phone: '',
        countryId: 'GB' as Country,
        source: source,
        type: 'enquiry',
    });
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [submitMessage, setSubmitMessage] = useState('');
    const [isSuccess, setIsSuccess] = useState<boolean | null>(null);
    const [errors, setErrors] = useState<Errors>({});
    const [loading, setLoading] = useState(false);

    useEffect(() => {
        setFormData(prevData => ({ ...prevData, source: source }));
    }, [source]);

    if (!isOpen) return null;

    const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
        const { id, value } = e.target;
        setFormData(prevData => ({ ...prevData, [id]: value }));
        if (errors[id as keyof Errors]) {
            setErrors(prevErrors => ({ ...prevErrors, [id]: '' }));
        }
    };

    const handleCountryChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
        const countryId = e.target.value as Country;
        setFormData(prevData => ({
            ...prevData,
            countryId,
            phone: countryId ? `+${getCountryCallingCode(countryId)}` : ''
        }));
        if (errors.countryId) {
            setErrors(prevErrors => ({ ...prevErrors, countryId: '' }));
        }
    };

    const handlePhoneChange = (value: string | undefined) => {
        setFormData(prevData => ({
            ...prevData,
            phone: value || ''
        }));
        if (errors.phone) {
            setErrors(prevErrors => ({ ...prevErrors, phone: '' }));
        }
    };

    const validateForm = (): Errors => {
        const newErrors: Errors = {};
        if (!formData.firstName.trim()) newErrors.firstName = "First name is required";
        if (!formData.lastName.trim()) newErrors.lastName = "Last name is required";
        if (!formData.email.trim()) newErrors.email = "Email is required";
        if (!formData.phone.trim()) newErrors.phone = "Phone number is required";
        if (!formData.countryId) newErrors.countryId = "Country is required";

        return newErrors;
    };

    const downloadBrochure = async () => {
        setLoading(true);
        try {
            const response = await fetch(brochureUrl);
            const blob = await response.blob();
            const url = window.URL.createObjectURL(blob);
            const link = document.createElement('a');
            link.href = url;
            link.download = 'brochure.pdf';
            document.body.appendChild(link);
            link.click();
            document.body.removeChild(link);
            window.URL.revokeObjectURL(url);
            setLoading(false);
        } catch (error) {
            setLoading(false);
            console.error('Error downloading brochure:', error);
            alert('Failed to download brochure. Please try again.');
        }
    };

    const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        const formErrors = validateForm();
        setErrors(formErrors);
        if (Object.keys(formErrors).length > 0) {
            setSubmitMessage("Please correct the errors in the form.");
            setIsSuccess(false);
            return;
        }
        setIsSubmitting(true);
        setSubmitMessage('');
        setIsSuccess(null);

        try {
            const response = await fetch('/api/send/courseBrochureEnquiry', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify(formData),
            });

            if (response.ok) {
                const data = await response.json();
                setSubmitMessage(data.message || 'Form submitted successfully!');
                setFormData({
                    firstName: '',
                    lastName: '',
                    email: '',
                    phone: '',
                    countryId: 'GB' as Country,
                    source: source,
                    type: 'enquiry'
                });
                setIsSuccess(true);
                setErrors({});

                setTimeout(() => {
                    onClose();
                }, 2000);
            } else {
                setSubmitMessage('Failed to submit form. Please try again.');
                setIsSuccess(false);
            }
        } catch (error) {
            console.error('Error:', error);
            setSubmitMessage('An error occurred. Please try again later.');
            setIsSuccess(false);
        }

        setIsSubmitting(false);
    };

    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black-600 bg-opacity-50">
            <div className="bg-white rounded-lg w-full max-w-lg p-6 relative m-2.5">
                <button
                    onClick={onClose}
                    className="absolute -top-2 -right-2 bg-black-600 h-8 w-8 rounded-full text-gray-500 hover:text-gray-700 focus:outline-none"
                >
                    ✖
                </button>
                <div className="mt-4">
                    <form onSubmit={handleSubmit}>
                        <div className="grid grid-cols-2 gap-4">
                            <div>
                                <Input
                                    id="firstName"
                                    value={formData.firstName}
                                    onChange={handleChange}
                                    isRequired
                                    type="text"
                                    label="First Name"
                                    variant="bordered"
                                    className='mb-2 bg-white text-black-700'
                                />
                                {errors.firstName && <p className="text-left ml-1 text-red-500 text-xs mb-2">{errors.firstName}</p>}
                            </div>
                            <div>
                                <Input
                                    id="lastName"
                                    value={formData.lastName}
                                    onChange={handleChange}
                                    isRequired
                                    type="text"
                                    label="Last Name"
                                    variant="bordered"
                                    className='mb-2 bg-white text-black-700'
                                />
                                {errors.lastName && <p className="text-left ml-1 text-red-500 text-xs mb-2">{errors.lastName}</p>}
                            </div>
                        </div>
                        <div>
                            <Input
                                id="email"
                                value={formData.email}
                                onChange={handleChange}
                                isRequired
                                type="email"
                                label="Email Address"
                                variant="bordered"
                                className='mb-2 bg-white text-black-700'
                            />
                            {errors.email && <p className="text-left ml-1 text-red-500 text-xs mb-2">{errors.email}</p>}
                        </div>
                        <div className="mb-2">
                            <select
                                id="countryId"
                                value={formData.countryId}
                                onChange={handleCountryChange}
                                className="w-full border-2 py-4 px-3 rounded-xl border-[#e4e4e7] text-sm bg-white mb-1 text-black-700"
                            >
                                <option value="GB">United Kingdom</option>
                                {getCountries().map((country) => (
                                    <option key={country} value={country}>
                                        {en[country]}
                                    </option>
                                ))}
                            </select>
                            {errors.countryId && <p className="text-left ml-1 text-red-500 text-xs mt-1">{errors.countryId}</p>}
                        </div>
                        <div>
                            <PhoneInput
                                international
                                countryCallingCodeEditable={false}
                                defaultCountry={formData.countryId}
                                value={formData.phone}
                                onChange={handlePhoneChange}
                                className='border-2 p-3 rounded-xl border-[#e4e4e7] text-sm bg-white mb-2 text-black-700'
                            />
                            {errors.phone && <p className="text-left ml-1 text-red-500 text-xs mb-2">{errors.phone}</p>}
                        </div>
                        <Button
                            type="submit"
                            className={`bg-bermuda-300 w-full my-2 py-7 text-lg font-semibold z-0 ${isSubmitting ? 'cursor-not-allowed opacity-50' : ''}`}
                            isDisabled={isSubmitting}
                        >
                            {isSubmitting ? 'Submitting...' : 'Get Brochure'}
                        </Button>
                        {submitMessage && (
                            <div className={`mt-4 text-center text-sm py-2 rounded-lg flex justify-center ${isSuccess
                                    ? 'text-green-700 bg-green-200 bg-opacity-30'
                                    : 'text-red-500 bg-red-200 bg-opacity-30'
                                }`}>
                                <p>
                                    {submitMessage}
                                </p>
                                {isSuccess && (
                                    <div className='flex ml-2'>
                                        
                                        <a
                                            onClick={downloadBrochure}
                                            className="underline cursor-pointer"
                                        >
                                            Click here to download!
                                        </a>
                                        {loading && <div className="ml-3 mt-2 animate-spin rounded-full h-3 w-3 border-b-2 border-green-700 " />}
                                    </div>
                                )}

                            </div>
                        )}
                    </form>
                </div>
            </div>
        </div>
    );
}

export default BrochureModal;