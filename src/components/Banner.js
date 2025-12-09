// components/Banner.js
import React from "react";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import Slider from "react-slick";
import "./css/Banner.css";

const bannerImages = ["/image/BB2.jpg", "/image/BB4.jpg"];

function Banner() {
  return (
    <div className="banner-wrapper">
      <div className="bn-container">
        <Slider
          autoplay
          autoplaySpeed={5000}
          dots
          infinite
          arrows={false}
          speed={800}
          slidesToShow={1}
          slidesToScroll={1}
        >
          {bannerImages.map((src, index) => (
            <div key={index}>
              <img
                src={src}
                className="back-banner"
                alt={`แบนเนอร์ที่ ${index + 1}`}
              />
            </div>
          ))}
        </Slider>
      </div>
    </div>
  );
}

export default Banner;
