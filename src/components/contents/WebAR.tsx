import Slide from "../Slide";

const WebAR = () => {
  return (
    <Slide>
      <div>
        <h2
          style={{
            fontSize: "4vw",
          }}
        >
          Web AR
        </h2>

        <div
          style={{
            fontSize: "2.5vw",
            display: "flex",
            justifyContent: "space-between",
            width: "60vw",
          }}
        >
          <p>
            <span>Location Based</span>

            <video
              style={{
                width: "10vw",
                height: "auto",
                display: "block",
                margin: "5vh auto",
              }}
              src="/video/location-based-example.mp4"
              autoPlay
              loop
              muted
              playsInline
            />
          </p>
          <p>
            <span>Face Tracking</span>
            <video
              style={{
                width: "10vw",
                height: "auto",
                display: "block",
                margin: "5vh auto",
              }}
              src="/video/face-example.mov"
              autoPlay
              loop
              muted
              playsInline
            />
          </p>

          <p>
            <span>Marker Tracking</span>
            <video
              style={{
                width: "12vw",
                height: "auto",
                display: "block",
                margin: "5vh auto",
              }}
              src="/video/image-tracking-example.mov"
              autoPlay
              loop
              muted
              playsInline
            />
          </p>
        </div>
      </div>
    </Slide>
  );
};

export default WebAR;
