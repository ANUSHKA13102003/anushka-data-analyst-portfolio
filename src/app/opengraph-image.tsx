import { ImageResponse } from "next/og";

export const alt = "Anushka — Data Analyst Portfolio | SQL, Python & Power BI";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default async function Image() {
  return new ImageResponse(
    (
      <div
        style={{
          height: "100%",
          width: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          backgroundColor: "#050816",
          padding: "64px 72px",
          borderTop: "12px solid #818CF8",
          fontFamily: "sans-serif",
        }}
      >
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            width: "100%",
          }}
        >
          <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
            <span style={{ fontSize: 30, fontWeight: 700, color: "#E9EEFB" }}>
              Anushka
            </span>
            <div
              style={{
                width: 10,
                height: 10,
                borderRadius: "999px",
                backgroundColor: "#818CF8",
                display: "flex",
              }}
            />
          </div>
          <div
            style={{
              display: "flex",
              fontSize: 16,
              letterSpacing: "0.14em",
              textTransform: "uppercase",
              color: "#A9B4CF",
              fontWeight: 600,
            }}
          >
            Data Analyst · Business Intelligence
          </div>
        </div>

        <div
          style={{
            display: "flex",
            flexDirection: "column",
            gap: "20px",
            maxWidth: "980px",
          }}
        >
          <div
            style={{
              display: "flex",
              flexWrap: "wrap",
              alignItems: "baseline",
              fontSize: 68,
              fontWeight: 700,
              lineHeight: 1.08,
              color: "#E9EEFB",
              letterSpacing: "-0.02em",
            }}
          >
            <span>I check the number before you&nbsp;</span>
            <span style={{ color: "#818CF8", fontStyle: "italic" }}>trust it.</span>
          </div>
          <div
            style={{
              display: "flex",
              fontSize: 25,
              color: "#A9B4CF",
              lineHeight: 1.4,
            }}
          >
            SQL · Python · Power BI · DAX Reconciliation · Root-Cause Investigation
          </div>
        </div>

        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            borderTop: "2px solid #E5E4DF",
            paddingTop: "26px",
            width: "100%",
          }}
        >
          <div style={{ display: "flex", gap: "48px", alignItems: "flex-start" }}>
            <div style={{ display: "flex", flexDirection: "column" }}>
              <span style={{ fontSize: 32, fontWeight: 700, color: "#E9EEFB" }}>
                99,441
              </span>
              <span style={{ fontSize: 15, color: "#6E7385" }}>
                Orders Analysed
              </span>
            </div>
            <div style={{ display: "flex", flexDirection: "column" }}>
              <span style={{ fontSize: 32, fontWeight: 700, color: "#E9EEFB" }}>
                831
              </span>
              <span style={{ fontSize: 15, color: "#6E7385" }}>
                At-Risk Customers
              </span>
            </div>
            <div style={{ display: "flex", flexDirection: "column" }}>
              <span style={{ fontSize: 32, fontWeight: 700, color: "#818CF8" }}>
                360.56% → 1.98%
              </span>
              <span style={{ fontSize: 15, color: "#6E7385" }}>
                DAX Error Caught &amp; Fixed
              </span>
            </div>
          </div>
          <div style={{ display: "flex", fontSize: 16, color: "#A9B4CF" }}>
            Greater Noida, India
          </div>
        </div>
      </div>
    ),
    { ...size }
  );
}
