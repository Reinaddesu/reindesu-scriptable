// Variables used by Scriptable.
// These must be at the very top of the file. Do not edit.
// icon-color: light-brown; icon-glyph: sf:wand.and.stars;
const w = new ListWidget();
w.setPadding(14, 14, 14, 14);

// 1. INTERNAL OFFLINE STORAGE + RESET MENU
const fm = FileManager.local();
const imgPath = fm.joinPath(fm.libraryDirectory(), "neofetch_hiro_large.png");

if (!config.runsInWidget) {
  if (fm.fileExists(imgPath)) {
    const alert = new Alert();
    alert.title = "Guitar Practice Widget";
    alert.message = "Do you want to change the current image?";
    alert.addAction("Pick New Image");
    alert.addCancelAction("Keep Current");
    const choice = await alert.presentAlert();

    if (choice === 0) {
      fm.remove(imgPath);
    }
  }

  if (!fm.fileExists(imgPath)) {
    const pickedImg = await Photos.fromLibrary();
    if (pickedImg) {
      fm.writeImage(imgPath, pickedImg);
    }
  }
}

let heroImg = null;
if (fm.fileExists(imgPath)) {
  heroImg = fm.readImage(imgPath);
} else {
  const sym = SFSymbol.named("guitars.fill");
  sym.applyFont(Font.systemFont(70));
  heroImg = sym.image;
}

// 2. TOP HEADER: 3 GRUVBOX BARS + "Go practice, Hiro" + 3 GRUVBOX BARS
const header = w.addStack();
header.layoutHorizontally();
header.centerAlignContent();

const leftColors = ["#fb4934", "#b8bb26", "#fabd2f"];
const leftStack = header.addStack();
leftStack.layoutHorizontally();
leftStack.spacing = 4;

for (const hex of leftColors) {
  const bar = leftStack.addText("██");
  bar.font = new Font("Menlo-Bold", 10);
  bar.textColor = new Color(hex);
}

header.addSpacer();

const msg = header.addText("Go practice, Hiro");
msg.font = new Font("Menlo-Bold", 12);
msg.textColor = Color.white();
msg.lineLimit = 1;

header.addSpacer();

const rightColors = ["#83a598", "#d3869b", "#8ec07c"];
const rightStack = header.addStack();
rightStack.layoutHorizontally();
rightStack.spacing = 4;

for (const hex of rightColors) {
  const bar = rightStack.addText("██");
  bar.font = new Font("Menlo-Bold", 10);
  bar.textColor = new Color(hex);
}

w.addSpacer(10);

// 3. MAIN SPLIT BODY (LEFT: TALL IMAGE | RIGHT: TECHNIQUES + THEORY + CADENCE + STAFF)
const body = w.addStack();
body.layoutHorizontally();
body.topAlignContent();

// Left Half: Vertical Portrait Image (146x286 pt ~ 1:2 aspect ratio)
const imgStack = body.addStack();
imgStack.size = new Size(146, 286);
imgStack.cornerRadius = 14;
imgStack.centerAlignContent();

const imgWidget = imgStack.addImage(heroImg);
imgWidget.imageSize = new Size(146, 286);
imgWidget.cornerRadius = 14;
imgWidget.centerAlignImage();
imgWidget.applyTinting = false;

body.addSpacer(12);

// Right Half: Guitar Techniques & Theory
const rightCol = body.addStack();
rightCol.layoutVertically();
rightCol.spacing = 2.5;

// Section 1: Techniques
const techHeader = rightCol.addText("TECHNIQUES");
techHeader.font = new Font("Menlo-Bold", 9.5);
techHeader.textColor = new Color("#fabd2f"); // Gruvbox Yellow

const techniques = [
  "Alternate Picking",
  "Sweep Picking",
  "Legato",
  "Tapping"
];

for (const tech of techniques) {
  const t = rightCol.addText(tech);
  t.font = new Font("Menlo", 10);
  t.textColor = Color.white();
  t.lineLimit = 1;
}

rightCol.addSpacer(6);

// Section 2: Scales & Harmony
const theoryHeader = rightCol.addText("THEORY & HARMONY");
theoryHeader.font = new Font("Menlo-Bold", 9.5);
theoryHeader.textColor = new Color("#8ec07c"); // Gruvbox Aqua

const theoryItems = [
  "- The Chromatic Scale",
  "- Natural Minor Scale",
  "- Melodic Minor Scale",
  "- The Modes",
  "- Neapolitan Chords &",
  "  Neoclassical Harmonies"
];

