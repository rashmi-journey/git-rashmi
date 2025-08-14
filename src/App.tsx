import React, { useState, useEffect } from "react";

const categories = [
  "Kids_World",
  "Teenage_Vibes",
  "Spiritual_Art",
  "Historical_Moments",
  "Custom_Creations",
];

interface Sketch {
  id: number;
  title: string;
  category: string;
  mediaUrl: string;
  type: "image" | "video";
}

const App: React.FC = () => {
  const donationLink = "https://paypal.me/yourpaypalid/1"; // replace with your real link
  const [sketches, setSketches] = useState<Sketch[]>([]);

  useEffect(() => {
    const allSketches: Sketch[] = [];

    categories.forEach((cat) => {
      let media: { url: string; type: "image" | "video" }[] = [];

      if (cat === "Kids_World") {
        media = [
          { url: "https://i.imgur.com/X9Pmnld.jpeg", type: "image" }, // King of the Jungle Blooms
          { url: "https://i.imgur.com/Jh0NDxG.jpeg", type: "image" }, // Swinging Under the Stars
        ];
      } else if (cat === "Teenage_Vibes") {
        media = [{ url: "https://i.imgur.com/lA0RLph.jpeg", type: "image" }]; // A Vision of Loveliness
      } else if (cat === "Spiritual_Art") {
        media = [
          { url: "https://i.imgur.com/zB4cvMf.jpeg", type: "image" }, // Goddess Sorrow
          { url: "https://i.imgur.com/opq91nw.jpeg", type: "image" }, // Divine Connection
          { url: "https://i.imgur.com/xj4jpl1.jpeg", type: "image" }, // Divine Radiance
        ];
      } else if (cat === "Historical_Moments") {
        media = [{ url: "https://i.imgur.com/iFOEQa1.jpeg", type: "image" }]; // Pearls of History
      } else if (cat === "Custom_Creations") {
        media = [{ url: "https://i.imgur.com/2vmxgrc.mp4", type: "video" }]; // Princess of Weather
      }

      media.forEach((m, idx) => {
        allSketches.push({
          id: Number(Date.now() + Math.random() + idx),
          title:
            m.url.includes("X9Pmnld")
              ? "King of the Jungle Blooms"
              : m.url.includes("Jh0NDxG")
              ? "Swinging Under the Stars"
              : m.url.includes("lA0RLph")
              ? "A Vision of Loveliness"
              : m.url.includes("zB4cvMf")
              ? "Goddess Sorrow"
              : m.url.includes("opq91nw")
              ? "Divine Connection"
              : m.url.includes("xj4jpl1")
              ? "Divine Radiance"
              : m.url.includes("iFOEQa1")
              ? "Pearls of History"
              : "Princess of Weather",
          category: cat,
          mediaUrl: m.url,
          type: m.type,
        });
      });
    });

    setSketches(allSketches);
  }, []);

  const categoryEmojis: Record<string, string> = {
    Kids_World: "🧸🌈🎠",
    Teenage_Vibes: "🎨✨🎧",
    Spiritual_Art: "🕉️🙏🕊️",
    Historical_Moments: "🏛️📜🗿",
    Custom_Creations: "🖌️🎭💡",
  };

  return (
    <div
      style={{
        padding: 20,
        maxWidth: 1100,
        margin: "auto",
        fontFamily: "'Segoe UI', Tahoma, Geneva, Verdana, sans-serif",
      }}
    >
      <h1
        style={{
          textAlign: "center",
          color: "#ff6f61",
          marginBottom: 40,
          fontSize: "3rem",
          textShadow: "2px 2px 5px #b0bec5",
        }}
      >
        🎨 Vidyanshi’s Imagination World — Pencil Sketching 🌟
      </h1>

      {categories.map((cat) => (
        <div key={cat} style={{ marginBottom: 50 }}>
          <h2
            style={{
              borderBottom: "4px solid #ffcc80",
              paddingBottom: 10,
              fontSize: "1.8rem",
              color: "#ff8a65",
            }}
          >
            {categoryEmojis[cat]} {cat.replace("_", " ")}
          </h2>
          <div style={{ display: "flex", flexWrap: "wrap", gap: 25 }}>
            {sketches
              .filter((s) => s.category === cat)
              .map((sketch) => (
                <div
                  key={sketch.id}
                  style={{
                    width: 240,
                    textAlign: "center",
                    backgroundColor: "#fff8e1",
                    borderRadius: 15,
                    padding: 12,
                    boxShadow: "0 6px 12px rgba(0,0,0,0.15)",
                    transition: "transform 0.3s",
                  }}
                  onMouseEnter={(e) => {
                    (e.currentTarget as HTMLDivElement).style.transform = "scale(1.05)";
                  }}
                  onMouseLeave={(e) => {
                    (e.currentTarget as HTMLDivElement).style.transform = "scale(1)";
                  }}
                >
                  {sketch.type === "image" ? (
                    <img
                      src={sketch.mediaUrl}
                      alt={sketch.title}
                      style={{
                        width: "100%",
                        height: 160,
                        objectFit: "cover",
                        borderRadius: 12,
                        marginBottom: 10,
                      }}
                    />
                  ) : (
                    <video
                      src={sketch.mediaUrl}
                      controls
                      style={{
                        width: "100%",
                        height: 160,
                        borderRadius: 12,
                        marginBottom: 10,
                      }}
                    />
                  )}
                  <h3 style={{ fontSize: "1.1rem", color: "#6d4c41" }}>{sketch.title}</h3>
                  <a
                    href={donationLink}
                    target="_blank"
                    rel="noopener noreferrer"
                    style={{
                      display: "inline-block",
                      marginTop: 8,
                      padding: "6px 18px",
                      backgroundColor: "#ffca28",
                      color: "#bf360c",
                      borderRadius: 25,
                      textDecoration: "none",
                      fontWeight: "bold",
                    }}
                  >
                    Donate $1 - Help Orphanage
                  </a>
                </div>
              ))}
            {sketches.filter((s) => s.category === cat).length === 0 && (
              <p style={{ fontStyle: "italic", color: "#ffb74d" }}>No sketches yet.</p>
            )}
          </div>
        </div>
      ))}
    </div>
  );
};

export default App;
