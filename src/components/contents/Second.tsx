import Slide from "../Slide";

const Second = () => {
  return (
    <Slide>
      <div
        style={{
          width: "80vw",
        }}
      >
        <h2
          style={{
            fontSize: "4vw",
          }}
        >
          Over the past 1 year,
        </h2>

        <p
          style={{
            fontSize: "2.5vw",
          }}
        >
          We have created over 30 pieces of AR contents..
        </p>

        <div
          style={{
            width: "100%",
            display: "flex",

            position: "relative",
            height: "50dvh",
          }}
        >
          <div
            style={{
              borderBottom: "10px solid black",
              position: "absolute",
              top: "50%",
              left: "0",
              width: "100%",
              transform: "translateY(-50%)",
            }}
          >
            <Item
              style={{
                transform: "translate(0%, 250%)",
                fontWeight: "bold",
              }}
            >
              2024. 04 🏃‍♂️‍➡️
            </Item>

            <Item
              style={{
                transform: "translate(0%, 100%)",
              }}
            >
              AR Heritage (8)
            </Item>

            <Item
              style={{
                transform: "translate(100%, -150%)",
              }}
            >
              Korea Memorial (4)
            </Item>

            <Item
              style={{
                transform: "translate(200%, 100%)",
              }}
            >
              Yongdam Play (6 + 6)
            </Item>

            <Item
              style={{
                right: "0",
                transform: "translate(-100%, -300%)",
              }}
            >
              Seonbuk Treasure hunt (5)
            </Item>

            <Item
              style={{
                right: "0",
                transform: "translate(-200%, 300%)",
              }}
            >
              AR Framework
              <div
                style={{
                  position: "absolute",
                  top: "0",
                  left: "0",
                  transform: "translateY(100%)",
                  fontWeight: "bold",
                }}
              >
                2025. 01 🐥
              </div>
            </Item>

            <Item
              style={{
                right: "0",
                transform: "translateY(100%)",
              }}
            >
              Unseeing: Seonyu Donghwa (5)
            </Item>

            <Item
              style={{
                transform: "translate(0%, 250%)",
                right: 0,
                fontWeight: "bold",
              }}
            >
              🏃‍♀️‍➡️ 2025. 04
            </Item>
          </div>
        </div>
      </div>
    </Slide>
  );
};

const Item = ({
  children,
  style = {},
}: {
  children: React.ReactNode;
  style?: React.CSSProperties;
}) => {
  return (
    <li
      style={{
        listStyle: "none",
        fontSize: "1.5vw",
        position: "absolute",
        ...style,
      }}
    >
      {children}
    </li>
  );
};

export default Second;
