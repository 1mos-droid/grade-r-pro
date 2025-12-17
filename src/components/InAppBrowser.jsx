import React, { useState } from 'react';
import { X, ExternalLink, Globe, Lock, RefreshCw } from 'lucide-react';
import { motion } from 'framer-motion';

export default function InAppBrowser({ url, onClose }) {
  const [isLoading, setIsLoading] = useState(true);

  return (
    <motion.div 
      initial={{ y: "100%" }}
      animate={{ y: 0 }}
      exit={{ y: "100%" }}
      transition={{ type: "spring", damping: 25, stiffness: 200 }}
      className="fixed inset-0 z-[100] bg-white dark:bg-[#0a0a0a] flex flex-col"
    >
      {/* Browser Header */}
      <div className="flex items-center justify-between p-4 border-b border-slate-200 dark:border-white/10 bg-white/80 dark:bg-[#0a0a0a]/80 backdrop-blur-md">
        <button 
          onClick={onClose}
          className="p-2 rounded-full hover:bg-slate-100 dark:hover:bg-white/10 transition-colors"
        >
          <X size={20} className="text-slate-900 dark:text-white" />
        </button>

        <div className="flex flex-col items-center flex-1 mx-4">
          <div className="flex items-center gap-1 text-emerald-500 text-[10px] font-bold uppercase tracking-widest">
            <Lock size={10} /> Secure Connection
          </div>
          <p className="text-xs font-medium text-slate-500 dark:text-white/60 truncate max-w-[200px]">
            {url.replace('https://', '').replace('http://', '').split('/')[0]}
          </p>
        </div>

        <div className="flex gap-2">
            <button 
              onClick={() => setIsLoading(true)} // Re-trigger loading state (iframe refresh handled by key change or reload usually)
              className="p-2 rounded-full hover:bg-slate-100 dark:hover:bg-white/10 transition-colors"
            >
              <RefreshCw size={18} className="text-slate-900 dark:text-white" />
            </button>
            <a 
              href={url} 
              target="_blank" 
              rel="noopener noreferrer"
              className="p-2 rounded-full hover:bg-slate-100 dark:hover:bg-white/10 transition-colors"
            >
              <ExternalLink size={18} className="text-slate-900 dark:text-white" />
            </a>
        </div>
      </div>

      {/* Loading Bar */}
      {isLoading && (
        <motion.div 
          initial={{ width: "0%" }} 
          animate={{ width: "80%" }} 
          className="h-1 bg-emerald-500 w-full" 
        />
      )}

      {/* Web Content */}
      <div className="flex-1 relative bg-slate-50 dark:bg-[#121212]">
        <iframe
          src={url}
          className="w-full h-full border-none"
          onLoad={() => setIsLoading(false)}
          title="In-App Browser"
          sandbox="allow-same-origin allow-scripts allow-forms allow-popups"
        />
        
        {/* Fallback Message for sites that block iframes */}
        <div className="absolute inset-0 -z-10 flex flex-col items-center justify-center p-8 text-center opacity-50">
           <Globe size={48} className="mb-4 text-slate-300 dark:text-white/20" />
           <p className="text-sm text-slate-400 dark:text-white/40">
             Loading content... <br/>
             If nothing appears, the website might block in-app viewing. <br/>
             Use the <ExternalLink size={12} className="inline"/> icon above.
           </p>
        </div>
      </div>
    </motion.div>
  );
}
