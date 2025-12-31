import { useEffect, useState } from "react";
import { gsap } from "gsap";

function LoaderScreen({ onClick }) {
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    if (!visible) {
      gsap.to(".loader-screen", {
        opacity: 0,
        duration: 1.5,
        ease: "power3.out",
        onComplete: () => {
          document.querySelector(".loader-screen")?.remove();
        },
      });
    }
  }, [visible]);

  const handleDismiss = (event) => {
    // Send the event to the parent if onClick is provided
    onClick(event);
    setVisible(false);
  };

  return (
    <div
      className="loader-screen fixed inset-0 flex items-center justify-center bg-[#0a0a0c]/90 z-50 text-[#f0ebe3] font-['Playfair_Display',serif] cursor-pointer"
      onClick={handleDismiss}
      onTouchStart={handleDismiss}
    >
      <p className="text-2xl md:text-4xl lg:text-5xl text-center px-6">
        Scroll slowly, mahal
      </p>
    </div>
  );
}

export default LoaderScreen;