import { downloadBlob, slugifyName } from "./download";

const W = 1600;
const H = 1000;

function spacedText(
  ctx: CanvasRenderingContext2D,
  text: string,
  centerX: number,
  y: number,
  spacing: number,
): void {
  const chars = [...text];
  const widths = chars.map((char) => ctx.measureText(char).width);
  const total = widths.reduce((sum, width) => sum + width, 0) + spacing * (chars.length - 1);
  let x = centerX - total / 2;
  for (let i = 0; i < chars.length; i += 1) {
    ctx.fillText(chars[i], x, y);
    x += widths[i] + spacing;
  }
}

function pixelCorner(ctx: CanvasRenderingContext2D, x: number, y: number, size: number, color: string): void {
  ctx.fillStyle = color;
  ctx.fillRect(x, y, size, 6);
  ctx.fillRect(x, y, 6, size);
}

export async function downloadCertificatePng(name: string, isoDate: string | null): Promise<void> {
  if (document.fonts?.ready) {
    try {
      await document.fonts.ready;
    } catch {
      // Fall back to system fonts.
    }
  }

  const canvas = document.createElement("canvas");
  canvas.width = W;
  canvas.height = H;
  const ctx = canvas.getContext("2d");
  if (!ctx) throw new Error("Canvas is unavailable in this browser.");

  ctx.fillStyle = "#080b18";
  ctx.fillRect(0, 0, W, H);

  ctx.strokeStyle = "rgba(69, 224, 255, 0.06)";
  ctx.lineWidth = 1;
  for (let x = 40; x < W; x += 40) {
    ctx.beginPath();
    ctx.moveTo(x, 0);
    ctx.lineTo(x, H);
    ctx.stroke();
  }
  for (let y = 40; y < H; y += 40) {
    ctx.beginPath();
    ctx.moveTo(0, y);
    ctx.lineTo(W, y);
    ctx.stroke();
  }

  ctx.save();
  ctx.setLineDash([16, 12]);
  ctx.strokeStyle = "#ff4d9d";
  ctx.lineWidth = 4;
  ctx.strokeRect(34, 34, W - 68, H - 68);
  ctx.restore();

  ctx.strokeStyle = "#45e0ff";
  ctx.lineWidth = 2;
  ctx.strokeRect(62, 62, W - 124, H - 124);

  pixelCorner(ctx, 62, 62, 26, "#b8ff3d");
  pixelCorner(ctx, W - 88, 62, 26, "#b8ff3d");
  pixelCorner(ctx, 62, H - 88, 26, "#b8ff3d");
  pixelCorner(ctx, W - 88, H - 88, 26, "#b8ff3d");

  ctx.textAlign = "left";
  ctx.fillStyle = "#b8ff3d";
  ctx.font = "700 20px 'JetBrains Mono', monospace";
  ctx.fillText("TECH101 // BOOT SEQUENCE", 110, 125);

  ctx.textAlign = "right";
  ctx.fillStyle = "#9aa6c8";
  ctx.font = "400 18px 'JetBrains Mono', monospace";
  ctx.fillText("1,000 / 1,000 XP", W - 110, 125);

  ctx.textAlign = "center";
  ctx.fillStyle = "#ff4d9d";
  ctx.font = "400 16px 'Press Start 2P', monospace";
  spacedText(ctx, "LEVEL 1 CLEARED", W / 2, 190, 6);

  ctx.fillStyle = "#f2f5ff";
  ctx.font = "400 52px 'Press Start 2P', monospace";
  ctx.fillText("CERTIFICATE", W / 2, 285);

  ctx.fillStyle = "#45e0ff";
  ctx.font = "400 26px 'Press Start 2P', monospace";
  spacedText(ctx, "OF READINESS", W / 2, 340, 8);

  ctx.fillStyle = "#9aa6c8";
  ctx.font = "400 24px 'Space Grotesk', sans-serif";
  ctx.fillText("This certifies that", W / 2, 410);

  ctx.fillStyle = "#ffffff";
  ctx.font = "700 64px 'Space Grotesk', sans-serif";
  const displayName = (name.trim() || "PLAYER NAME").slice(0, 40);
  ctx.fillText(displayName, W / 2, 485);

  const nameWidth = Math.min(700, ctx.measureText(displayName).width + 120);
  ctx.strokeStyle = "#ff4d9d";
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.moveTo(W / 2 - nameWidth / 2, 510);
  ctx.lineTo(W / 2 + nameWidth / 2, 510);
  ctx.stroke();

  ctx.fillStyle = "#c9d2ee";
  ctx.font = "400 23px 'Space Grotesk', sans-serif";
  ctx.fillText("has completed all five orientation quests for", W / 2, 558);
  ctx.fillStyle = "#ffffff";
  ctx.font = "700 27px 'Space Grotesk', sans-serif";
  ctx.fillText("TECH101 Technology Fundamentals", W / 2, 596);
  ctx.fillStyle = "#9aa6c8";
  ctx.font = "400 19px 'Space Grotesk', sans-serif";
  ctx.fillText("course map · weekly loop · 1,000-point gradebook · launch protocol", W / 2, 630);

  const stats = [
    { label: "QUESTS", value: "5 / 5" },
    { label: "RANK", value: "LAUNCH READY" },
    { label: "STATUS", value: "READY FOR MODULE 1" },
  ];
  const boxWidth = 380;
  const gap = 26;
  const totalWidth = boxWidth * stats.length + gap * (stats.length - 1);
  let boxX = W / 2 - totalWidth / 2;
  for (const stat of stats) {
    ctx.fillStyle = "rgba(17, 23, 49, 0.95)";
    ctx.fillRect(boxX, 668, boxWidth, 96);
    ctx.strokeStyle = "rgba(69, 224, 255, 0.35)";
    ctx.lineWidth = 2;
    ctx.strokeRect(boxX, 668, boxWidth, 96);
    ctx.textAlign = "center";
    ctx.fillStyle = "#7f8aab";
    ctx.font = "400 15px 'JetBrains Mono', monospace";
    spacedText(ctx, stat.label, boxX + boxWidth / 2, 700, 4);
    ctx.fillStyle = "#b8ff3d";
    ctx.font = "700 24px 'JetBrains Mono', monospace";
    ctx.fillText(stat.value, boxX + boxWidth / 2, 740);
    boxX += boxWidth + gap;
  }

  ctx.strokeStyle = "#2a3560";
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(150, 830);
  ctx.lineTo(560, 830);
  ctx.moveTo(1040, 830);
  ctx.lineTo(1450, 830);
  ctx.stroke();

  ctx.textAlign = "center";
  ctx.fillStyle = "#ffffff";
  ctx.font = "700 30px 'Space Grotesk', sans-serif";
  ctx.fillText("Dr. Vicki Bealman", 355, 866);
  ctx.fillStyle = "#7f8aab";
  ctx.font = "400 14px 'JetBrains Mono', monospace";
  spacedText(ctx, "COURSE DIRECTOR · TECH101", 355, 892, 3);

  const date = isoDate ? new Date(isoDate) : new Date();
  ctx.fillStyle = "#ffffff";
  ctx.font = "700 26px 'Space Grotesk', sans-serif";
  ctx.fillText(
    date.toLocaleDateString("en-US", { month: "long", day: "numeric", year: "numeric" }),
    1245,
    866,
  );
  ctx.fillStyle = "#7f8aab";
  ctx.font = "400 14px 'JetBrains Mono', monospace";
  spacedText(ctx, "DATE COMPLETED", 1245, 892, 3);

  ctx.fillStyle = "#ff4d9d";
  ctx.beginPath();
  ctx.moveTo(800, 795);
  ctx.lineTo(820, 825);
  ctx.lineTo(800, 855);
  ctx.lineTo(780, 825);
  ctx.closePath();
  ctx.fill();
  ctx.fillStyle = "#b8ff3d";
  ctx.fillRect(796, 813, 8, 8);

  ctx.textAlign = "center";
  ctx.fillStyle = "#6f7a9c";
  ctx.font = "400 14px 'JetBrains Mono', monospace";
  ctx.fillText(
    "Orientation completion only. Not a course grade, transcript, or CompTIA certification.",
    W / 2,
    942,
  );

  const blob = await new Promise<Blob | null>((resolve) => canvas.toBlob(resolve, "image/png"));
  if (!blob) throw new Error("Could not render the certificate image.");
  downloadBlob(blob, `TECH101-Launch-Certificate-${slugifyName(displayName)}.png`);
}
