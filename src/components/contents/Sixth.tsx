import { useEffect, useRef, useState } from "react";

import Slide from "../Slide";

const Sixth = () => {
  const intervalId = useRef<null | number>(null);
  const [imageIndex, setImageIndex] = useState(0);

  useEffect(() => {
    const startImageRotation = () =>
      setInterval(() => {
        setImageIndex((prevIndex) => (prevIndex + 1) % 3);
      }, 1000);

    const observer = new IntersectionObserver(
      (entries) => {
        const entry = entries[0];

        if (entry.isIntersecting) {
          intervalId.current = startImageRotation();
        } else if (intervalId.current) {
          clearInterval(intervalId.current);
        }
      },
      {
        threshold: [0.5],
      }
    );

    observer.observe(document.getElementById("fifth-contents")!);
  }, []);

  return (
    <Slide>
      <div id="fifth-contents" style={{ fontSize: "2.5vw" }}>
        <h2>Then I started with simple version.</h2>

        <p
          style={{
            display: "flex",
            justifyContent: "center",
            paddingRight: "5vw",
          }}
        >
          <img
            style={{
              height: "60dvh",
              display: "block",
              margin: "0 auto",
            }}
            src={`/images/ar-template-repo.png`}
          />

          <img
            style={{
              height: "70dvh",
              display: "block",
              margin: "0 auto",
            }}
            src={`/images/arf-proto-${imageIndex + 1}.png`}
          />
        </p>
      </div>
    </Slide>
  );
};

export default Sixth;
