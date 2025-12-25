
import React, { useState } from 'react';
import { ArrowLeft, CheckCircle, Upload, CreditCard, User, Store, Shield, QrCode, GraduationCap, School, Sparkles, Check, Calendar } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

interface VendorApplicationProps {
  onApply: (data: any) => void;
}

const VendorApplication: React.FC<VendorApplicationProps> = ({ onApply }) => {
  const navigate = useNavigate();
  const [step, setStep] = useState(0); // 0 = Choose Type
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  const [appType, setAppType] = useState<'NORMAL' | 'STUDENT'>('NORMAL');

  const [formData, setFormData] = useState({
    realName: '',
    shopName: '',
    handle: '',
    idCardUrl: '',
    panCardUrl: '',
    bankName: '',
    accountNumber: '',
    qrCodeUrl: '',
    collegeName: '', // For Students
    studentIdExpiry: '', // For Students
  });

  const handleFakeUpload = (field: string) => {
    // Simulate upload with a generic document placeholder
    setFormData(prev => ({ ...prev, [field]: 'https://images.unsplash.com/photo-1618044733300-9472054094ee?auto=format&fit=crop&q=80&w=300' }));
  };

  const handleSubmit = () => {
    setLoading(true);
    setTimeout(() => {
      onApply({
          ...formData,
          type: appType
      });
      setLoading(false);
      setSuccess(true);
    }, 2000);
  };

  if (success) {
    return (
      <div className="min-h-screen bg-[#050505] flex flex-col items-center justify-center p-6 text-center">
        <div className="w-20 h-20 bg-green-500/20 rounded-full flex items-center justify-center mb-6 animate-pulse border border-green-500/50">
          <CheckCircle size={40} className="text-green-500" />
        </div>
        <h1 className="text-3xl font-bold text-white mb-2">Application Submitted</h1>
        <p className="text-gray-400 mb-8 max-w-xs">
          Your request to open <strong>{formData.shopName}</strong> is under review. 
          {appType === 'STUDENT' && <span className="block mt-2 text-neon-pink">Student benefits active until ID expiry ({formData.studentIdExpiry}).</span>}
        </p>
        <button onClick={() => navigate('/profile')} className="w-full max-w-xs py-4 bg-white text-black font-bold rounded-xl">
          Back to Profile
        </button>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#050505] text-white pb-24">
      {/* Header */}
      <div className="p-4 flex items-center gap-3 border-b border-white/5 bg-black/50 backdrop-blur-md sticky top-0 z-40">
        <button onClick={() => navigate(-1)} className="p-2 hover:bg-white/10 rounded-full">
          <ArrowLeft size={20} />
        </button>
        <h1 className="font-bold">Become a Vendor</h1>
      </div>

      <div className="p-4 max-w-lg mx-auto">
        {/* Progress */}
        {step > 0 && (
            <div className="flex gap-2 mb-8">
            {[1, 2, 3].map(i => (
                <div key={i} className={`h-1 flex-1 rounded-full transition-colors ${i <= step ? 'bg-neon-pink' : 'bg-white/10'}`} />
            ))}
            </div>
        )}

        {/* STEP 0: CHOOSE TYPE */}
        {step === 0 && (
            <div className="animate-in slide-in-from-right duration-300">
                <h2 className="text-2xl font-bold mb-2">Select Account Type 🏪</h2>
                <p className="text-gray-400 text-sm mb-8">Are you a professional seller or a student entrepreneur?</p>

                <div className="space-y-4">
                    {/* Normal Vendor Card */}
                    <button 
                        onClick={() => { setAppType('NORMAL'); setStep(1); }}
                        className="w-full text-left p-6 rounded-2xl bg-white/5 border border-white/10 hover:border-white/30 hover:bg-white/10 transition-all group relative overflow-hidden"
                    >
                        <div className="relative z-10">
                            <div className="flex items-center gap-3 mb-2">
                                <div className="p-2 bg-gray-700/50 rounded-lg"><Store size={24} className="text-white"/></div>
                                <h3 className="font-bold text-lg">Standard Vendor</h3>
                            </div>
                            <ul className="text-xs text-gray-400 space-y-1 ml-1">
                                <li className="flex items-center gap-2"><div className="w-1 h-1 bg-gray-500 rounded-full"/> Standard 8% Commission</li>
                                <li className="flex items-center gap-2"><div className="w-1 h-1 bg-gray-500 rounded-full"/> Requires Business PAN/Citizenship</li>
                                <li className="flex items-center gap-2"><div className="w-1 h-1 bg-gray-500 rounded-full"/> Access to Ad Manager</li>
                            </ul>
                        </div>
                    </button>

                    {/* Student Vendor Card */}
                    <button 
                        onClick={() => { setAppType('STUDENT'); setStep(1); }}
                        className="w-full text-left p-6 rounded-2xl bg-gradient-to-br from-indigo-900/40 to-purple-900/40 border border-indigo-500/50 hover:border-indigo-400 transition-all group relative overflow-hidden shadow-lg shadow-indigo-500/10"
                    >
                        {/* Glow effect */}
                        <div className="absolute top-0 right-0 w-32 h-32 bg-indigo-500/20 blur-[40px] rounded-full group-hover:bg-indigo-500/30 transition-colors" />
                        
                        <div className="relative z-10">
                            <div className="flex justify-between items-start mb-2">
                                <div className="flex items-center gap-3">
                                    <div className="p-2 bg-indigo-600 rounded-lg shadow-lg"><GraduationCap size={24} className="text-white"/></div>
                                    <div>
                                        <h3 className="font-bold text-lg text-white">Student Creator</h3>
                                        <span className="text-[9px] font-bold bg-neon-green text-black px-2 py-0.5 rounded-full uppercase tracking-wider">Recommended</span>
                                    </div>
                                </div>
                            </div>
                            
                            <div className="space-y-2 mt-4">
                                <div className="flex items-center gap-2 text-indigo-300 text-xs font-bold">
                                    <Sparkles size={12} className="text-yellow-400" />
                                    <span>Premium Features FREE</span>
                                </div>
                                <div className="flex items-center gap-2 text-indigo-300 text-xs font-bold">
                                    <Sparkles size={12} className="text-yellow-400" />
                                    <span>Only 3% Commission</span>
                                </div>
                                <div className="flex items-center gap-2 text-indigo-300 text-xs font-bold">
                                    <Sparkles size={12} className="text-yellow-400" />
                                    <span>Student ID Required</span>
                                </div>
                            </div>
                        </div>
                    </button>
                </div>
            </div>
        )}

        {/* STEP 1: IDENTITY */}
        {step === 1 && (
          <div className="animate-in slide-in-from-right duration-300">
            <h2 className="text-2xl font-bold mb-2">Basic Info 🆔</h2>
            <p className="text-gray-400 text-sm mb-6">Let's set up your shop profile.</p>

            <div className="space-y-4">
              <div>
                <label className="text-xs font-bold text-gray-500 uppercase">Real Name</label>
                <div className="flex items-center gap-2 bg-black border border-white/20 rounded-lg p-3 mt-1">
                  <User size={16} className="text-gray-500" />
                  <input 
                    value={formData.realName}
                    onChange={(e) => setFormData({...formData, realName: e.target.value})}
                    placeholder={appType === 'STUDENT' ? "Name on Student ID" : "As per Citizenship"}
                    className="bg-transparent w-full outline-none text-white text-sm"
                  />
                </div>
              </div>

              <div>
                <label className="text-xs font-bold text-gray-500 uppercase">Shop Name</label>
                <div className="flex items-center gap-2 bg-black border border-white/20 rounded-lg p-3 mt-1">
                  <Store size={16} className="text-gray-500" />
                  <input 
                    value={formData.shopName}
                    onChange={(e) => setFormData({...formData, shopName: e.target.value})}
                    placeholder="e.g. Kathmandu Kicks"
                    className="bg-transparent w-full outline-none text-white text-sm"
                  />
                </div>
              </div>

              <div>
                <label className="text-xs font-bold text-gray-500 uppercase">Shop Handle</label>
                <div className="flex items-center gap-2 bg-black border border-white/20 rounded-lg p-3 mt-1">
                  <span className="text-gray-500">@</span>
                  <input 
                    value={formData.handle}
                    onChange={(e) => setFormData({...formData, handle: e.target.value})}
                    placeholder="ktm_kicks"
                    className="bg-transparent w-full outline-none text-white text-sm"
                  />
                </div>
              </div>

              {appType === 'STUDENT' && (
                  <>
                    <div>
                        <label className="text-xs font-bold text-neon-pink uppercase">College / School Name</label>
                        <div className="flex items-center gap-2 bg-indigo-900/20 border border-indigo-500/50 rounded-lg p-3 mt-1">
                        <School size={16} className="text-indigo-400" />
                        <input 
                            value={formData.collegeName}
                            onChange={(e) => setFormData({...formData, collegeName: e.target.value})}
                            placeholder="e.g. St. Xavier's College"
                            className="bg-transparent w-full outline-none text-white text-sm"
                        />
                        </div>
                    </div>
                    <div>
                        <label className="text-xs font-bold text-neon-pink uppercase">ID Expiry Date</label>
                        <div className="flex items-center gap-2 bg-indigo-900/20 border border-indigo-500/50 rounded-lg p-3 mt-1">
                        <Calendar size={16} className="text-indigo-400" />
                        <input 
                            type="date"
                            value={formData.studentIdExpiry}
                            onChange={(e) => setFormData({...formData, studentIdExpiry: e.target.value})}
                            className="bg-transparent w-full outline-none text-white text-sm"
                        />
                        </div>
                        <p className="text-[10px] text-gray-500 mt-1">Your shop will be auto-suspended after this date.</p>
                    </div>
                  </>
              )}
            </div>

            <div className="flex gap-4 mt-8">
               <button onClick={() => setStep(0)} className="flex-1 py-4 bg-white/5 text-white font-bold rounded-xl">Back</button>
               <button 
                onClick={() => setStep(2)} 
                disabled={!formData.realName || !formData.shopName || !formData.handle || (appType === 'STUDENT' && (!formData.collegeName || !formData.studentIdExpiry))}
                className="flex-[2] py-4 bg-white text-black font-bold rounded-xl disabled:opacity-50"
               >
                Next Step
               </button>
            </div>
          </div>
        )}

        {/* STEP 2: DOCUMENTS */}
        {step === 2 && (
          <div className="animate-in slide-in-from-right duration-300">
            <h2 className="text-2xl font-bold mb-2">Verification 📄</h2>
            <p className="text-gray-400 text-sm mb-6">Upload clear photos of your official documents.</p>

            <div className="space-y-4">
              {appType === 'STUDENT' ? (
                  <UploadCard 
                    label="Student ID Card (Front)" 
                    value={formData.idCardUrl} 
                    onUpload={() => handleFakeUpload('idCardUrl')} 
                    icon={GraduationCap}
                    highlight
                  />
              ) : (
                  <>
                    <UploadCard 
                        label="Citizenship / ID Card" 
                        value={formData.idCardUrl} 
                        onUpload={() => handleFakeUpload('idCardUrl')} 
                    />
                    <UploadCard 
                        label="PAN Card (Optional)" 
                        value={formData.panCardUrl} 
                        onUpload={() => handleFakeUpload('panCardUrl')} 
                    />
                  </>
              )}
            </div>

            <div className="flex gap-4 mt-8">
              <button onClick={() => setStep(1)} className="flex-1 py-4 bg-white/5 text-white font-bold rounded-xl">Back</button>
              <button 
                onClick={() => setStep(3)} 
                disabled={!formData.idCardUrl}
                className="flex-[2] py-4 bg-white text-black font-bold rounded-xl disabled:opacity-50"
              >
                Next Step
              </button>
            </div>
          </div>
        )}

        {/* STEP 3: PAYMENT INFO */}
        {step === 3 && (
          <div className="animate-in slide-in-from-right duration-300">
            <h2 className="text-2xl font-bold mb-2">Get Paid 💸</h2>
            <p className="text-gray-400 text-sm mb-6">How should we send your payouts?</p>

            <div className="space-y-4">
              <div>
                <label className="text-xs font-bold text-gray-500 uppercase">Bank Name</label>
                <div className="flex items-center gap-2 bg-black border border-white/20 rounded-lg p-3 mt-1">
                  <Shield size={16} className="text-gray-500" />
                  <input 
                    value={formData.bankName}
                    onChange={(e) => setFormData({...formData, bankName: e.target.value})}
                    placeholder="e.g. Nabil Bank"
                    className="bg-transparent w-full outline-none text-white text-sm"
                  />
                </div>
              </div>

              <div>
                <label className="text-xs font-bold text-gray-500 uppercase">Account Number</label>
                <div className="flex items-center gap-2 bg-black border border-white/20 rounded-lg p-3 mt-1">
                  <CreditCard size={16} className="text-gray-500" />
                  <input 
                    value={formData.accountNumber}
                    onChange={(e) => setFormData({...formData, accountNumber: e.target.value})}
                    placeholder="0000 0000 0000 0000"
                    className="bg-transparent w-full outline-none text-white text-sm"
                  />
                </div>
              </div>

              <UploadCard 
                label="Payment QR Code (eSewa/FonePay)" 
                value={formData.qrCodeUrl} 
                onUpload={() => handleFakeUpload('qrCodeUrl')} 
                icon={QrCode}
              />
            </div>

            <div className="flex gap-4 mt-8">
              <button onClick={() => setStep(2)} className="flex-1 py-4 bg-white/5 text-white font-bold rounded-xl">Back</button>
              <button 
                onClick={handleSubmit} 
                disabled={!formData.bankName || !formData.accountNumber}
                className="flex-[2] py-4 bg-gradient-to-r from-neon-pink to-purple-600 text-white font-bold rounded-xl shadow-lg shadow-purple-500/30 flex items-center justify-center gap-2 disabled:opacity-50 hover:scale-[1.02] active:scale-95 transition-all"
              >
                {loading ? <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" /> : 'Submit Application'}
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

const UploadCard = ({ label, value, onUpload, icon: Icon = Upload, highlight }: any) => (
  <div onClick={onUpload} className={`p-4 rounded-xl border border-dashed transition-colors cursor-pointer group ${highlight ? 'border-neon-pink/50 bg-neon-pink/5 hover:bg-neon-pink/10' : 'border-white/20 bg-white/5 hover:bg-white/10 hover:border-neon-pink'}`}>
    <div className="flex items-center justify-between mb-2">
      <span className={`text-xs font-bold uppercase flex items-center gap-2 ${highlight ? 'text-neon-pink' : 'text-gray-400'}`}>
         <Icon size={14} /> {label}
      </span>
      {value && <CheckCircle size={16} className="text-neon-green" />}
    </div>
    {value ? (
      <div className="relative h-20 w-full rounded-lg overflow-hidden">
        <img src={value} className="w-full h-full object-cover opacity-60" />
        <div className="absolute inset-0 flex items-center justify-center">
           <span className="text-xs font-bold text-white bg-black/50 px-2 py-1 rounded">Change</span>
        </div>
      </div>
    ) : (
      <div className="h-20 flex items-center justify-center text-gray-500 group-hover:text-neon-pink transition-colors">
        <span className="text-xs font-bold">Tap to Upload</span>
      </div>
    )}
  </div>
);

export default VendorApplication;
