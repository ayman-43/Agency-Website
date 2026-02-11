import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Calendar, Briefcase, Check, ChevronLeft, ArrowRight, Smartphone, Layout, Brain, PenTool, Loader2, CheckCircle2 } from 'lucide-react';
import { currencies, countryCodes } from '@/constants/common';

// TODO: Replace this with your Google Apps Script Web App URL after deploying
const GOOGLE_SCRIPT_URL = 'https://script.google.com/macros/s/AKfycbwl7vfhE6mZXlyRPfp38GjIQSrYEQ9lMk7ZX52vG-kzYczQHBHys2qzZzsSBWw00C_s/exec';

interface BookingModalProps {
    isOpen: boolean;
    onClose: () => void;
}

const servicesList = [
    { id: 'app', label: 'App Development', icon: Smartphone, color: 'text-blue-400', bg: 'bg-blue-500/20' },
    { id: 'web', label: 'Web Development', icon: Layout, color: 'text-purple-400', bg: 'bg-purple-500/20' },
    { id: 'ai', label: 'AI Model Development', icon: Brain, color: 'text-green-400', bg: 'bg-green-500/20' },
    { id: 'logo', label: 'Logo and Branding', icon: PenTool, color: 'text-pink-400', bg: 'bg-pink-500/20' },
];

