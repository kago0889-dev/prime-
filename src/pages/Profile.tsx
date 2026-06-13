import { useState } from 'react';
import { motion } from 'framer-motion';
import {
  User,
  Mail,
  Phone,
  Shield,
  Key,
  Copy,
  CheckCircle,
  Camera,
  Save,
} from 'lucide-react';
import useStore from '../store/useStore';
import { formatDate } from '../utils/helpers';

export default function Profile() {
  const { currentUser, updateProfile } = useStore();
  const [name, setName] = useState(currentUser?.name || '');
  const [phone, setPhone] = useState(currentUser?.phone || '');
  const [isEditing, setIsEditing] = useState(false);
  const [success, setSuccess] = useState('');
  const [copied, setCopied] = useState(false);

  const handleSave = () => {
    updateProfile({ name, phone });
    setIsEditing(false);
    setSuccess('Profile updated successfully!');
    setTimeout(() => setSuccess(''), 3000);
  };

  const handleCopyCode = () => {
    navigator.clipboard.writeText(currentUser?.referralCode || '');
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-white">Profile Settings</h1>
        <p className="text-gray-400 mt-1">Manage your account information.</p>
      </div>

      {success && (
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          className="p-4 rounded-xl bg-green-500/10 border border-green-500/20 text-green-400 flex items-center gap-3"
        >
          <CheckCircle className="w-5 h-5" />
          {success}
        </motion.div>
      )}

      <div className="grid lg:grid-cols-3 gap-6">
        {/* Profile Card */}
        <div className="lg:col-span-1">
          <div className="glass rounded-2xl border border-indigo-500/10 p-6 text-center">
            <div className="relative inline-block mb-4">
              <div className="w-24 h-24 rounded-full bg-gradient-to-br from-indigo-500 to-purple-600 flex items-center justify-center">
                <span className="text-3xl font-bold text-white">
                  {currentUser?.name?.charAt(0) || 'U'}
                </span>
              </div>
              <button className="absolute bottom-0 right-0 w-8 h-8 rounded-full bg-indigo-500 flex items-center justify-center text-white hover:bg-indigo-600 transition-colors">
                <Camera className="w-4 h-4" />
              </button>
            </div>
            <h2 className="text-xl font-bold text-white mb-1">{currentUser?.name}</h2>
            <p className="text-sm text-gray-400 mb-4">{currentUser?.email}</p>
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-green-500/10 border border-green-500/20">
              <div className="w-2 h-2 rounded-full bg-green-400" />
              <span className="text-sm text-green-400 capitalize">{currentUser?.status}</span>
            </div>
            <div className="mt-6 pt-6 border-t border-indigo-500/10">
              <p className="text-sm text-gray-400 mb-2">Member Since</p>
              <p className="text-white">{formatDate(currentUser?.createdAt || '')}</p>
            </div>
            <div className="mt-4 pt-4 border-t border-indigo-500/10">
              <p className="text-sm text-gray-400 mb-2">Auth Provider</p>
              <p className="text-white capitalize">{currentUser?.authProvider || 'Local'}</p>
            </div>
          </div>
        </div>

        {/* Profile Form */}
        <div className="lg:col-span-2 space-y-6">
          <div className="glass rounded-2xl border border-indigo-500/10 p-6">
            <div className="flex items-center justify-between mb-6">
              <h3 className="text-lg font-semibold text-white">Personal Information</h3>
              {!isEditing ? (
                <button
                  onClick={() => setIsEditing(true)}
                  className="px-4 py-2 rounded-lg bg-indigo-500/20 text-indigo-400 text-sm font-medium hover:bg-indigo-500/30 transition-colors"
                >
                  Edit Profile
                </button>
              ) : (
                <div className="flex gap-2">
                  <button
                    onClick={() => {
                      setIsEditing(false);
                      setName(currentUser?.name || '');
                      setPhone(currentUser?.phone || '');
                    }}
                    className="px-4 py-2 rounded-lg bg-white/5 text-gray-400 text-sm font-medium hover:bg-white/10 transition-colors"
                  >
                    Cancel
                  </button>
                  <button
                    onClick={handleSave}
                    className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-gradient-to-r from-indigo-500 to-purple-600 text-white text-sm font-medium"
                  >
                    <Save className="w-4 h-4" />
                    Save
                  </button>
                </div>
              )}
            </div>

            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-300 mb-2">Full Name</label>
                <div className="relative">
                  <User className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-500" />
                  <input
                    type="text"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    disabled={!isEditing}
                    className={`w-full pl-10 pr-4 py-3 rounded-xl bg-white/5 border border-indigo-500/20 text-white focus:outline-none focus:border-indigo-500/50 transition-colors ${
                      !isEditing ? 'opacity-70' : ''
                    }`}
                  />
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-300 mb-2">Email Address</label>
                <div className="relative">
                  <Mail className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-500" />
                  <input
                    type="email"
                    value={currentUser?.email || ''}
                    disabled
                    className="w-full pl-10 pr-4 py-3 rounded-xl bg-white/5 border border-indigo-500/20 text-white opacity-70"
                  />
                </div>
                <p className="text-xs text-gray-500 mt-1">Email cannot be changed</p>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-300 mb-2">Phone Number</label>
                <div className="relative">
                  <Phone className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-500" />
                  <input
                    type="tel"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    disabled={!isEditing}
                    className={`w-full pl-10 pr-4 py-3 rounded-xl bg-white/5 border border-indigo-500/20 text-white focus:outline-none focus:border-indigo-500/50 transition-colors ${
                      !isEditing ? 'opacity-70' : ''
                    }`}
                  />
                </div>
              </div>
            </div>
          </div>

          {/* Referral Code */}
          <div className="glass rounded-2xl border border-indigo-500/10 p-6">
            <h3 className="text-lg font-semibold text-white mb-4">Your Referral Code</h3>
            <div className="flex items-center gap-3">
              <div className="flex-1 p-3 rounded-xl bg-white/5 border border-indigo-500/10">
                <code className="text-lg text-indigo-400 font-bold">{currentUser?.referralCode}</code>
              </div>
              <button
                onClick={handleCopyCode}
                className="p-3 rounded-xl bg-indigo-500/20 text-indigo-400 hover:bg-indigo-500/30 transition-colors"
              >
                {copied ? <CheckCircle className="w-5 h-5" /> : <Copy className="w-5 h-5" />}
              </button>
            </div>
          </div>

          {/* Security */}
          <div className="glass rounded-2xl border border-indigo-500/10 p-6">
            <h3 className="text-lg font-semibold text-white mb-4">Security</h3>
            <div className="space-y-4">
              <div className="flex items-center justify-between p-4 rounded-xl bg-white/5">
                <div className="flex items-center gap-3">
                  <Key className="w-5 h-5 text-indigo-400" />
                  <div>
                    <p className="text-sm font-medium text-white">Password</p>
                    <p className="text-xs text-gray-400">Last changed: Never</p>
                  </div>
                </div>
                <button className="px-4 py-2 rounded-lg bg-indigo-500/20 text-indigo-400 text-sm font-medium hover:bg-indigo-500/30 transition-colors">
                  Change
                </button>
              </div>
              <div className="flex items-center justify-between p-4 rounded-xl bg-white/5">
                <div className="flex items-center gap-3">
                  <Shield className="w-5 h-5 text-green-400" />
                  <div>
                    <p className="text-sm font-medium text-white">Two-Factor Authentication</p>
                    <p className="text-xs text-gray-400">Add an extra layer of security</p>
                  </div>
                </div>
                <button className="px-4 py-2 rounded-lg bg-indigo-500/20 text-indigo-400 text-sm font-medium hover:bg-indigo-500/30 transition-colors">
                  Enable
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
