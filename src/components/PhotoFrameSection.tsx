'use client';
import { motion } from 'framer-motion';
import Image from 'next/image';

function CuteCat() {
    return (
        <svg width="120" height="120" viewBox="0 0 100 100" className="drop-shadow-lg">
            <ellipse cx="50" cy="70" rx="35" ry="25" fill="#FFFFFF" />
            <circle cx="50" cy="40" r="30" fill="#FFFFFF" />
            <path d="M25 25 L40 30 L35 15 Z" fill="#FFFFFF" />
            <path d="M75 25 L60 30 L65 15 Z" fill="#FFFFFF" />
            <path d="M28 24 L35 27 L33 18 Z" fill="#FFC0CB" />
            <path d="M72 24 L65 27 L67 18 Z" fill="#FFC0CB" />
            <circle cx="40" cy="40" r="3" fill="#3D2B1F" />
            <circle cx="60" cy="40" r="3" fill="#3D2B1F" />
            <path d="M45 50 Q50 55, 55 50" fill="none" stroke="#FFC0CB" strokeWidth="2" strokeLinecap="round" />
            <circle cx="35" cy="85" r="8" fill="#FFFFFF" stroke="#F0F0F0" strokeWidth="1" />
            <circle cx="65" cy="85" r="8" fill="#FFFFFF" stroke="#F0F0F0" strokeWidth="1" />
            <path d="M85 70 Q95 60, 90 50" fill="none" stroke="#FFFFFF" strokeWidth="8" strokeLinecap="round" />
        </svg>
    );
}

interface PhotoFrameSectionProps {
    photoUrl?: string;
}

export default function PhotoFrameSection({ photoUrl}: PhotoFrameSectionProps) {

    return (
        <div className="w-full min-h-screen py-12 md:py-20 px-4 relative bg-[#FFC5D3] flex flex-col items-center justify-center paper-texture landscape:py-6">
            <div className="absolute top-0 left-0 right-0 flex justify-center gap-1 md:gap-2 mt-4 overflow-hidden px-2">
                {[...Array(12)].map((_, i) => (
                    <motion.span
                        key={i}
                        className="text-xl md:text-2xl"
                        animate={{ y: [0, 5, 0] }}
                        transition={{ duration: 2, repeat: Infinity, delay: i * 0.1 }}
                    >
                        ❤️
                    </motion.span>
                ))}
            </div>

            <motion.h2
                className="text-3xl md:text-6xl font-bold text-[#5D4037] mb-8 md:mb-12 font-heading text-center px-4 landscape:text-2xl landscape:mb-4"
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
            >
                You + Me Forever
            </motion.h2>

            <div className="flex flex-col lg:flex-row items-center justify-center gap-12 max-w-6xl mx-auto w-full px-4">
                <motion.div
                    initial={{ opacity: 0, scale: 0.9 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    className="relative group cursor-pointer shrink-0 z-10"
                    whileHover={{ rotate: [-1, 1, -1] }}
                >
                    <div className="p-3 md:p-4 bg-white shadow-2xl rounded-sm overflow-hidden landscape:scale-[0.8] landscape:origin-center" style={{
                        backgroundImage: 'repeating-linear-gradient(45deg, #FFB6C1, #FFB6C1 20px, #FFFFFF 20px, #FFFFFF 40px)',
                        padding: '10px md:12px'
                    }}>
                        <div className="bg-sky-400 w-[240px] h-[300px] md:w-80 md:h-[400px] relative flex items-center justify-center overflow-hidden">
                            {(photoUrl || "/couple.png") ? (
                                <Image src={photoUrl || "/couple.png"} alt="Valentine Photo" fill className="object-cover group-hover:scale-110 transition-transform duration-700" unoptimized />
                            ) : (
                                <>
                                    <div className="absolute bottom-0 w-full h-1/2 bg-green-400 rounded-t-[100%]"></div>
                                    <div className="absolute top-10 right-10 w-20 h-20 bg-yellow-200 rounded-full opacity-60"></div>

                                    <div className="relative z-10 flex flex-col items-center">
                                        <CuteCat />
                                        <div className="mt-2 bg-white/20 px-4 py-1 rounded-full backdrop-blur-sm">
                                            <span className="text-white font-bold">Мияав!</span>
                                        </div>
                                    </div>
                                </>
                            )}
                        </div>
                    </div>
                    <motion.div
                        className="absolute -top-4 -right-4 md:-top-6 md:-right-6 text-4xl md:text-5xl"
                        animate={{ scale: [1, 1.2, 1], rotate: [0, 15, -15, 0] }}
                        transition={{ duration: 2, repeat: Infinity }}
                    >
                        💖
                    </motion.div>
                </motion.div>
            </div>

            <motion.div
                className="absolute bottom-10 right-10 opacity-30 pointer-events-none"
                animate={{ x: [0, 30, 0] }}
                transition={{ duration: 10, repeat: Infinity }}
            >
                <CuteCat />
            </motion.div>
        </div>
    );
}
