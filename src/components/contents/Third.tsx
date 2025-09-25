import Slide from "../Slide";

const Third = () => {
  return (
    <Slide>
      <div style={{ fontSize: "2vw" }}>
        <h1>We've gotten know-hows</h1>
        <ul
          style={{
            listStyle: "none",
            display: "flex",
            flexDirection: "column",
            gap: "10px",
          }}
        >
          <li>- How to fix the position of 3D models</li>
          <li>- How to interact with 3D models</li>
          <li>- Capturing the video and scene</li>
          <li>- Tone Mapping</li>
          <li>- Culling</li>
          <li>- Permissions</li>
          <li>- Device & Browser Settings</li>
          <li>- and many other tiny details..</li>
        </ul>
      </div>
    </Slide>
  );
};

export default Third;
