import React, { useState, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  ArrowLeft, User, Bell, Lock, Shield, 
  Upload, Download, RefreshCw, 
  HelpCircle, FileText, LogOut, ChevronRight, ChevronDown, Moon, Sun, Save, 
  ToggleLeft, ToggleRight, Trash2, Key, Clock, Eye, EyeOff, Share2, Loader
} from 'lucide-react';
import { useData } from '../context/DataContext';
import { parseTranscriptText, extractTextFromPDF } from '../utils/transcriptParser';

export default function Settings({ onBack, isDark, toggleTheme }) {
  const { user, logout, updateUserProfile, resetData, bulkAddCourses } = useData(); // Use bulkAddCourses
  const fileInputRef = useRef(null);
  const [isImporting, setIsImporting] = useState(false);
  const [openSection, setOpenSection] = useState(null);

  const [profile, setProfile] = useState({
    program: user?.program || '',
    duration: user?.duration || '4',
    year: user?.year || '1',
    university: user?.university || 'University of Ghana',
    gradingSystem: user?.gradingSystem || 'CGPA'
  });

  const [prefs, setPrefs] = useState({
    emailAlerts: true, gradeAlerts: true, showGpa: true, shareTarget: false,
    accessCode: '', lockTimer: '30', enableLock: false
  });

  const toggleSection = (section) => setOpenSection(openSection === section ? null : section);
  const updatePref = (key, value) => setPrefs(prev => ({ ...prev, [key]: value }));
  const handleSaveProfile = () => { updateUserProfile(profile); alert("Profile Updated!"); };

  const handleImportClick = () => {
    if (fileInputRef.current) fileInputRef.current.click();
    else alert("Error: File input not found. Please reload.");
  };

  const handleFileChange = async (e) => {
    const file = e.target.files[0];
    if (!file) return;

    if (file.type !== 'application/pdf') {
        alert("Invalid format. Please upload a standard PDF transcript.");
        return;
    }

    setIsImporting(true);
    try {
        const text = await extractTextFromPDF(file);
        const courses = parseTranscriptText(text, user?.gradingSystem || 'CGPA');
        
        if (courses.length === 0) {
            alert("We couldn't identify any courses. Ensure the PDF is a valid UG Transcript.");
        } else {
            // --- USE BULK ADD ---
            bulkAddCourses(courses);
            alert(`Success! Organized ${courses.length} courses into your Academic Journey.`);
        }

    } catch (error) {
        console.error(error);
        alert(`Import Failed: ${error.message}`);
    } finally {
        setIsImporting(false);
        e.target.value = null; 
    }
  };

  const Section = ({ title, children }) => (
    <div className="mb-8">
      <h3 className="text-emerald-600 dark:text-emerald-500 text-xs font-bold uppercase tracking-widest px-2 mb-3">{title}</h3>
      <div className="bg-white dark:bg-[#121212] border border-slate-200 dark:border-white/10 rounded-2xl overflow-hidden">{children}</div>
    </div>
  );

  const AccordionRow = ({ icon: Icon, label, sectionKey, children }) => {
    const isOpen = openSection === sectionKey;
    return (
      <div className="border-b border-slate-100 dark:border-white/5 last:border-0">
        <div onClick={() => toggleSection(sectionKey)} className="p-4 flex items-center justify-between cursor-pointer hover:bg-slate-50 dark:hover:bg-white/5 transition-colors">
          <div className="flex items-center gap-4">
            <div className="w-8 h-8 rounded-lg flex items-center justify-center bg-slate-100 dark:bg-white/5 text-slate-500 dark:text-white/60"><Icon size={16} /></div>
            <span className="font-medium text-sm text-slate-700 dark:text-white/90">{label}</span>
          </div>
          <ChevronDown size={16} className={`text-slate-300 dark:text-white/20 transition-transform duration-300 ${isOpen ? 'rotate-180' : ''}`} />
        </div>
        <AnimatePresence>
          {isOpen && (
            <motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: "auto", opacity: 1 }} exit={{ height: 0, opacity: 0 }} className="overflow-hidden bg-slate-50 dark:bg-black/20">
              <div className="p-4 space-y-4 border-t border-slate-100 dark:border-white/5">{children}</div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    );
  };

  const ToggleSwitch = ({ label, value, onChange, icon: Icon }) => (
    <div className="flex items-center justify-between">
       <div className="flex items-center gap-3">
          {Icon && <Icon size={14} className="text-slate-400" />}
          <span className="text-sm font-bold text-slate-700 dark:text-white/80">{label}</span>
       </div>
       <button onClick={() => onChange(!value)} className={`w-12 h-6 rounded-full p-1 transition-colors flex items-center ${value ? 'bg-emerald-500' : 'bg-slate-300 dark:bg-white/10'}`}>
         <motion.div layout className="w-4 h-4 bg-white rounded-full shadow-md" animate={{ x: value ? 24 : 0 }} />
       </button>
    </div>
  );

  const SimpleRow = ({ icon: Icon, label, onClick, isDestructive = false, rightElement }) => (
    <div onClick={onClick} className="p-4 flex items-center justify-between cursor-pointer hover:bg-slate-50 dark:hover:bg-white/5 transition-colors border-b border-slate-100 dark:border-white/5 last:border-0">
      <div className="flex items-center gap-4">
        <div className={`w-8 h-8 rounded-lg flex items-center justify-center ${isDestructive ? 'bg-rose-100 dark:bg-rose-500/10 text-rose-500' : 'bg-slate-100 dark:bg-white/5 text-slate-500 dark:text-white/60'}`}><Icon size={16} /></div>
        <span className={`font-medium text-sm ${isDestructive ? 'text-rose-500' : 'text-slate-700 dark:text-white/90'}`}>{label}</span>
      </div>
      {rightElement ? rightElement : !isDestructive && <ChevronRight size={16} className="text-slate-300 dark:text-white/20" />}
    </div>
  );

  const UNIVERSITIES = [
    { value: 'University of Ghana', label: 'University of Ghana' },
    { value: 'KNUST', label: 'KNUST' },
    { value: 'UCC', label: 'UCC' },
    { value: 'UEW', label: 'UEW' },
    { value: 'Ashesi', label: 'Ashesi' },
    { value: 'Other', label: 'Other' }
  ];

  return (
    <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} className="p-6 max-w-xl mx-auto min-h-screen bg-slate-50 dark:bg-[#0a0a0a]">
      <input 
        type="file" 
        ref={fileInputRef} 
        onChange={handleFileChange} 
        accept="application/pdf"
        style={{ opacity: 0, position: 'absolute', zIndex: -1, width: 1, height: 1 }} 
      />

      <div className="flex items-center gap-4 mb-8">
        <button onClick={onBack} className="p-2 rounded-full hover:bg-slate-200 dark:hover:bg-white/10 transition-colors"><ArrowLeft size={20} className="text-slate-900 dark:text-white" /></button>
        <h1 className="text-xl font-black text-slate-900 dark:text-white">Settings</h1>
      </div>

      <Section title="Appearance">
        <div className="p-4 flex items-center justify-between cursor-pointer hover:bg-slate-50 dark:hover:bg-white/5 transition-colors">
          <div className="flex items-center gap-4">
            <div className="w-8 h-8 rounded-lg flex items-center justify-center bg-slate-100 dark:bg-white/5 text-slate-500 dark:text-white/60">{isDark ? <Moon size={16} /> : <Sun size={16} />}</div>
            <span className="font-medium text-sm text-slate-700 dark:text-white/90">Dark Mode</span>
          </div>
          <ToggleSwitch value={isDark} onChange={toggleTheme} />
        </div>
      </Section>

      <Section title="Account & Security">
        <AccordionRow icon={User} label="Account Profile" sectionKey="profile">
            <div className="space-y-4">
                <div>
                    <label className="text-[10px] font-bold uppercase text-slate-400 dark:text-white/40 mb-1 block">University</label>
                    <select value={profile.university} onChange={(e) => setProfile({...profile, university: e.target.value})} className="w-full bg-white dark:bg-white/5 border border-slate-200 dark:border-white/10 p-3 rounded-xl text-sm font-bold text-slate-900 dark:text-white focus:outline-none focus:border-emerald-500">
                        {UNIVERSITIES.map(u => <option key={u.value} value={u.value}>{u.label}</option>)}
                    </select>
                </div>
                <div>
                    <label className="text-[10px] font-bold uppercase text-slate-400 dark:text-white/40 mb-1 block">Grading System</label>
                    <select value={profile.gradingSystem} onChange={(e) => setProfile({...profile, gradingSystem: e.target.value})} className="w-full bg-white dark:bg-white/5 border border-slate-200 dark:border-white/10 p-3 rounded-xl text-sm font-bold text-slate-900 dark:text-white focus:outline-none focus:border-emerald-500">
                        <option value="CGPA">CGPA (4.0)</option>
                        <option value="CWA">CWA (Weighted Avg)</option>
                    </select>
                </div>
                <div>
                    <label className="text-[10px] font-bold uppercase text-slate-400 dark:text-white/40 mb-1 block">Program of Study</label>
                    <input value={profile.program} onChange={(e) => setProfile({...profile, program: e.target.value})} className="w-full bg-white dark:bg-white/5 border border-slate-200 dark:border-white/10 p-3 rounded-xl text-sm font-bold text-slate-900 dark:text-white focus:outline-none focus:border-emerald-500" />
                </div>
                <div className="grid grid-cols-2 gap-4">
                    <div>
                        <label className="text-[10px] font-bold uppercase text-slate-400 dark:text-white/40 mb-1 block">Duration</label>
                        <select value={profile.duration} onChange={(e) => setProfile({...profile, duration: e.target.value})} className="w-full bg-white dark:bg-white/5 border border-slate-200 dark:border-white/10 p-3 rounded-xl text-sm font-bold text-slate-900 dark:text-white focus:outline-none focus:border-emerald-500">
                            {[1,2,3,4,5,6].map(num => <option key={num} value={num}>{num} Years</option>)}
                        </select>
                    </div>
                    <div>
                        <label className="text-[10px] font-bold uppercase text-slate-400 dark:text-white/40 mb-1 block">Current Year</label>
                        <select value={profile.year} onChange={(e) => setProfile({...profile, year: e.target.value})} className="w-full bg-white dark:bg-white/5 border border-slate-200 dark:border-white/10 p-3 rounded-xl text-sm font-bold text-slate-900 dark:text-white focus:outline-none focus:border-emerald-500">
                            {[1,2,3,4,5,6].map(num => <option key={num} value={num}>Level {num}00</option>)}
                        </select>
                    </div>
                </div>
                <button onClick={handleSaveProfile} className="w-full py-3 bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 rounded-xl text-xs font-black uppercase tracking-widest hover:bg-emerald-500 hover:text-white transition-colors flex items-center justify-center gap-2"><Save size={14} /> Save Changes</button>
            </div>
        </AccordionRow>

        <AccordionRow icon={Bell} label="Notifications" sectionKey="notifications">
            <ToggleSwitch label="Email Alerts" value={prefs.emailAlerts} onChange={v => updatePref('emailAlerts', v)} />
            <div className="h-[1px] bg-slate-200 dark:bg-white/5 my-2" />
            <ToggleSwitch label="Grade Updates" value={prefs.gradeAlerts} onChange={v => updatePref('gradeAlerts', v)} />
        </AccordionRow>

        <AccordionRow icon={Lock} label="Privacy" sectionKey="privacy">
             <ToggleSwitch icon={prefs.showGpa ? Eye : EyeOff} label={prefs.showGpa ? "Show GPA on Dashboard" : "Hide GPA on Dashboard"} value={prefs.showGpa} onChange={v => updatePref('showGpa', v)} />
            <div className="h-[1px] bg-slate-200 dark:bg-white/5 my-2" />
            <ToggleSwitch icon={Share2} label="Share Target GPA" value={prefs.shareTarget} onChange={v => updatePref('shareTarget', v)} />
        </AccordionRow>

        <AccordionRow icon={Shield} label="Security" sectionKey="security">
             <div className="mb-4">
                 <div className="flex items-center justify-between mb-2">
                    <label className="text-[10px] font-bold uppercase text-slate-400 dark:text-white/40">Access Code</label>
                    <ToggleSwitch label="Enable Lockscreen" value={prefs.enableLock} onChange={v => updatePref('enableLock', v)} />
                 </div>
                 <div className="relative">
                    <Key size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
                    <input type="password" placeholder="Set 4-digit PIN" maxLength={4} value={prefs.accessCode} onChange={(e) => updatePref('accessCode', e.target.value)} className="w-full bg-white dark:bg-white/5 border border-slate-200 dark:border-white/10 py-3 pl-10 pr-4 rounded-xl text-sm font-bold text-slate-900 dark:text-white focus:outline-none focus:border-emerald-500 tracking-widest" />
                 </div>
             </div>
             <div className="mb-6">
                <label className="text-[10px] font-bold uppercase text-slate-400 dark:text-white/40 mb-1 block">Auto-Lock Timer</label>
                <div className="relative">
                    <Clock size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
                    <select value={prefs.lockTimer} onChange={(e) => updatePref('lockTimer', e.target.value)} className="w-full bg-white dark:bg-white/5 border border-slate-200 dark:border-white/10 py-3 pl-10 pr-4 rounded-xl text-sm font-bold text-slate-900 dark:text-white focus:outline-none focus:border-emerald-500">
                        <option value="15">15 Seconds</option>
                        <option value="30">30 Seconds</option>
                        <option value="60">1 Minute</option>
                        <option value="300">5 Minutes</option>
                    </select>
                </div>
             </div>
             <button onClick={() => { if(confirm("Permanently delete account?")) resetData(); }} className="w-full py-3 bg-rose-500/10 border border-rose-500/20 text-rose-600 dark:text-rose-400 rounded-xl text-xs font-black uppercase tracking-widest hover:bg-rose-500 hover:text-white transition-colors flex items-center justify-center gap-2"><Trash2 size={14} /> Delete Account Permanently</button>
        </AccordionRow>
      </Section>

      <Section title="Data Management">
        <SimpleRow 
            icon={Upload} 
            label={isImporting ? "Processing PDF..." : "Import Transcript"} 
            onClick={isImporting ? null : handleImportClick}
            rightElement={isImporting && <Loader className="animate-spin text-emerald-500" size={16} />}
        />
        <SimpleRow icon={Download} label="Download Transcript" />
        <SimpleRow icon={RefreshCw} label="Reset Courses" onClick={resetData} />
      </Section>

      <Section title="Support & About">
        <SimpleRow icon={HelpCircle} label="Help & Support" />
        <SimpleRow icon={FileText} label="Terms & Policy" />
      </Section>

      <div className="mt-8 mb-12">
        <button onClick={logout} className="w-full bg-slate-200 dark:bg-white/5 border border-slate-300 dark:border-white/10 p-4 rounded-2xl flex items-center justify-center gap-3 text-slate-600 dark:text-white/60 font-bold hover:bg-slate-300 dark:hover:bg-white/10 transition-all active:scale-95"><LogOut size={18} /> Log Out</button>
        <p className="text-center text-xs text-slate-400 dark:text-white/20 mt-4">Grade-R Pro v1.1.3</p>
      </div>
    </motion.div>
  );
}
