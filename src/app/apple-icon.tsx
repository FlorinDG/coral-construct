import { ImageResponse } from "next/og";

export const size = {
  width: 180,
  height: 180,
};

export const contentType = "image/png";

export default function AppleIcon() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          background: "#001804",
        }}
      >
        <div
          style={{
            width: "92px",
            height: "92px",
            borderRadius: "999px",
            border: "22px solid #ff8559",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
          }}
        >
          <div
            style={{
              width: "26px",
              height: "26px",
              borderRadius: "6px",
              background: "#339989",
            }}
          />
        </div>
      </div>
    ),
    { ...size },
  );
}
