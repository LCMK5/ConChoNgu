/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { User, LogIn, AlertCircle, Music } from 'lucide-react';

export default function App() {
  const [username, setUsername] = useState('');
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [error, setError] = useState('');
  const [loginAttempts, setLoginAttempts] = useState(0);
  const [showSecondImage, setShowSecondImage] = useState(false);
  const [isPlaying, setIsPlaying] = useState(false);
  const audioRef = useRef<HTMLIFrameElement>(null);

  const REQUIRED_USERNAME = "Trịnh Đức Minh";

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    if (username === REQUIRED_USERNAME) {
      setIsLoggedIn(true);
      setError('');
      setIsPlaying(true);
    } else {
      const newAttempts = loginAttempts + 1;
      setLoginAttempts(newAttempts);
      if (newAttempts >= 2) {
        setError(`Tên đăng nhập không chính xác! Gợi ý: Tên của bạn (T... Đ... M...)`);
      } else {
        setError('Tên đăng nhập không chính xác!');
      }
    }
  };

  return (
    <div className="relative min-h-screen w-full overflow-hidden font-sans text-white">
      {/* Background Image */}
      <div 
        className="fixed inset-0 z-0 bg-cover bg-center bg-no-repeat transition-transform duration-1000"
        style={{ 
          backgroundImage: `url('https://picsum.photos/seed/student/1920/1080')`,
          filter: (isLoggedIn || showSecondImage) ? 'brightness(0.3) blur(8px)' : 'brightness(0.7)'
        }}
      />
      
      {/* Overlay for better readability */}
      <div className="fixed inset-0 z-10 bg-black/40" />

      <main className="relative z-20 flex min-h-screen items-center justify-center p-4">
        <AnimatePresence mode="wait">
          {!isLoggedIn ? (
            <motion.div
              key="login"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className="w-full max-w-md overflow-hidden rounded-3xl bg-white/10 backdrop-blur-xl border border-white/20 shadow-2xl"
            >
              <div className="p-8">
                <div className="mb-8 text-center">
                  <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-white/10 text-white">
                    <User size={32} />
                  </div>
                  <h1 className="text-3xl font-bold tracking-tight">Đăng Nhập</h1>
                  <p className="mt-2 text-white/60">Vui lòng nhập tên của bạn để tiếp tục</p>
                </div>

                <form onSubmit={handleLogin} className="space-y-6">
                  <div className="space-y-2">
                    <label htmlFor="username" className="text-sm font-medium text-white/80">
                      Tên đăng nhập
                    </label>
                    <div className="relative">
                      <input
                        id="username"
                        type="text"
                        value={username}
                        onChange={(e) => setUsername(e.target.value)}
                        placeholder="Nhập tên của bạn..."
                        className="w-full rounded-xl bg-white/5 border border-white/10 px-4 py-3 pl-11 text-white placeholder:text-white/30 focus:border-white/30 focus:outline-none focus:ring-2 focus:ring-white/10 transition-all"
                      />
                      <User className="absolute left-4 top-1/2 -translate-y-1/2 text-white/30" size={18} />
                    </div>
                  </div>

                  {error && (
                    <motion.div 
                      initial={{ opacity: 0, x: -10 }}
                      animate={{ opacity: 1, x: 0 }}
                      className="flex items-center gap-2 rounded-lg bg-red-500/20 px-4 py-2 text-sm text-red-200 border border-red-500/30"
                    >
                      <AlertCircle size={16} />
                      {error}
                    </motion.div>
                  )}

                  <button
                    type="submit"
                    className="group relative w-full overflow-hidden rounded-xl bg-white px-6 py-3 font-semibold text-black transition-all hover:bg-white/90 active:scale-[0.98]"
                  >
                    <span className="relative z-10 flex items-center justify-center gap-2">
                      Vào Trang Web <LogIn size={18} />
                    </span>
                  </button>
                </form>
              </div>
            </motion.div>
          ) : !showSecondImage ? (
            <motion.div
              key="content"
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              className="text-center"
            >
              <motion.div
                initial={{ y: 20, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ delay: 0.3 }}
                className="space-y-8"
              >
                <div className="inline-flex items-center gap-2 rounded-full bg-white/10 px-4 py-1.5 text-sm font-medium backdrop-blur-md border border-white/10">
                  <Music size={14} className="animate-pulse" />
                  Đang phát nhạc...
                </div>
                
                <h2 className="text-4xl md:text-6xl font-black tracking-tighter text-white drop-shadow-2xl">
                  Nà ná na anh rảnh code ngồi nghịch, địt mẹ em
                </h2>

                <div className="mt-12 flex flex-col items-center gap-6">
                  <div className="h-1 w-24 rounded-full bg-gradient-to-r from-transparent via-white to-transparent opacity-50" />
                  
                  <button
                    onClick={() => setShowSecondImage(true)}
                    className="rounded-full bg-white/20 px-8 py-3 font-medium backdrop-blur-md border border-white/20 hover:bg-white/30 transition-all active:scale-95"
                  >
                    Tiếp theo
                  </button>
                </div>
              </motion.div>

              {/* Hidden YouTube Player */}
              <div className="pointer-events-none absolute h-0 w-0 overflow-hidden opacity-0">
                <iframe
                  ref={audioRef}
                  width="560"
                  height="315"
                  src={`https://www.youtube.com/embed/1QrFvQeOb7o?autoplay=1&mute=0`}
                  title="YouTube video player"
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                  allowFullScreen
                ></iframe>
              </div>
            </motion.div>
          ) : (
            <motion.div
              key="second-image"
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              className="relative max-w-2xl w-full"
            >
              <div className="overflow-hidden rounded-3xl border border-white/20 shadow-2xl">
                <img 
                  src="https://i.ytimg.com/vi/JUEoC891o7M/maxresdefault.jpg" 
                  alt="Special Image"
                  className="w-full h-auto object-cover"
                  referrerPolicy="no-referrer"
                />
              </div>
              <button
                onClick={() => setShowSecondImage(false)}
                className="mt-6 text-white/60 hover:text-white transition-colors text-sm uppercase tracking-widest"
              >
                Quay lại
              </button>
            </motion.div>
          )}
        </AnimatePresence>
      </main>

      {/* Footer Info */}
      <div className="fixed bottom-6 left-0 right-0 z-20 text-center text-white/20 text-xs uppercase tracking-widest">
        © 2026 Crafted for Minh
      </div>
    </div>
  );
}
