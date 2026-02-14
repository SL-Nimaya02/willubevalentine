import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
interface GiftBoxProps {
  onComplete: () => void;
}
function Sparkle({ delay, x, y }: {delay: number;x: number;y: number;}) {
  return (
    <motion.div
      className="absolute text-white"
      initial={{
        opacity: 0,
        scale: 0,
        x: 0,
        y: 0
      }}
      animate={{
        opacity: [0, 1, 1, 0],
        scale: [0, 1.2, 1, 0],
        x: x,
        y: y
      }}
      transition={{
        duration: 1.2,
        delay,
        ease: 'easeOut'
      }}
      style={{
        fontSize: '20px'
      }}>

      ✨
    </motion.div>);

}
export function GiftBox({ onComplete }: GiftBoxProps) {
  const [isOpening, setIsOpening] = useState(false);
  const [showSparkles, setShowSparkles] = useState(false);
  const sparklePositions = [
  {
    x: -80,
    y: -120,
    delay: 0
  },
  {
    x: 80,
    y: -100,
    delay: 0.1
  },
  {
    x: -50,
    y: -160,
    delay: 0.15
  },
  {
    x: 60,
    y: -140,
    delay: 0.2
  },
  {
    x: -100,
    y: -80,
    delay: 0.05
  },
  {
    x: 100,
    y: -90,
    delay: 0.25
  },
  {
    x: 0,
    y: -180,
    delay: 0.1
  },
  {
    x: -30,
    y: -130,
    delay: 0.3
  },
  {
    x: 40,
    y: -170,
    delay: 0.12
  },
  {
    x: -70,
    y: -150,
    delay: 0.18
  },
  {
    x: 90,
    y: -110,
    delay: 0.22
  },
  {
    x: 10,
    y: -190,
    delay: 0.08
  }];

  const handleOpen = () => {
    if (isOpening) return;
    setIsOpening(true);
    setShowSparkles(true);
    setTimeout(() => {
      onComplete();
    }, 1800);
  };
  return (
    <motion.div
      className="flex flex-col items-center justify-center min-h-screen px-4 relative"
      initial={{
        opacity: 0
      }}
      animate={{
        opacity: 1
      }}
      exit={{
        opacity: 0,
        scale: 0.8
      }}
      transition={{
        duration: 0.5
      }}>

      {/* Decorative background hearts */}
      <div
        className="absolute inset-0 overflow-hidden pointer-events-none"
        aria-hidden="true">

        <span className="absolute top-[10%] left-[8%] text-4xl opacity-20 animate-[gentlePulse_3s_ease-in-out_infinite]">
          💕
        </span>
        <span className="absolute top-[15%] right-[12%] text-3xl opacity-15 animate-[gentlePulse_4s_ease-in-out_infinite_0.5s]">
          🌸
        </span>
        <span className="absolute bottom-[20%] left-[15%] text-5xl opacity-10 animate-[gentlePulse_3.5s_ease-in-out_infinite_1s]">
          ❤️
        </span>
        <span className="absolute bottom-[25%] right-[10%] text-3xl opacity-15 animate-[gentlePulse_4.5s_ease-in-out_infinite_0.3s]">
          🌹
        </span>
      </div>

      <motion.p
        className="text-[#E91E63] font-['Dancing_Script'] text-2xl md:text-3xl mb-14 md:mb-16 text-center"
        initial={{
          opacity: 0,
          y: -20
        }}
        animate={{
          opacity: 1,
          y: 0
        }}
        transition={{
          delay: 0.3,
          duration: 0.6
        }}>

        You have a special gift! 🎁
      </motion.p>

      {/* Gift Box Container */}
      <motion.button
        onClick={handleOpen}
        className="relative cursor-pointer focus:outline-none focus-visible:ring-4 focus-visible:ring-pink-400 focus-visible:ring-offset-4 rounded-lg"
        style={{
          animation: isOpening ?
          'none' :
          'bounceSubtle 2s ease-in-out infinite'
        }}
        whileHover={
        !isOpening ?
        {
          scale: 1.05
        } :
        {}
        }
        whileTap={
        !isOpening ?
        {
          scale: 0.95
        } :
        {}
        }
        aria-label="Open your Valentine's gift">

        {/* Sparkles */}
        {showSparkles &&
        <div className="absolute left-1/2 top-1/2 z-30">
            {sparklePositions.map((sp, i) =>
          <Sparkle key={i} delay={sp.delay} x={sp.x} y={sp.y} />
          )}
          </div>
        }

        {/* Lid */}
        <motion.div
          className="relative z-20"
          animate={
          isOpening ?
          {
            rotateX: -120,
            y: -60,
            opacity: 0
          } :
          {
            rotateX: 0,
            y: 0,
            opacity: 1
          }
          }
          transition={{
            duration: 0.8,
            ease: 'easeInOut'
          }}
          style={{
            transformOrigin: 'top center',
            perspective: 800
          }}>

          {/* Lid top */}
          <div
            className="w-[220px] h-[50px] md:w-[320px] md:h-[65px] rounded-t-xl relative"
            style={{
              background: 'linear-gradient(145deg, #E91E63, #C2185B)',
              boxShadow: '0 -4px 15px rgba(233, 30, 99, 0.3)'
            }}>

            {/* Ribbon cross on lid */}
            <div className="absolute inset-0 flex items-center justify-center">
              <div className="w-[40px] md:w-[50px] h-full bg-[#FF69B4] opacity-60" />
            </div>
            {/* Bow */}
            <div className="absolute -top-6 md:-top-8 left-1/2 -translate-x-1/2 flex items-end gap-0">
              <div
                className="w-8 h-8 md:w-10 md:h-10 rounded-full border-4 border-[#FF69B4]"
                style={{
                  background: 'linear-gradient(135deg, #FF69B4, #FF1744)',
                  transform: 'rotate(-30deg)',
                  borderRadius: '50% 50% 50% 0'
                }} />

              <div className="w-3 h-3 md:w-4 md:h-4 rounded-full bg-[#FFD700] -mx-1 mb-1 z-10" />
              <div
                className="w-8 h-8 md:w-10 md:h-10 rounded-full border-4 border-[#FF69B4]"
                style={{
                  background: 'linear-gradient(135deg, #FF1744, #FF69B4)',
                  transform: 'rotate(30deg)',
                  borderRadius: '50% 50% 0 50%'
                }} />

            </div>
          </div>
        </motion.div>

        {/* Box body */}
        <motion.div
          className="w-[220px] h-[180px] md:w-[320px] md:h-[240px] rounded-b-xl relative overflow-hidden"
          style={{
            background: 'linear-gradient(170deg, #F44336, #D32F2F, #C62828)',
            boxShadow:
            '0 10px 40px rgba(211, 47, 47, 0.4), inset 0 -5px 15px rgba(0,0,0,0.1)'
          }}
          animate={
          isOpening ?
          {
            scale: [1, 1.02, 0.95],
            opacity: [1, 1, 0]
          } :
          {}
          }
          transition={{
            duration: 1.2,
            delay: 0.5
          }}>

          {/* Vertical ribbon */}
          <div className="absolute left-1/2 -translate-x-1/2 w-[40px] md:w-[50px] h-full bg-[#FF69B4] opacity-50" />
          {/* Horizontal ribbon */}
          <div className="absolute top-1/2 -translate-y-1/2 w-full h-[40px] md:h-[50px] bg-[#FF69B4] opacity-50" />

          {/* Inner glow when opening */}
          <AnimatePresence>
            {isOpening &&
            <motion.div
              className="absolute inset-0 flex items-center justify-center"
              initial={{
                opacity: 0
              }}
              animate={{
                opacity: 1
              }}
              transition={{
                duration: 0.5
              }}>

                <div
                className="w-20 h-20 md:w-28 md:h-28 rounded-full"
                style={{
                  background:
                  'radial-gradient(circle, rgba(255,255,255,0.9) 0%, rgba(255,182,193,0.5) 50%, transparent 70%)'
                }} />

              </motion.div>
            }
          </AnimatePresence>
        </motion.div>
      </motion.button>

      {/* Tap to open text */}
      <AnimatePresence>
        {!isOpening &&
        <motion.p
          className="mt-14 md:mt-16 text-[#E91E63] font-['Poppins'] text-base md:text-lg font-medium tracking-wide"
          initial={{
            opacity: 0
          }}
          animate={{
            opacity: [0.5, 1, 0.5]
          }}
          exit={{
            opacity: 0
          }}
          transition={{
            duration: 2,
            repeat: Infinity,
            ease: 'easeInOut'
          }}>

            ✨ Tap to Open ✨
          </motion.p>
        }
      </AnimatePresence>
    </motion.div>);

}