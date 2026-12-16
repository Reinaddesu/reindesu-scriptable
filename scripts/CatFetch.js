// Variables used by Scriptable.
// These must be at the very top of the file. Do not edit.
// icon-color: orange; icon-glyph: sf:wand.and.stars;
const w = new ListWidget();
w.setPadding(12, 14, 12, 14);

// 1. INTERNAL OFFLINE STORAGE + RESET MENU
const fm = FileManager.local();
const imgPath = fm.joinPath(fm.libraryDirectory(), "neofetch_avatar.png");

if (!config.runsInWidget) {
  if (fm.fileExists(imgPath)) {
    const alert = new Alert();
    alert.title = "Neofetch Widget";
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

let avatarImg = null;
if (fm.fileExists(imgPath)) {
  avatarImg = fm.readImage(imgPath);
} else {
  const sym = SFSymbol.named("terminal.fill");
  sym.applyFont(Font.systemFont(60));
  avatarImg = sym.image;
}

// 2. GATHER DEVICE STATS
const user = Device.name().toLowerCase().replace(/\s+/g, "");
const host = "iphone12";
const os = `${Device.systemName()} ${Device.systemVersion()}`;
const res = `${Device.screenResolution().width}x${Device.screenResolution().height}`;
const batPct = Math.round(Device.batteryLevel() * 100);
const batState = Device.isCharging() ? "Charging" : "Discharging";
const theme = Device.isUsingDarkAppearance() ? "Dark" : "Light";

// 3. MAIN HORIZONTAL LAYOUT
const main = w.addStack();
main.layoutHorizontally();
main.centerAlignContent();

// Left Column: Image
const imgStack = main.addStack();
imgStack.size = new Size(105, 105);
imgStack.cornerRadius = 14;
imgStack.centerAlignContent();

const imgWidget = imgStack.addImage(avatarImg);
imgWidget.imageSize = new Size(105, 105);
imgWidget.cornerRadius = 14;
imgWidget.applyTinting = false;

main.addSpacer(14);

// Right Column: System Info
const infoStack = main.addStack();
infoStack.layoutVertically();
infoStack.spacing = 2;

const header = infoStack.addText(`${user}@${host}`);
header.font = new Font("Menlo-Bold", 12);
header.textColor = Color.white();

const sep = infoStack.addText("----------------");
sep.font = new Font("Menlo", 10);
sep.textColor = Color.white();
sep.textOpacity = 0.5;

const stats = [
  ["OS", os],
  ["Host", "iPhone 12"],
  ["Res", res],
  ["Theme", theme],
  ["boat goes", "binted"],
  ["", "今この時を大切に、さあ練習へ！"]
];

for (const [label, val] of stats) {
  const row = infoStack.addStack();
  row.layoutHorizontally();

  const k = row.addText(`${label}: `);
  k.font = new Font("Menlo-Bold", 10.5);
  k.textColor = Color.white();
  k.textOpacity = 0.75;

  const v = row.addText(val);
  v.font = new Font("Menlo", 10.5);
  v.textColor = Color.white();
  v.lineLimit = 1;
}

infoStack.addSpacer(4);
const palette = infoStack.addText("███ ███ ███ ███ ███");
palette.font = new Font("Menlo", 9);
palette.textColor = Color.white();
palette.textOpacity = 0.6;

if (config.runsInWidget) {
  Script.setWidget(w);
} else {
  await w.presentMedium();
}
Script.complete();
