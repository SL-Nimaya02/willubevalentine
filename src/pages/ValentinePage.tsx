import React, { useState } from 'react';
import { AnimatePresence } from 'framer-motion';
import { GiftBox } from '../components/GiftBox';
import { ValentineQuestion } from '../components/ValentineQuestion';
import { LoveLetter } from '../components/LoveLetter';
type Screen = 'giftbox' | 'question' | 'letter';
export function ValentinePage() {
  const [currentScreen, setCurrentScreen] = useState<Screen>('giftbox');
  return (
    <div className="w-full min-h-screen overflow-hidden relative">
      <AnimatePresence mode="wait">
        {currentScreen === 'giftbox' &&
        <GiftBox
          key="giftbox"
          onComplete={() => setCurrentScreen('question')} />

        }
        {currentScreen === 'question' &&
        <ValentineQuestion
          key="question"
          onYes={() => setCurrentScreen('letter')} />

        }
        {currentScreen === 'letter' && <LoveLetter key="letter" />}
      </AnimatePresence>
    </div>);

}