export function BookingModal({ isOpen, onClose }: BookingModalProps) {
    const [view, setView] = useState<'menu' | 'form'>('menu');
    const [step, setStep] = useState(0); // 0=Services, 1=Contact, 2=Budget
    const [isCurrencyOpen, setIsCurrencyOpen] = useState(false);
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [isSubmitted, setIsSubmitted] = useState(false);
    const [submitError, setSubmitError] = useState('');

    // Form State
    const [selectedServices, setSelectedServices] = useState<string[]>([]);
    const [formData, setFormData] = useState({
        name: '',
        email: '',
        countryCode: '+1',
        phone: '',
        projectDetails: '',
        currency: 'USD',
        budget: '',
    });

    if (!isOpen) return null;

    const toggleService = (id: string) => {
        setSelectedServices(prev =>
            prev.includes(id) ? prev.filter(s => s !== id) : [...prev, id]
        );
    };

    const handleNext = () => {
        if (step < 2) setStep(step + 1);
    };

    const handleBack = () => {
        if (step > 0) setStep(step - 1);
        else setView('menu');
    };

    const handleSubmit = async () => {
        setIsSubmitting(true);
        setSubmitError('');

        const serviceNames = selectedServices.map(id => servicesList.find(s => s.id === id)?.label).join(', ');
        const selectedCurrency = currencies.find(c => c.code === formData.currency);

        const payload: Record<string, string> = {
            name: formData.name,
            email: formData.email,
            phone: `${formData.countryCode} ${formData.phone}`,
            services: serviceNames || 'None selected',
            budget: formData.budget,
            currency: `${selectedCurrency?.symbol || '$'} (${formData.currency})`,
            projectDetails: formData.projectDetails,
        };

        try {
            // Use hidden form + iframe to bypass CORS (Google Apps Script redirects break fetch)
            await new Promise<void>((resolve, reject) => {
                const iframe = document.createElement('iframe');
                iframe.name = 'form-submit-iframe';
                iframe.style.display = 'none';
                document.body.appendChild(iframe);

                const form = document.createElement('form');
                form.method = 'POST';
                form.action = GOOGLE_SCRIPT_URL;
                form.target = 'form-submit-iframe';
                form.style.display = 'none';

                // Add each field as a hidden input
                Object.entries(payload).forEach(([key, value]) => {
                    const input = document.createElement('input');
                    input.type = 'hidden';
                    input.name = key;
                    input.value = value;
                    form.appendChild(input);
                });

                document.body.appendChild(form);

                // Listen for iframe load (means form was submitted)
                iframe.onload = () => {
                    // Clean up
                    setTimeout(() => {
                        document.body.removeChild(form);
                        document.body.removeChild(iframe);
                    }, 100);
                    resolve();
                };

                iframe.onerror = () => {
                    document.body.removeChild(form);
                    document.body.removeChild(iframe);
                    reject(new Error('Submission failed'));
                };

                // Submit the form
                form.submit();
            });

            setIsSubmitted(true);

            // Auto-close after 3 seconds
            setTimeout(() => {
                onClose();
                setView('menu');
                setStep(0);
                setIsCurrencyOpen(false);
                setIsSubmitted(false);
                setSelectedServices([]);
                setFormData({
                    name: '',
                    email: '',
                    countryCode: '+1',
                    phone: '',
                    projectDetails: '',
                    currency: 'USD',
                    budget: '',
                });
            }, 3000);
        } catch (error) {
            console.error('Submission error:', error);
            setSubmitError('Something went wrong. Please try again.');
        } finally {
            setIsSubmitting(false);
        }
    };

    // Helper for input change
    const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
        const { name, value } = e.target;
        setFormData(prev => ({ ...prev, [name]: value }));
    };

    const selectCurrency = (code: string) => {
        setFormData(prev => ({ ...prev, currency: code }));
        setIsCurrencyOpen(false);
    };

    return (
        <AnimatePresence>
            {isOpen && (
                <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 sm:p-6">
                    {/* Backdrop */}
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        onClick={onClose}
                        className="absolute inset-0 bg-black/80 backdrop-blur-sm"
                    />

                    {/* Modal Content */}
                    <motion.div
                        initial={{ opacity: 0, scale: 0.95, y: 20 }}
                        animate={{ opacity: 1, scale: 1, y: 0 }}
                        exit={{ opacity: 0, scale: 0.95, y: 20 }}
                        className={`relative w-full ${view === 'form' ? 'max-w-2xl' : 'max-w-lg'} bg-[#0a0a0a] border border-white/10 rounded-2xl shadow-2xl overflow-hidden transition-all duration-500`}
                        style={{ maxHeight: '90vh', overflowY: 'auto' }}
                    >
                        {/* Header */}
                        <div className="sticky top-0 z-20 flex items-center justify-between p-6 border-b border-white/5 bg-[#0a0a0a]/95 backdrop-blur-md">
                            <div className="flex items-center gap-3">
                                {view === 'form' && (
                                    <button
                                        onClick={handleBack}
                                        className="p-1 -ml-2 text-white/40 hover:text-white rounded-full hover:bg-white/5 transition-colors"
                                    >
                                        <ChevronLeft className="w-5 h-5" />
                                    </button>
                                )}
                                <h2 className="text-xl font-bold text-white">
                                    {view === 'menu' ? "Let's Build Something Amazing" : "Tell Us About Your Vision"}
                                </h2>
                            </div>
                            <button
                                onClick={onClose}
                                className="p-2 text-white/40 hover:text-white transition-colors rounded-full hover:bg-white/5"
                            >
                                <X className="w-5 h-5" />
                            </button>
                        </div>

                        {/* Content Area */}
                        <div className="p-6">
                            {view === 'menu' ? (
                                /* MENU VIEW */
                                <div className="space-y-4">
                                    <p className="text-white/60 mb-6">
                                        Choose how you'd like to get started with us.
                                    </p>

                                    {/* Option 1: Book a Call */}
                                    <motion.a
                                        href="https://calendly.com/"
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="flex items-center gap-4 p-4 rounded-xl border border-white/10 bg-white/5 hover:bg-white/10 hover:border-purple-500/50 transition-all group cursor-pointer"
                                        whileHover={{ scale: 1.02 }}
                                        whileTap={{ scale: 0.98 }}
                                    >
                                        <div className="flex-shrink-0 w-12 h-12 rounded-lg bg-purple-500/20 flex items-center justify-center text-purple-400 group-hover:bg-purple-500 group-hover:text-white transition-colors">
                                            <Calendar className="w-6 h-6" />
                                        </div>
                                        <div>
                                            <h3 className="text-white font-semibold group-hover:text-purple-400 transition-colors">Book a Strategy Call</h3>
                                            <p className="text-sm text-white/40">Schedule a 1-on-1 discussion directly on our calendar.</p>
                                        </div>
                                    </motion.a>

                                    {/* Option 2: Request Services */}
                                    <motion.div
                                        onClick={() => setView('form')}
                                        className="flex items-center gap-4 p-4 rounded-xl border border-white/10 bg-white/5 hover:bg-white/10 hover:border-blue-500/50 transition-all group cursor-pointer"
                                        whileHover={{ scale: 1.02 }}
                                        whileTap={{ scale: 0.98 }}
                                    >
                                        <div className="flex-shrink-0 w-12 h-12 rounded-lg bg-blue-500/20 flex items-center justify-center text-blue-400 group-hover:bg-blue-500 group-hover:text-white transition-colors">
                                            <Briefcase className="w-6 h-6" />
                                        </div>
                                        <div>
                                            <h3 className="text-white font-semibold group-hover:text-blue-400 transition-colors">Request Services</h3>
                                            <p className="text-sm text-white/40">Fill out a brief form to start your project.</p>
                                        </div>
                                    </motion.div>
                                </div>
                            ) : (
                                /* FORM VIEW */
                                <div className="space-y-6 pb-20 sm:pb-0">
                                    {/* Progress Indicator */}
                                    <div className="flex items-center gap-2 mb-8">
                                        {[0, 1, 2].map((i) => (
                                            <div key={i} className={`h-1 flex-1 rounded-full ${i <= step ? 'bg-white' : 'bg-white/10'}`} />
                                        ))}
                                    </div>

                                    {/* Step 0: Services */}
                                    {step === 0 && (
                                        <motion.div
                                            initial={{ opacity: 0, x: 20 }}
                                            animate={{ opacity: 1, x: 0 }}
                                            className="space-y-4"
                                        >
                                            <h3 className="text-lg font-medium text-white mb-4">Select services you're interested in</h3>
                                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                                                {servicesList.map((service) => {
                                                    const isSelected = selectedServices.includes(service.id);
                                                    const Icon = service.icon;
                                                    return (
                                                        <div
                                                            key={service.id}
                                                            onClick={() => toggleService(service.id)}
                                                            className={`relative p-4 rounded-xl border cursor-pointer transition-all ${isSelected
                                                                ? 'bg-white/10 border-white/40'
                                                                : 'bg-white/5 border-white/5 hover:border-white/20'
                                                                }`}
                                                        >
                                                            <div className="flex items-center gap-3">
                                                                <div className={`w-10 h-10 rounded-lg ${service.bg} flex items-center justify-center ${service.color}`}>
                                                                    <Icon className="w-5 h-5" />
                                                                </div>
                                                                <span className={`font-medium ${isSelected ? 'text-white' : 'text-white/60'}`}>
                                                                    {service.label}
                                                                </span>
                                                            </div>
                                                            {isSelected && (
                                                                <div className="absolute top-4 right-4 text-white">
                                                                    <Check className="w-5 h-5" />
                                                                </div>
                                                            )}
                                                        </div>
                                                    );
                                                })}
                                            </div>
                                        </motion.div>
                                    )}

                                    {/* Step 1: Contact Info */}
                                    {step === 1 && (
                                        <motion.div
                                            initial={{ opacity: 0, x: 20 }}
                                            animate={{ opacity: 1, x: 0 }}
                                            className="space-y-4"
                                        >
                                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                                                <div className="space-y-2">
                                                    <label className="text-xs font-medium text-white/40 uppercase tracking-wider">Name *</label>
                                                    <input
                                                        type="text"
                                                        name="name"
                                                        required
                                                        value={formData.name}
                                                        onChange={handleChange}
                                                        className="w-full bg-white/5 border border-white/10 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-white/40 focus:bg-white/10 transition-colors"
                                                        placeholder="John Doe"
                                                    />
                                                </div>
                                                <div className="space-y-2">
                                                    <label className="text-xs font-medium text-white/40 uppercase tracking-wider">Email *</label>
                                                    <input
                                                        type="email"
                                                        name="email"
                                                        required
                                                        value={formData.email}
                                                        onChange={handleChange}
                                                        className="w-full bg-white/5 border border-white/10 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-white/40 focus:bg-white/10 transition-colors"
                                                        placeholder="john@example.com"
                                                    />
                                                </div>
                                            </div>

                                            <div className="grid grid-cols-3 gap-4">
                                                <div className="col-span-1 space-y-2">
                                                    <label className="text-xs font-medium text-white/40 uppercase tracking-wider">Code</label>
                                                    <select
                                                        name="countryCode"
                                                        value={formData.countryCode}
                                                        onChange={handleChange}
                                                        className="w-full bg-[#0a0a0a] border border-white/10 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-white/40 focus:bg-white/10 transition-colors"
                                                        style={{ colorScheme: 'dark' }}
                                                    >
                                                        {countryCodes.map(code => (
                                                            <option key={code.code} value={code.code} className="bg-[#0a0a0a] text-white">{code.flag} {code.code}</option>
                                                        ))}
                                                    </select>
                                                </div>
                                                <div className="col-span-2 space-y-2">
                                                    <label className="text-xs font-medium text-white/40 uppercase tracking-wider">Phone Number *</label>
                                                    <input
                                                        type="tel"
                                                        name="phone"
                                                        required
                                                        value={formData.phone}
                                                        onChange={handleChange}
                                                        className="w-full bg-white/5 border border-white/10 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-white/40 focus:bg-white/10 transition-colors"
                                                        placeholder="(555) 123-4567"
                                                    />
                                                </div>
                                            </div>

                                            <div className="space-y-2">
                                                <label className="text-xs font-medium text-white/40 uppercase tracking-wider">Project Details *</label>
                                                <textarea
                                                    name="projectDetails"
                                                    required
                                                    value={formData.projectDetails}
                                                    onChange={handleChange}
                                                    rows={3}
                                                    className="w-full bg-white/5 border border-white/10 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-white/40 focus:bg-white/10 transition-colors resize-none"
                                                    placeholder="Tell us about your idea, goals, and timeline..."
                                                />
                                            </div>
                                        </motion.div>
                                    )}

                                    {/* Step 2: Budget */}
                                    {step === 2 && (
                                        <motion.div
                                            initial={{ opacity: 0, x: 20 }}
                                            animate={{ opacity: 1, x: 0 }}
                                            className="space-y-6"
                                        >
                                            <h3 className="text-lg font-medium text-white mb-4">Ballpark Budget</h3>

                                            <div className="flex gap-4">
                                                <div className="w-1/2 space-y-2 relative">
                                                    <label className="text-xs font-medium text-white/40 uppercase tracking-wider">Currency</label>

                                                    {/* Custom Currency Selector */}
                                                    <div className="relative">
                                                        <button
                                                            type="button"
                                                            onClick={() => setIsCurrencyOpen(!isCurrencyOpen)}
                                                            className="w-full bg-white/5 border border-white/10 rounded-lg px-4 py-3 text-white text-left flex items-center justify-between hover:bg-white/10 transition-colors"
                                                        >
                                                            <div className="flex items-center gap-2">
                                                                <span className="font-semibold text-white/80">{currencies.find(c => c.code === formData.currency)?.symbol}</span>
                                                                <span>{formData.currency}</span>
                                                            </div>
                                                            <ChevronLeft className={`w-4 h-4 transition-transform ${isCurrencyOpen ? 'rotate-90' : '-rotate-90'}`} />
                                                        </button>

                                                        {/* Dropdown Menu */}
                                                        <AnimatePresence>
                                                            {isCurrencyOpen && (
                                                                <motion.div
                                                                    initial={{ opacity: 0, y: 10 }}
                                                                    animate={{ opacity: 1, y: 0 }}
                                                                    exit={{ opacity: 0, y: 10 }}
                                                                    className="absolute top-full left-0 right-0 mt-2 bg-[#1a1a1a] border border-white/10 rounded-xl shadow-2xl z-50 max-h-60 overflow-y-auto"
                                                                >
                                                                    {currencies.map((c) => (
                                                                        <button
                                                                            key={c.code}
                                                                            type="button"
                                                                            onClick={() => selectCurrency(c.code)}
                                                                            className="w-full px-4 py-3 flex items-center gap-3 hover:bg-white/10 transition-colors text-left"
                                                                        >
                                                                            <span className="text-lg font-bold w-6 text-center">{c.symbol}</span>
                                                                            <div className="flex flex-col">
                                                                                <span className="text-sm font-medium text-white">{c.name}</span>
                                                                                <span className="text-xs text-white/40">{c.code}</span>
                                                                            </div>
                                                                        </button>
                                                                    ))}
                                                                </motion.div>
                                                            )}
                                                        </AnimatePresence>
                                                    </div>
                                                </div>

                                                <div className="w-1/2 space-y-2">
                                                    <label className="text-xs font-medium text-white/40 uppercase tracking-wider">Amount *</label>
                                                    <div className="relative">
                                                        <div className="absolute inset-y-0 left-4 flex items-center pointer-events-none text-white/40">
                                                            {currencies.find(c => c.code === formData.currency)?.symbol}
                                                        </div>
                                                        <input
                                                            type="number"
                                                            name="budget"
                                                            required
                                                            value={formData.budget}
                                                            onChange={handleChange}
                                                            className="w-full bg-white/5 border border-white/10 rounded-lg pl-10 pr-4 py-3 text-white focus:outline-none focus:border-white/40 focus:bg-white/10 transition-colors"
                                                            placeholder="2,000"
                                                        />
                                                    </div>
                                                </div>
                                            </div>

                                            <div className="p-4 rounded-xl bg-purple-500/10 border border-purple-500/20 text-sm text-purple-200">
                                                <p>Your details will be sent to us securely. We'll get back to you within 24 hours!</p>
                                            </div>
                                        </motion.div>
                                    )}

                                    {/* Success View */}
                                    {isSubmitted ? (
                                        <motion.div
                                            initial={{ opacity: 0, scale: 0.9 }}
                                            animate={{ opacity: 1, scale: 1 }}
                                            className="flex flex-col items-center justify-center py-12 text-center"
                                        >
                                            <div className="w-16 h-16 rounded-full bg-green-500/20 flex items-center justify-center mb-4">
                                                <CheckCircle2 className="w-8 h-8 text-green-400" />
                                            </div>
                                            <h3 className="text-xl font-bold text-white mb-2">Request Sent!</h3>
                                            <p className="text-white/60 text-sm">We'll get back to you within 24 hours.</p>
                                        </motion.div>
                                    ) : (
                                        <>
                                            {/* Error Message */}
                                            {submitError && (
                                                <div className="p-3 rounded-lg bg-red-500/10 border border-red-500/20 text-sm text-red-300">
                                                    {submitError}
                                                </div>
                                            )}

                                            {/* Navigation Buttons */}
                                            <div className="flex justify-end pt-4 border-t border-white/5">
                                                {step < 2 ? (
                                                    <button
                                                        onClick={handleNext}
                                                        className="flex items-center gap-2 px-6 py-2.5 bg-white text-black font-medium rounded-full hover:bg-white/90 transition-colors"
                                                    >
                                                        Next <ArrowRight className="w-4 h-4" />
                                                    </button>
                                                ) : (
                                                    <button
                                                        onClick={handleSubmit}
                                                        disabled={isSubmitting}
                                                        className="flex items-center gap-2 px-6 py-2.5 bg-gradient-to-r from-purple-500 to-blue-500 text-white font-medium rounded-full hover:shadow-lg hover:shadow-purple-500/25 transition-all disabled:opacity-50 disabled:cursor-not-allowed"
                                                    >
                                                        {isSubmitting ? (
                                                            <><Loader2 className="w-4 h-4 animate-spin" /> Sending...</>
                                                        ) : (
                                                            <>Submit Request <Check className="w-4 h-4" /></>
                                                        )}
                                                    </button>
                                                )}
                                            </div>
                                        </>
                                    )}
                                </div>
                            )}
                        </div>
                    </motion.div>
                </div>
            )}
        </AnimatePresence>
    );
}
