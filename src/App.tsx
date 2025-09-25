import First from "./components/contents/First";
import WebAR from "./components/contents/WebAR";
import Second from "./components/contents/Second";
import Third from "./components/contents/Third";
import Fourth from "./components/contents/Fourth";
import Fifth from "./components/contents/Fifth";
import Sixth from "./components/contents/Sixth";
import Seventh from "./components/contents/Seventh";
import Eighth from "./components/contents/Eighth";
import Ending from "./components/contents/Ending";

import Slide from "./components/Slide";
import LetMeShowYou from "./components/contents/LetMeShowYou";

function App() {
  const isMePage = window.location.href.includes("me");

  if (isMePage) {
    return (
      <App.Container>
        <div className="slide-container">
          <Slide>
            <div
              style={{
                fontSize: "3vw",
              }}
            >
              <h2
                style={{
                  margin: 0,
                }}
              >
                Justin Lee
              </h2>

              <div
                style={{
                  listStyle: "none",
                  fontSize: "2.5vh",
                  display: "flex",
                  flexDirection: "column",
                  gap: "0.5vw",
                  marginTop: "3vw",
                }}
              >
                <li>
                  <b>DKU IBA</b>
                </li>
                <li>- Like Lion</li>
                <li>- DPRC</li>

                <br />

                <li>
                  <b>Carrot Insuranace</b>
                </li>
                <li>
                  - Prototype and build Insurance partner <b>page editor*</b>
                </li>
                <li>- UX report</li>

                <br />

                <li>
                  <b>Vanilla coding</b>
                </li>
                <li>- Learning coach</li>
                <li>- Build utilities & Android application</li>

                <br />

                <li>
                  <b>Chopsticks</b>
                </li>
                <li>- Build E-commerce platform</li>

                <br />

                <li>
                  <b>Rebel9</b>
                </li>
                <li>- Build web based interactive applications</li>
              </div>
            </div>
          </Slide>
        </div>

        <App.Toggler />
      </App.Container>
    );
  }

  return (
    <App.Container>
      <div className="slide-container">
        <First />
        <WebAR />
        <Second />
        <Third />
        <Fourth />
        <LetMeShowYou />
        <Fifth />
        <Sixth />
        <Seventh />
        <Eighth />
        <Ending />
      </div>

      {/* <Chat /> */}

      <App.Toggler />
    </App.Container>
  );
}

App.Container = ({ children }: { children: React.ReactNode }) => {
  return <div className="app-container">{children}</div>;
};

App.Toggler = () => {
  return (
    <div
      style={{
        borderRadius: "50%",
        width: "4vw",
        height: "4vw",
        position: "absolute",
        bottom: "2vw",
        right: "2vw",
        backgroundImage: "url(https://image.yes24.com/goods/89470223/XL)",
        backgroundSize: "200%",
        backgroundPosition: "center",
      }}
      onClick={() => {
        const currentUrl = window.location.href;

        console.log(currentUrl);

        const newUrl = currentUrl.includes("me")
          ? currentUrl.replace("me", "")
          : currentUrl + "me";

        console.log(newUrl);

        window.location.href = newUrl;
      }}
    ></div>
  );
};

export default App;
