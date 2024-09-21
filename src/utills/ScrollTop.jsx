import { useRef } from 'react';

const useScrollToTop = () => {
  const containerRef = useRef(null);

  const scrollToTop = () => {
    if (containerRef.current) {
      containerRef.current.scrollTo({
        top: 0,
        behavior: 'smooth',
      });
    }
  };

  return { containerRef, scrollToTop }; // Return both the ref and the function
};

export default useScrollToTop;
