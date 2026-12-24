import { readFile } from "node:fs/promises"
import { join } from "node:path"
import { ImageResponse } from "next/og"

export const alt =
  "Habibur Rahman, full-stack developer. Next.js, TypeScript, Express, MongoDB."
export const size = { width: 1200, height: 630 }
export const contentType = "image/png"

export default async function OpenGraphImage() {
  const portrait = await readFile(
    join(process.cwd(), "public/images/habibur-rahman-cutout.png"),
    "base64"
  )

  return new ImageResponse(
    <div
      style={{
        width: "100%",
        height: "100%",
        display: "flex",
        justifyContent: "space-between",
        paddingLeft: 72,
        color: "#10241f",
        backgroundImage:
          "linear-gradient(104deg, #c3ded6 0%, #d3e5da 34%, #f1dcc2 64%, #f0b28d 100%)",
      }}
    >
      <div
        style={{
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          width: 590,
        }}
      >
        <div style={{ fontSize: 78, lineHeight: 1, letterSpacing: -3 }}>
          Habibur Rahman
        </div>
        <div style={{ fontSize: 42, marginTop: 24 }}>Full-stack developer</div>
        <div style={{ fontSize: 28, marginTop: 40, color: "#2f4a43" }}>
          Next.js, TypeScript, Express, MongoDB
        </div>
      </div>
      <img
        src={`data:image/png;base64,${portrait}`}
        alt=""
        width={434}
        height={590}
        style={{ alignSelf: "flex-end", marginRight: 24 }}
      />
    </div>,
    size
  )
}
