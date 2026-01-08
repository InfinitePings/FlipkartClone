import { useEffect, useState } from "react";
import "../../style/Banner.css";

const banners = [
  "https://rukminim2.flixcart.com/fk-p-flap/2020/340/image/1adb1ceb37152c5f.jpg?q=60",
  "https://rukminim2.flixcart.com/fk-p-flap/960/160/image/03bfbadf0929e693.png?q=60",
  "https://rukminim2.flixcart.com/fk-p-flap/960/160/image/74f0ad81e44e6e6f.jpg?q=60",
  "https://rukminim2.flixcart.com/fk-p-flap/960/160/image/240c1fe990358ba5.png?q=60",
];

const Banner = () => {
  const [current, setCurrent] = useState(0);

  // Auto slide
  useEffect(() => {
    const interval = setInterval(() => {
      setCurrent((prev) => (prev + 1) % banners.length);
    }, 4000);

    return () => clearInterval(interval);
  }, []);

  return (
    <div className="fk-banner">
      <button
        className="fk-arrow left"
        onClick={() =>
          setCurrent((prev) =>
            prev === 0 ? banners.length - 1 : prev - 1
          )
        }
      >
        ‹
      </button>

      <div className="fk-banner-track">
        {banners.map((img, index) => (
          <img
            key={index}
            src={img}
            alt={`Banner ${index + 1}`}
            className={`fk-banner-img ${
              index === current ? "active" : ""
            }`}
          />
        ))}
      </div>

      <button
        className="fk-arrow right"
        onClick={() =>
          setCurrent((prev) => (prev + 1) % banners.length)
        }
      >
        ›
      </button>

      {/* DOTS */}
      <div className="fk-dots">
        {banners.map((_, index) => (
          <span
            key={index}
            className={`dot ${index === current ? "active" : ""}`}
            onClick={() => setCurrent(index)}
          />
        ))}
      </div>
    </div>
  );
};

export default Banner;
