"use client";
import React, { useState, useEffect } from 'react';
import { FaFacebook, FaTwitter, FaLinkedin, FaWhatsapp, FaCopy } from 'react-icons/fa';
import { Facebook } from '@/components/common/Icons';

interface ShareModalProps {
    isOpen: boolean;
    onClose: () => void;
    slug: string;
}

const ShareModal: React.FC<ShareModalProps> = ({ isOpen, onClose, slug }) => {
    const [url, setUrl] = useState('');
    const [copySuccess, setCopySuccess] = useState('');

    useEffect(() => {
        // Generate the URL using the slug
        setUrl(`https://www.prince2.org/courses/${slug}`);
    }, [slug]);

    const handleCopy = () => {
        navigator.clipboard.writeText(url);
        setCopySuccess('Copied!');
        setTimeout(() => setCopySuccess(''), 2000);
    };

    const shareOnFacebook = () => {
        window.open(`https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(url)}`, '_blank');
    };

    const shareOnInstagram = () => {
        window.open(`https://www.instagram.com/?url=${encodeURIComponent(url)}`, '_blank');
    };

    const shareOnTwitter = () => {
        window.open(`https://twitter.com/intent/tweet?url=${encodeURIComponent(url)}`, '_blank');
    };

    const shareOnLinkedIn = () => {
        window.open(`https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(url)}`, '_blank');
    };

    const shareOnWhatsApp = () => {
        window.open(`https://wa.me/?text=${encodeURIComponent(url)}`, '_blank');
    };

    if (!isOpen) return null;

    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black-600 bg-opacity-50">
            <div className="bg-white rounded-lg w-full max-w-lg p-6 relative m-2.5">
                <button
                    onClick={onClose}
                    className="absolute -top-2 -right-2 bg-black-600 h-8 w-8 rounded-full text-gray-500 hover:text-gray-700 focus:outline-none"
                >
                    ✖
                </button>
                <div className="">
                    <h2 className="text-lg font-semibold">Share this course</h2>
                    {/* URL Copy Section */}
                    <div className="mt-4">
                        <div className="flex items-center mt-2">
                            <input
                                id="share-url"
                                type="text"
                                value={url}
                                readOnly
                                className="w-full px-3 py-2 border border-gray-300 rounded-l-md focus:outline-none mt-1"
                            />
                            <button
                                onClick={handleCopy}
                                className="bg-black-600 border border-black-600 text-white px-4 py-3 rounded-r-md"
                            >
                                <FaCopy />
                            </button>
                        </div>
                        <div>
                            {copySuccess && <span className="text-green-700 text-sm mt-5">{copySuccess}</span>}
                        </div>
                    </div>

                    <label htmlFor="share-url" className="block text-gray-700 mt-5">
                        Share with
                    </label>

                    <div className="flex space-x-4 my-4 justify-around">
                        <a href="#" onClick={(e) => { e.preventDefault(); shareOnFacebook(); }} className="bg-white text-gray-900 border-ash-100 border rounded-full p-3 hover:bg-purple-500 transition-colors">
                            <Facebook />
                        </a>
                        <a href="#" onClick={(e) => { e.preventDefault(); shareOnInstagram(); }} className="bg-white text-gray-900 border-ash-100 border rounded-full p-3 hover:bg-purple-500 transition-colors">
                            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" xlinkHref="http://www.w3.org/1999/xlink">
                                <rect width="24" height="24" fill="url(#pattern0_1426_2608)" />
                                <defs>
                                    <pattern id="pattern0_1426_2608" patternContentUnits="objectBoundingBox" width="1" height="1">
                                        <use xlinkHref="#image0_1426_2608" transform="scale(0.0104167)" />
                                    </pattern>
                                    <image id="image0_1426_2608" width="96" height="96" xlinkHref="data:image/png;base64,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" />
                                </defs>
                            </svg>
                        </a>
                        <a href="#" onClick={(e) => { e.preventDefault(); shareOnTwitter(); }} className="bg-white text-gray-900 border-ash-100 border rounded-full p-3 hover:bg-purple-500 transition-colors">
                            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" xlinkHref="http://www.w3.org/1999/xlink">
                                <rect width="24" height="24" fill="url(#pattern0_1426_2611)" />
                                <defs>
                                    <pattern id="pattern0_1426_2611" patternContentUnits="objectBoundingBox" width="1" height="1">
                                        <use xlinkHref="#image0_1426_2611" transform="scale(0.0104167)" />
                                    </pattern>
                                    <image id="image0_1426_2611" width="96" height="96" xlinkHref="data:image/png;base64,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" />
                                </defs>
                            </svg>
                        </a>
                        <a href="#" onClick={(e) => { e.preventDefault(); shareOnLinkedIn(); }} className="bg-white text-gray-900 border-ash-100 border rounded-full p-3 hover:bg-purple-500 transition-colors">
                            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" xlinkHref="http://www.w3.org/1999/xlink">
                                <rect width="24" height="24" fill="url(#pattern0_1426_2614)" />
                                <defs>
                                    <pattern id="pattern0_1426_2614" patternContentUnits="objectBoundingBox" width="1" height="1">
                                        <use xlinkHref="#image0_1426_2614" transform="scale(0.0104167)" />
                                    </pattern>
                                    <image id="image0_1426_2614" width="96" height="96" xlinkHref="data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAGAAAABgCAYAAADimHc4AAAACXBIWXMAAAsTAAALEwEAmpwYAAADtUlEQVR4nO2dy29NQRzHP/TFgoSVKCUeSdOwRiyIhb2VjT9AWmysJNpaIUIsxMLWc2Nja1utWlCJxE4sPEJaEikVqh2ZmBsk5vTMdR5zzvl+kl9yF/feufP9njO/mXvmAUIIIYQQIh0DwAgwDrwB5gFT8/jh6jru6m41KJxNwG1gMQJBTMmx6LToK0r8vcD7CCpuIosPwIG8xd8PfIugsibSsNrsy7PZmYmgkibymAY25mHAnQgqZyoSN7IWfyAh4X4BhoGtQAf1pwPY4ur8xaPJAtCfZaEjCeLvornsBuY82pzOsqBxTyH2Kmg6ox5tHmRZyGtPIbbZaTrbPdq8yrIQ3wi3M8tCKkqnRxurWWb4sr0oSJ92C+gBjgOTwGcX9vUxoJv6YGI0oBd4mvDZKfeeOmBiM6BnCfFb8aQmd4KJzYATAaPGIaqPic2ARwEGPKT6mNgMmA0wwL636lTagE9UHxObAZMBBkxQfUxsBhwPMGCQ6mNi7IZOpRD/sbqh+Tnc6/r5SeKvpx6Y2O6AFt2unz/hEvOsez1YkwFY9AY0BSMDykUGlIwMKBkZUDIyoGSiMyDtKDjv71kBHAKuuX9o7ay1r26O00fgJXAfuAAc/I9n3DKAvw1YBhwF3gYaaGd/nGxjjCID+G3ASuBeG3fPn/HMTTeRAYQJtzwD8VsxHbD4QncAv0QYykj8VtgcsVoGEPRwx2QcV2UApcZ3YLOaIEo14awMoFQDnssASjXADtzWqRdEkGh28chd4BJwCrgCjP2HCYdlAKnFugys8gi2yy20DjXgnAwglVDnU3Qbd7oV7yEG3JIBLCnSWzcjI49Vn7b50kiYZJEukp4jgQa8kAEsKZL96zktOwINeCcDWFKkkJ1L1gYakDSH1feZzAgtILSHkdX3bCA9PW3sAxH6OxtnwJqAOnUV8DsbZ0BXQJ3sswMZUJCRPmSADKhXExSK7gAZkA7dAagXZNQEKQf40DgAJeFUV4R6QW2iJIySsFESVhL2oSSMknCqK0JJuE2UhFESNkrCOT7xqTi5J2Hfxq1N2Kw7io1bfVsX213Em862IrYunvAUos274UwRm3ePJsxAtlu4N5U9CdvXDxd1gMOcM2hbQzbz7nB1HU0QP/MDHHCzg0MHWE2N6+RAn1s7W3blTOQxHThDLwh7RJOOsaKcY6xa6CA3/in+TBEHubWw52TddMnGNDwW3LFVuTU7SfS704LG3GCtCYd5zru6jrm6Z97bEUIIIYQQQgghhBDUnp+yhDy3Wf8MVwAAAABJRU5ErkJggg==" />
                                </defs>
                            </svg>
                        </a>
                        <a href="#" onClick={(e) => { e.preventDefault(); shareOnWhatsApp(); }} className="bg-white text-gray-900 border-ash-100 border rounded-full p-3 hover:bg-purple-500 hover:text-white transition-colors">
                            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                                <path d="M12.001 2.25586C6.69116 2.25751 2.25496 6.69943 2.25499 12.0048C2.255 13.9176 2.82427 15.807 3.88679 17.4043L2.25195 21.7539L7.72638 20.7639C9.06367 21.4175 10.5321 21.745 12.001 21.7459C17.3153 21.7496 21.7556 17.3136 21.7556 12.0048C21.7556 6.70221 17.3137 2.25272 12.001 2.25586Z" stroke="black" stroke-width="1.71" stroke-linecap="round" stroke-linejoin="round" />
                                <path d="M12.5376 16.2982C13.8565 17.1449 15.2316 16.5282 16.1892 15.814C16.8507 15.3206 16.8287 14.3691 16.2637 13.7677L15.1497 12.5817C14.7271 13.0043 13.9036 13.2134 13.3314 13.0393C12.1016 12.665 11.5854 12.0241 11.1671 11.3725C10.6867 10.6241 11.2292 9.50638 11.6518 9.08381L10.4101 7.95018C9.88659 7.47229 9.09145 7.39164 8.63469 7.93369C7.73096 9.00612 7.16892 10.6343 7.83454 11.671C9.02945 13.5321 10.6764 15.1035 12.5376 16.2982Z" stroke="black" stroke-width="1.71" stroke-linecap="round" stroke-linejoin="round" />
                            </svg>
                        </a>
                    </div>

                </div>
            </div>
        </div>
    );
};

export default ShareModal;
