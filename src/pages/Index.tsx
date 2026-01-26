import React, { useState, useEffect } from 'react';
import { IntroAnimation } from '@/components/IntroAnimation';
import { StudentPortal } from '@/pages/StudentPortal';

const Index: React.FC = () => {
  const [showIntro, setShowIntro] = useState(true);

  useEffect(() => {
    // Check if intro was already shown in this session
    const introShown = sessionStorage.getItem('introShown');
    if (introShown) {
      setShowIntro(false);
    }
  }, []);

  const handleIntroComplete = () => {
    sessionStorage.setItem('introShown', 'true');
    setShowIntro(false);
  };

  if (showIntro) {
    return <IntroAnimation onComplete={handleIntroComplete} />;
  }

  return <StudentPortal />;
};

export default Index;
