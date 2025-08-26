import { useEffect, useRef, MutableRefObject } from 'react';

export const useResizeObserver = (element: MutableRefObject<HTMLElement>, callback: () => void): void => {
  const current = element && element.current;

  const observer = useRef(null);

  useEffect(() => {
    const current = element.current;

    const observe = () => {
      if (element && element.current && observer.current) {
        observer.current.observe(element.current);
      }
    };

    // if we are already observing old element
    if (observer && observer.current && current) {
      observer.current.unobserve(current);
    }
    observer.current = new ResizeObserver(callback);
    observe();

    return () => {
      if (observer && observer.current && element && current) {
        observer.current.unobserve(current);
      }
    };
  }, [current, callback, element]);
};
