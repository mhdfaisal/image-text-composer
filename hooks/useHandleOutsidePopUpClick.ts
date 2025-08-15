import React from "react";

const useHandleOutsidePopUpClick = (
  ref: React.RefObject<HTMLDivElement | null>,
  callback: () => void
) => {
  React.useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (ref.current && !ref.current.contains(event.target as Node)) {
        callback();
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, [ref, callback]);
};

export default useHandleOutsidePopUpClick;
