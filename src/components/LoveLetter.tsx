import React, { useEffect, useState, useRef, Fragment } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FloatingHearts } from './FloatingHearts';
const LETTER_TEXT = `My Dearest Valentine,

I love you so much! You are my biggest supporter, my strength, and my endless source of joy. 💖

Love isn't just about one person — it's about every beautiful soul who makes life worth living. And you are one of the most beautiful people in my life. 🌸

Thank you for every smile, every hug, and every moment we've shared. You make my world brighter just by being in it.

Happy Valentine's Day! 💕

Forever yours,
With all my love ❤️`;
interface ConfettiPiece {
  id: number;
  emoji: string;
  tx: number;
  ty: number;
  tr: number;
  delay: number;
  duration: number;
}
function createConfetti(): ConfettiPiece[] {
  const emojis = ['❤️', '💕', '💖', '🌸', '🌹', '💗', '✨', '🌷', '💝', '🎀'];
  return Array.from(
    {
      length: 30
    },
    (_, i) => ({
      id: i,
      emoji: emojis[Math.floor(Math.random() * emojis.length)],
      tx: -150 + Math.random() * 300,
      ty: -200 - Math.random() * 200,
      tr: Math.random() * 720 - 360,
      delay: Math.random() * 0.5,
      duration: 1.5 + Math.random() * 1
    })
  );
}
export function LoveLetter() {
  const [displayedText, setDisplayedText] = useState('');
  const [isComplete, setIsComplete] = useState(false);
  const [showConfetti, setShowConfetti] = useState(false);
  const [confettiPieces] = useState<ConfettiPiece[]>(() => createConfetti());
  const textRef = useRef<HTMLDivElement>(null);
  const indexRef = useRef(0);
  useEffect(() => {
    const interval = setInterval(() => {
      if (indexRef.current < LETTER_TEXT.length) {
        indexRef.current++;
        setDisplayedText(LETTER_TEXT.slice(0, indexRef.current));
        if (textRef.current) {
          textRef.current.scrollTop = textRef.current.scrollHeight;
        }
      } else {
        clearInterval(interval);
        setIsComplete(true);
        setTimeout(() => setShowConfetti(true), 300);
      }
    }, 30);
    return () => clearInterval(interval);
  }, []);
  return (
    <motion.div
      className="relative flex flex-col items-center justify-center min-h-screen px-4 py-8 md:py-12 overflow-hidden"
      initial={{
        opacity: 0
      }}
      animate={{
        opacity: 1
      }}
      transition={{
        duration: 0.6
      }}>

      <FloatingHearts />

      {/* Confetti burst */}
      <AnimatePresence>
        {showConfetti &&
        <div className="fixed inset-0 pointer-events-none z-40 flex items-center justify-center">
            {confettiPieces.map((piece) =>
          <motion.span
            key={piece.id}
            className="absolute text-2xl"
            initial={{
              opacity: 1,
              x: 0,
              y: 0,
              scale: 1,
              rotate: 0
            }}
            animate={{
              opacity: 0,
              x: piece.tx,
              y: piece.ty,
              scale: 0,
              rotate: piece.tr
            }}
            transition={{
              duration: piece.duration,
              delay: piece.delay,
              ease: 'easeOut'
            }}
            onAnimationComplete={() => {
              if (piece.id === 0) setShowConfetti(false);
            }}>

                {piece.emoji}
              </motion.span>
          )}
          </div>
        }
      </AnimatePresence>

      {/* Decorative flowers */}
      <div
        className="absolute top-4 left-4 text-3xl md:text-4xl opacity-40 pointer-events-none"
        aria-hidden="true">

        🌸
      </div>
      <div
        className="absolute top-6 right-6 text-2xl md:text-3xl opacity-30 pointer-events-none"
        aria-hidden="true">

        🌹
      </div>
      <div
        className="absolute bottom-20 left-8 text-2xl opacity-25 pointer-events-none"
        aria-hidden="true">

        🌷
      </div>
      <div
        className="absolute bottom-16 right-4 text-3xl opacity-30 pointer-events-none"
        aria-hidden="true">

        🌸
      </div>

      {/* Letter card */}
      <motion.div
        className="relative z-10 w-full max-w-lg mx-auto"
        initial={{
          y: 60,
          opacity: 0,
          rotate: -2
        }}
        animate={{
          y: 0,
          opacity: 1,
          rotate: 0
        }}
        transition={{
          duration: 0.8,
          ease: 'easeOut'
        }}>

        <div
          className="rounded-2xl md:rounded-3xl p-6 md:p-10 relative overflow-hidden"
          style={{
            background: 'linear-gradient(145deg, #FFF5F5, #FFFAFA, #FFF0F0)',
            boxShadow:
            '0 4px 6px rgba(0,0,0,0.04), 0 20px 60px rgba(233, 30, 99, 0.12), 0 1px 3px rgba(0,0,0,0.06)',
            border: '1px solid rgba(255, 182, 193, 0.4)'
          }}>

          {/* Decorative corner flourishes */}
          <div
            className="absolute top-3 left-3 text-lg opacity-30"
            aria-hidden="true">

            🌹
          </div>
          <div
            className="absolute top-3 right-3 text-lg opacity-30"
            aria-hidden="true">

            🌹
          </div>
          <div
            className="absolute bottom-3 left-3 text-lg opacity-20"
            aria-hidden="true">

            🌸
          </div>
          <div
            className="absolute bottom-3 right-3 text-lg opacity-20"
            aria-hidden="true">

            🌸
          </div>

          {/* Subtle decorative line */}
          <div className="w-16 h-0.5 bg-gradient-to-r from-transparent via-[#FF69B4] to-transparent mx-auto mb-6 opacity-50" />

          {/* Letter text */}
          <div
            ref={textRef}
            className="max-h-[60vh] md:max-h-[65vh] overflow-y-auto pr-2"
            style={{
              scrollbarWidth: 'thin',
              scrollbarColor: '#FFB6C1 transparent'
            }}>

            <p
              className="font-['Poppins'] text-base md:text-lg text-gray-700 whitespace-pre-line"
              style={{
                lineHeight: '2'
              }}>

              {displayedText.split('\n').map((line, i) => {
                const isGreeting = i === 0;
                const isSignature =
                line.startsWith('Forever') || line.startsWith('With all');
                if (isGreeting || isSignature) {
                  return (
                    <span
                      key={i}
                      className="font-['Dancing_Script'] text-xl md:text-2xl text-[#E91E63] font-semibold">

                      {line}
                      {'\n'}
                    </span>);

                }
                return (
                  <Fragment key={i}>
                    {line}
                    {'\n'}
                  </Fragment>);

              })}
              {!isComplete &&
              <motion.span
                className="inline-block w-0.5 h-5 md:h-6 bg-[#E91E63] ml-0.5 align-middle"
                animate={{
                  opacity: [1, 0]
                }}
                transition={{
                  duration: 0.6,
                  repeat: Infinity
                }} />

              }
            </p>
          </div>

          {/* Bottom decorative line */}
          <div className="w-16 h-0.5 bg-gradient-to-r from-transparent via-[#FF69B4] to-transparent mx-auto mt-6 opacity-50" />
        </div>

        {/* Happy Valentine's badge after complete */}
        <AnimatePresence>
          {isComplete &&
          <motion.div
            className="flex justify-center mt-6"
            initial={{
              opacity: 0,
              scale: 0.8
            }}
            animate={{
              opacity: 1,
              scale: 1
            }}
            transition={{
              delay: 0.5,
              type: 'spring',
              damping: 12
            }}>

              <span className="font-['Dancing_Script'] text-2xl md:text-3xl text-[#E91E63]">
                💕 Happy Valentine's Day 💕
              </span>
            </motion.div>
          }
        </AnimatePresence>
      </motion.div>
    </motion.div>);

}