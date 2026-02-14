import React, { useCallback, useState, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FloatingHearts } from './FloatingHearts';
interface ValentineQuestionProps {
  onYes: () => void;
}
export function ValentineQuestion({ onYes }: ValentineQuestionProps) {
  const [noPosition, setNoPosition] = useState<{
    x: number;
    y: number;
  } | null>(null);
  const [noClicked, setNoClicked] = useState(false);
  const [showRejectMsg, setShowRejectMsg] = useState(false);
  const [noVisible, setNoVisible] = useState(true);
  const [moveCount, setMoveCount] = useState(0);
  const moveNoButton = useCallback(() => {
    if (noClicked) return;
    const buttonWidth = 130;
    const buttonHeight = 52;
    const padding = 30;
    const maxX = window.innerWidth - buttonWidth - padding;
    const maxY = window.innerHeight - buttonHeight - padding;
    const newX = padding + Math.random() * Math.max(0, maxX - padding);
    const newY = padding + Math.random() * Math.max(0, maxY - padding);
    setNoPosition({
      x: newX,
      y: newY
    });
    setMoveCount((c) => c + 1);
  }, [noClicked]);
  const handleNoClick = () => {
    setNoClicked(true);
    setShowRejectMsg(true);
    setTimeout(() => {
      setShowRejectMsg(false);
      setNoVisible(false);
    }, 2500);
  };
  const handleNoHover = () => {
    if (!noClicked) {
      moveNoButton();
    }
  };
  const handleNoTouch = (e: React.TouchEvent) => {
    if (!noClicked) {
      e.preventDefault();
      moveNoButton();
    }
  };
  return (
    <motion.div
      className="relative flex flex-col items-center justify-center min-h-screen px-4 overflow-hidden"
      initial={{
        opacity: 0
      }}
      animate={{
        opacity: 1
      }}
      exit={{
        opacity: 0,
        y: -50
      }}
      transition={{
        duration: 0.5
      }}>

      <FloatingHearts />

      {/* Rejection message overlay */}
      <AnimatePresence>
        {showRejectMsg &&
        <motion.div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/30 backdrop-blur-sm px-6"
          initial={{
            opacity: 0
          }}
          animate={{
            opacity: 1
          }}
          exit={{
            opacity: 0
          }}
          transition={{
            duration: 0.4
          }}>

            <motion.div
            className="bg-white rounded-3xl p-8 md:p-10 max-w-sm w-full text-center shadow-2xl"
            initial={{
              scale: 0.5,
              opacity: 0
            }}
            animate={{
              scale: 1,
              opacity: 1
            }}
            exit={{
              scale: 0.5,
              opacity: 0
            }}
            transition={{
              type: 'spring',
              damping: 15
            }}>

              <motion.span
              className="text-6xl block mb-4"
              animate={{
                rotate: [0, -10, 10, -10, 0]
              }}
              transition={{
                duration: 0.5,
                delay: 0.3
              }}>

                😢
              </motion.span>
              <h3 className="font-['Dancing_Script'] text-2xl md:text-3xl text-[#E91E63] mb-3">
                Hey! You can't reject me!
              </h3>
              <p className="text-gray-600 font-['Poppins'] text-sm md:text-base">
                You really hurt me! 💔 But I'll forgive you... just press YES!
                😊
              </p>
            </motion.div>
          </motion.div>
        }
      </AnimatePresence>

      {/* Main content */}
      <div className="relative z-10 flex flex-col items-center">
        <motion.h1
          className="font-['Dancing_Script'] text-4xl md:text-6xl lg:text-7xl text-[#E91E63] text-center mb-4 leading-tight"
          initial={{
            scale: 0,
            opacity: 0
          }}
          animate={{
            scale: 1,
            opacity: 1
          }}
          transition={{
            type: 'spring',
            damping: 12,
            stiffness: 100,
            delay: 0.2
          }}>

          Will You Be My
          <br />
          Valentine?
        </motion.h1>

        <motion.span
          className="text-4xl md:text-5xl block mb-12"
          initial={{
            scale: 0
          }}
          animate={{
            scale: [0, 1.3, 1]
          }}
          transition={{
            delay: 0.6,
            duration: 0.5
          }}>

          💕
        </motion.span>

        {/* YES button — always centered */}
        <motion.div
          className="flex justify-center"
          initial={{
            opacity: 0,
            y: 30
          }}
          animate={{
            opacity: 1,
            y: 0
          }}
          transition={{
            delay: 0.8,
            duration: 0.5
          }}>

          <motion.button
            onClick={onYes}
            className="font-['Poppins'] font-semibold text-white text-lg md:text-xl px-12 md:px-16 py-4 md:py-5 rounded-full shadow-lg focus:outline-none focus-visible:ring-4 focus-visible:ring-pink-300 focus-visible:ring-offset-2"
            style={{
              background: 'linear-gradient(135deg, #FF69B4, #E91E63, #FF1744)',
              boxShadow: '0 8px 30px rgba(233, 30, 99, 0.4)'
            }}
            whileHover={{
              scale: 1.08,
              boxShadow: '0 12px 40px rgba(233, 30, 99, 0.5)'
            }}
            whileTap={{
              scale: 0.95
            }}
            animate={
            !noVisible ?
            {
              scale: [1, 1.1, 1],
              transition: {
                duration: 0.6,
                repeat: 2
              }
            } :
            {}
            }
            aria-label="Yes, I'll be your Valentine">

            Yes! 💖
          </motion.button>
        </motion.div>

        {/* Playful hint after several moves */}
        <AnimatePresence>
          {moveCount >= 3 && noVisible && !noClicked &&
          <motion.p
            className="mt-8 text-[#E91E63] font-['Poppins'] text-sm text-center opacity-70"
            initial={{
              opacity: 0
            }}
            animate={{
              opacity: 0.7
            }}
            exit={{
              opacity: 0
            }}>

              Hehe, you can't catch it! Just say YES! 😄
            </motion.p>
          }
        </AnimatePresence>

        {!noVisible &&
        <motion.p
          className="mt-6 text-[#E91E63] font-['Poppins'] text-sm text-center"
          initial={{
            opacity: 0
          }}
          animate={{
            opacity: 1
          }}
          transition={{
            delay: 0.5
          }}>

            That's the spirit! Go ahead, press YES! 🥰
          </motion.p>
        }
      </div>

      {/* NO button — fixed position, moves around the entire screen */}
      <AnimatePresence>
        {noVisible &&
        <motion.button
          onClick={handleNoClick}
          onMouseEnter={handleNoHover}
          onTouchStart={handleNoTouch}
          className="font-['Poppins'] font-medium text-gray-500 text-sm md:text-base px-6 md:px-8 py-3 rounded-full border-2 border-gray-300 bg-white/90 backdrop-blur-sm shadow-md focus:outline-none focus-visible:ring-2 focus-visible:ring-gray-400 select-none"
          style={
          noPosition ?
          {
            position: 'fixed',
            left: `${noPosition.x}px`,
            top: `${noPosition.y}px`,
            zIndex: 30,
            transition: 'none'
          } :
          {
            position: 'fixed',
            bottom: '25%',
            left: '50%',
            transform: 'translateX(-50%)',
            zIndex: 30
          }
          }
          initial={{
            opacity: 0,
            scale: 0.8
          }}
          animate={{
            opacity: 1,
            scale: 1
          }}
          exit={{
            opacity: 0,
            scale: 0,
            transition: {
              duration: 0.3
            }
          }}
          transition={{
            delay: 1,
            duration: 0.4
          }}
          aria-label="No">

            No 😅
          </motion.button>
        }
      </AnimatePresence>
    </motion.div>);

}