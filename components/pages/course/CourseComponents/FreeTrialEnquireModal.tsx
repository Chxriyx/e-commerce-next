'use client'
import React, { useState, FormEvent } from 'react';
import { Button, Input, Textarea } from '@nextui-org/react';
import 'react-phone-number-input/style.css';
import PhoneInput, { Country } from 'react-phone-number-input';
import { getCountries, getCountryCallingCode } from 'react-phone-number-input/input';
import en from 'react-phone-number-input/locale/en.json';

interface QuoteModalProps {
    isOpen: boolean;
    onClose: () => void;
    course: {
        title: string;
    };
}

interface FormState {
    firstName: string;
    lastName: string;
    email: string;
    phone: string;
    message: string;
    countryId: Country;
    type: string;
    courseTitle: string;
}

interface Errors {
    firstName?: string;
    lastName?: string;
    email?: string;
    phone?: string;
    countryId?: string;
    message?: string;
}

function FreeTrialEnquireModal({ isOpen, onClose, course }: QuoteModalProps) {
    const [formData, setFormData] = useState<FormState>({
        firstName: '',
        lastName: '',
        email: '',
        phone: '',
        message: '',
        countryId: 'GB' as Country,
        type: 'enquiry',
        courseTitle: course.title,
    });
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [submitMessage, setSubmitMessage] = useState('');
    const [isSuccess, setIsSuccess] = useState<boolean | null>(null);
    const [errors, setErrors] = useState<Errors>({});
    const [isModalOpen, setIsModalOpen] = useState(false); // Modal state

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
        if (!formData.message.trim()) newErrors.message = "Message is required";

        return newErrors;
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
            const response = await fetch('/api/send/FreeTrialEnquiry', {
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
                    message: '',
                    courseTitle: course.title,
                    countryId: 'GB' as Country,
                    type: 'enquiry'
                });
                setIsSuccess(true);
                setErrors({});
                setIsModalOpen(true); // Open the modal on success

                // Close the modal after 2 seconds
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
                                    className='mb-2 bg-white'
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
                                    className='mb-2 bg-white'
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
                                className='mb-2 bg-white'
                            />
                            {errors.email && <p className="text-left ml-1 text-red-500 text-xs mb-2">{errors.email}</p>}
                        </div>
                        <div className="mb-2">
                            <select
                                id="countryId"
                                value={formData.countryId}
                                onChange={handleCountryChange}
                                className="w-full border-2 py-4 px-3 rounded-xl border-[#e4e4e7] text-sm bg-white mb-1"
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
                                className='border-2 p-3 rounded-xl border-[#e4e4e7] text-sm bg-white mb-2'
                            />
                            {errors.phone && <p className="text-left ml-1 text-red-500 text-xs mb-2">{errors.phone}</p>}
                        </div>
                        <div>
                            <Textarea
                                id="message"
                                value={formData.message}
                                onChange={handleChange}
                                variant='bordered'
                                label="Your message"
                                isRequired
                                className='mb-2 bg-white'
                            />
                            {errors.message && <p className="text-left ml-1 text-red-500 text-xs mb-2">{errors.message}</p>}
                        </div>
                        <Button
                            type="submit"
                            className={`bg-bermuda-300 w-full my-2 py-7 text-lg font-semibold z-0 ${isSubmitting ? 'cursor-not-allowed opacity-50' : ''}`}
                            isDisabled={isSubmitting}
                        >
                            {isSubmitting ? 'Submitting...' : 'Request Free Trial'}
                        </Button>
                        {submitMessage && (
                            <p
                                className={`mt-4 text-center text-sm py-2 rounded-lg ${isSuccess
                                        ? 'text-green-700 bg-green-200 bg-opacity-30'
                                        : 'text-red-500 bg-red-200 bg-opacity-30'
                                    }`}
                            >
                                {submitMessage}
                            </p>
                        )}

                    </form>
                </div>
            </div>
        </div>
    );
}

export default FreeTrialEnquireModal;
