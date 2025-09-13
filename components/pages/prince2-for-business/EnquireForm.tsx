"use client";
import React, { useState, FormEvent } from 'react';
import { Button, Input, Textarea, Select, SelectItem } from '@nextui-org/react';
import PhoneInput, { Country, getCountryCallingCode, getCountries } from 'react-phone-number-input';
import en from 'react-phone-number-input/locale/en.json';
import SuccessModal from '@/components/common/SuccessModal';
import 'react-phone-number-input/style.css';

interface FormData {
    firstName: string;
    lastName: string;
    email: string;
    phone: string;
    countryId: Country;
    type: string;
    companyName: string;
    companySize: string | undefined;
    numberOfPeopleToTrain: string | undefined;
    jobTitle: string;
    jobLevel: string | undefined;
    trainingNeeds: string;
}

interface Errors {
    [key: string]: string;
}

export const EnquireForm: React.FC = () => {
    const [formData, setFormData] = useState<FormData>({
        firstName: '',
        lastName: '',
        email: '',
        phone: '',
        countryId: 'GB' as Country,
        type: 'enquiry',
        companyName: '',
        companySize: undefined,
        numberOfPeopleToTrain: undefined,
        jobTitle: '',
        jobLevel: undefined,
        trainingNeeds: '',
    });
    const [isSubmitting, setIsSubmitting] = useState<boolean>(false);
    const [submitMessage, setSubmitMessage] = useState<string>('');
    const [isSuccess, setIsSuccess] = useState<boolean | null>(null);
    const [errors, setErrors] = useState<Errors>({});
    const [isModalOpen, setIsModalOpen] = useState(false);

    const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
        const { id, value } = e.target;
        setFormData(prevData => ({ ...prevData, [id]: value }));
        setErrors(prevErrors => ({ ...prevErrors, [id]: '' }));
    };

    const handleSelectChange = (value: string | undefined, id: keyof FormData) => {
        setFormData(prevData => ({ ...prevData, [id]: value }));
        setErrors(prevErrors => ({ ...prevErrors, [id]: '' }));
    };
    

    const handleCountryChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
        const countryId = e.target.value as Country;
        setFormData(prevData => ({
            ...prevData,
            countryId,
            phone: countryId ? `+${getCountryCallingCode(countryId)}` : ''
        }));
        setErrors(prevErrors => ({ ...prevErrors, countryId: '' }));
    };

    const handlePhoneChange = (value: string | undefined) => {
        setFormData(prevData => ({
            ...prevData,
            phone: value || ''
        }));
        setErrors(prevErrors => ({ ...prevErrors, phone: '' }));
    };

    const validateForm = (): Errors => {
        const newErrors: Errors = {};
        if (!formData.firstName.trim()) newErrors.firstName = "First name is required";
        if (!formData.lastName.trim()) newErrors.lastName = "Last name is required";
        if (!formData.email.trim()) newErrors.email = "Email is required";
        if (!formData.phone.trim()) newErrors.phone = "Phone number is required";
        if (!formData.countryId) newErrors.countryId = "Country is required";
        if (!formData.companyName.trim()) newErrors.companyName = "Company name is required";
        if (!formData.companySize) newErrors.companySize = "Company size is required";
        if (!formData.numberOfPeopleToTrain) newErrors.numberOfPeopleToTrain = "Number of people to train is required";
        if (!formData.jobTitle.trim()) newErrors.jobTitle = "Job title is required";
        if (!formData.jobLevel) newErrors.jobLevel = "Job level is required";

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
            const response = await fetch('/api/send/skillUpTeam', {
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
                    type: 'enquiry',
                    companyName: '',
                    companySize: undefined,  // Reset select fields to undefined
                    numberOfPeopleToTrain: undefined,  // Reset select fields to undefined
                    jobTitle: '',
                    jobLevel: undefined,  // Reset select fields to undefined
                    trainingNeeds: '',
                });
                setIsSuccess(true);
                setErrors({});
                setIsModalOpen(true);
            }
             else {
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
    

    const customSelectStyles = {
        trigger: "bg-white mb-2 border-2 border-[#e4e4e7] data-[hover=true]:bg-white data-[hover=true]:border-[#e4e4e7]",
        value: "text-black",
        popover: "bg-white",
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
                        label="Work Email"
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
                    <Input
                        id="companyName"
                        value={formData.companyName}
                        onChange={handleChange}
                        isRequired
                        type="text"
                        label="Company Name"
                        variant="bordered"
                        className='mb-2 mt-10 bg-white'
                    />
                    {errors.companyName && <p className="text-left ml-1 text-red-500 text-xs mb-2">{errors.companyName}</p>}
                </div>
                <div className="grid grid-cols-2 gap-4">
                    <div>
                    <Select
                        id="companySize"
                        value={formData.companySize}
                        onChange={(e) => handleSelectChange(e.target.value, 'companySize')}
                        label="Company Size"
                        classNames={customSelectStyles}
                    >
                        <SelectItem key="contractor" value="contractor">I'm a contractor / freelancer</SelectItem>
                        <SelectItem key="1–199" value="1–199">1–199</SelectItem>
                        <SelectItem key="200–999" value="200–999">200–999</SelectItem>
                        <SelectItem key="1,000–5,000" value="1,000–5,000">1,000–5,000</SelectItem>
                        <SelectItem key="5,001+" value="5,001+">5,001+</SelectItem>
                    </Select>
                        {errors.companySize && <p className="text-left ml-1 text-red-500 text-xs mb-2">{errors.companySize}</p>}
                    </div>
                    <div>
                        <Select
                            id="numberOfPeopleToTrain"
                            value={formData.numberOfPeopleToTrain}
                            onChange={(e) => handleSelectChange(e.target.value, 'numberOfPeopleToTrain')}
                            label="Number of people to train"
                            classNames={customSelectStyles}
                        >
                            <SelectItem key="1-10" value="1-10">1-10</SelectItem>
                            <SelectItem key="11-50" value="11-50">11-50</SelectItem>
                            <SelectItem key="51-200" value="51-200">51 - 200</SelectItem>
                            <SelectItem key="201-2,000" value="201 - 2,000+">201 - 2,000+</SelectItem>
                            <SelectItem key="Justmyself" value="Just myself">Just myself</SelectItem>
                        </Select>
                        {errors.numberOfPeopleToTrain && <p className="text-left ml-1 text-red-500 text-xs mb-2">{errors.numberOfPeopleToTrain}</p>}
                    </div>
                </div>
                <div className="grid grid-cols-2 gap-4">
                    <div>
                        <Input
                            id="jobTitle"
                            value={formData.jobTitle}
                            onChange={handleChange}
                            isRequired
                            type="text"
                            label="Job Title"
                            variant="bordered"
                            className='mb-2 bg-white'
                        />
                        {errors.jobTitle && <p className="text-left ml-1 text-red-500 text-xs mb-2">{errors.jobTitle}</p>}
                    </div>
                    <div>
                        <Select
                            id="jobLevel"
                            value={formData.jobLevel}
                            onChange={(e) => handleSelectChange(e.target.value, 'jobLevel')}
                            label="Job Level"
                            classNames={customSelectStyles}
                        >
                            <SelectItem key="C-Level" value="C-Level">C-Level</SelectItem>
                            <SelectItem key="VP" value="VP">VP</SelectItem>
                            <SelectItem key="Director/Sr" value="Director/Sr">Director / Sr</SelectItem>
                            <SelectItem key="Manager" value="Manager">Manager</SelectItem>
                            <SelectItem key="IndividualContributor" value="IndividualContributor">Individual Contributor</SelectItem>
                        </Select>
                        {errors.jobLevel && <p className="text-left ml-1 text-red-500 text-xs mb-2">{errors.jobLevel}</p>}
                    </div>
                </div>
                <div>
                    <Textarea
                        id="trainingNeeds"
                        value={formData.trainingNeeds}
                        onChange={handleChange}
                        label="What are your organization's training needs? (Optional)"
                        variant="bordered"
                        className='mb-2 bg-white'
                    />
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