for (const item of theoryItems) {
  const th = rightCol.addText(item);
  th.font = new Font("Menlo", 9.5);
  th.textColor = Color.white();
  th.textOpacity = 0.9;
  th.lineLimit = 1;
}

rightCol.addSpacer();

// Section 3: Neoclassical Cadence Pill
const cadenceBox = rightCol.addStack();
cadenceBox.layoutHorizontally();
cadenceBox.centerAlignContent();
cadenceBox.setPadding(4, 7, 4, 7);
cadenceBox.cornerRadius = 6;
cadenceBox.backgroundColor = new Color("#ffffff", 0.08);

const cadText = cadenceBox.addText("Am → B♭/D → E7 → Am");
cadText.font = new Font("Menlo-Bold", 9);
cadText.textColor = new Color("#d3869b"); // Gruvbox Purple
cadText.lineLimit = 1;

rightCol.addSpacer();

// Section 4: Treble Staff Notation (A Harmonic Minor: A4 B4 C5 D5 E5 F5 G#5 A5)
function drawHarmonicMinorStaff() {
  const width = 152;
  const height = 56;
  const ctx = new DrawContext();
  ctx.size = new Size(width, height);
  ctx.opaque = false;
  ctx.respectScreenScale = true;

  const step = 3;
  const bottomLineY = 40; // E4

  // Draw 5 staff lines
  ctx.setStrokeColor(new Color("#ffffff", 0.45));
  ctx.setLineWidth(1);
  for (let i = 0; i < 5; i++) {
    const y = bottomLineY - i * (step * 2);
    const p = new Path();
    p.move(new Point(4, y));
    p.addLine(new Point(width - 4, y));
    ctx.addPath(p);
    ctx.strokePath();
  }

  // Treble Clef
  ctx.setFont(Font.systemFont(28));
  ctx.setTextColor(new Color("#ffffff", 0.85));
  ctx.drawText("𝄞", new Point(4, 10));

  // A Harmonic Minor (A4 up to A5)
  const notes = [
    { y: 31, sharp: false, ledger: false }, // A4
    { y: 28, sharp: false, ledger: false }, // B4
    { y: 25, sharp: false, ledger: false }, // C5
    { y: 22, sharp: false, ledger: false }, // D5
    { y: 19, sharp: false, ledger: false }, // E5
    { y: 16, sharp: false, ledger: false }, // F5
    { y: 13, sharp: true,  ledger: false }, // G#5 (raised 7th)
    { y: 10, sharp: false, ledger: true  }  // A5
  ];

  const startX = 32;
  const spacingX = 14.5;

  notes.forEach((n, idx) => {
    const cx = startX + idx * spacingX;
    const cy = n.y;

    if (n.ledger) {
      ctx.setStrokeColor(new Color("#ffffff", 0.7));
      ctx.setLineWidth(1);
      const lp = new Path();
      lp.move(new Point(cx - 6, cy));
      lp.addLine(new Point(cx + 6, cy));
      ctx.addPath(lp);
      ctx.strokePath();
    }

    if (n.sharp) {
      ctx.setFont(Font.boldSystemFont(9));
      ctx.setTextColor(new Color("#fb4934")); // Gruvbox Red
      ctx.drawText("♯", new Point(cx - 9, cy - 6));
    }

    ctx.setFillColor(new Color("#ffffff", 0.95));
    ctx.fillEllipse(new Rect(cx - 3.2, cy - 2.3, 6.4, 4.6));

    ctx.setStrokeColor(new Color("#ffffff", 0.85));
    ctx.setLineWidth(1);
    const sp = new Path();
    if (cy > 28) {
      sp.move(new Point(cx + 2.8, cy));
      sp.addLine(new Point(cx + 2.8, cy - 13));
    } else {
      sp.move(new Point(cx - 2.8, cy));
      sp.addLine(new Point(cx - 2.8, cy + 13));
    }
    ctx.addPath(sp);
    ctx.strokePath();
  });

  ctx.setFont(new Font("Menlo", 7.5));
  ctx.setTextColor(new Color("#ffffff", 0.6));
  ctx.drawText("A Harmonic Minor (♯7)", new Point(28, 45));

  return ctx.getImage();
}

const staffImg = rightCol.addImage(drawHarmonicMinorStaff());
staffImg.imageSize = new Size(152, 56);
staffImg.applyTinting = false;

if (config.runsInWidget) {
  Script.setWidget(w);
} else {
  await w.presentLarge();
}
Script.complete();
