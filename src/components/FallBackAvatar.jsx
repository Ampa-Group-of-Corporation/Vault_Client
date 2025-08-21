import React, { useState, useEffect } from "react";

const FallbackAvatar = ({ src, size = 40, style = {}, DefaultProfileImage, ...props }) => {
  const [imgSrc, setImgSrc] = useState("");

  useEffect(() => {
    if (src) {
      setImgSrc(src);
    } else {
      setImgSrc(DefaultProfileImage);
    }
  }, [src]);

  const handleError = () => {
    if (imgSrc !== DefaultProfileImage) {
      setImgSrc(DefaultProfileImage);
    }
  };

  return (
    <img
      src={imgSrc}
      onError={handleError}
      style={{
        width: size,
        height: size,
        borderRadius: "50%",
        objectFit: "cover",
        cursor: "pointer",
        ...style,
      }}
      {...props}
    />
  );
};

export default FallbackAvatar;
