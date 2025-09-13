"use client";
import React, { useState, FormEvent } from 'react';
import { Button, Input, Textarea } from '@nextui-org/react';
import PhoneInput, { Country } from 'react-phone-number-input';
import { getCountries, getCountryCallingCode } from 'react-phone-number-input/input';
import en from 'react-phone-number-input/locale/en.json';
import SuccessModal from '@/components/common/SuccessModal';
import 'react-phone-number-input/style.css';

interface FormData {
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
    [key: string]: string;
}

interface EnquireFormProps {
    courseTitle: string;
}

export const EnquireForm: React.FC<EnquireFormProps> = ({ courseTitle }) => {
    const [formData, setFormData] = useState<FormData>({
        firstName: '',
        lastName: '',
        email: '',
        phone: '',
        message: '',
        countryId: 'GB' as Country,
        type: 'enquiry',
        courseTitle: courseTitle,
    });
    const [isSubmitting, setIsSubmitting] = useState<boolean>(false);
    const [submitMessage, setSubmitMessage] = useState<string>('');
    const [isSuccess, setIsSuccess] = useState<boolean | null>(null);
    const [errors, setErrors] = useState<Errors>({});
    const [isModalOpen, setIsModalOpen] = useState(false); // Modal state

    const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
        const { id, value } = e.target;
        setFormData(prevData => ({ ...prevData, [id]: value }));
        if (errors[id]) {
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

    if (errors.countryId) {
        setErrors(prevErrors => ({ ...prevErrors, countryId: '' }));
    }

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
            const response = await fetch('/api/send/courseEnquiry', {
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
                    courseTitle: courseTitle,
                    countryId: 'GB' as Country,
                    type: 'enquiry'
                });
                setIsSuccess(true);
                setErrors({});
                setIsModalOpen(true); // Open the modal on success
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
        <div className="form-wrapper">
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
                        defaultCountry="GB"
                        value={formData.phone}
                        onChange={handlePhoneChange}
                        country={formData.countryId}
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
                        label="Message"
                        className='mb-2 bg-white'
                    />
                    {errors.message && <p className="text-left ml-1 text-red-500 text-xs mb-2">{errors.message}</p>}
                </div>
                <Button
                    type="submit"
                    className='bg-bermuda-300 w-full my-2 py-7 text-lg font-semibold z-0'
                    disabled={isSubmitting}
                >
                    {isSubmitting ? 'Submitting...' : 'Enquire Now'}
                </Button>                
            </form>
            <SuccessModal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} />
        </div>
    );
};