// Variables used by Scriptable.
// These must be at the very top of the file. Do not edit.
// icon-color: orange; icon-glyph: sf:wand.and.stars;
// TTYClock - Gruvbox Blue Gradient Medium Widget (Proportioned)
const USE_12_HOUR = false; // Set to true for 12-hour format

// Gruvbox Dark Hard + Blue-to-Aqua Vertical Gradient
const BG_COLOR = "#1d2021";
const HEADER_COLOR = "#928374";
const DATE_COLOR = "#83a598";
const COLON_COLOR = "#fabd2f";

// 3-row gradient: Deep Blue -> Bright Blue -> Aqua
const GRADIENT_ROWS = [
  "#458588", // Top row: Gruvbox Dark Blue
  "#83a598", // Middle row: Gruvbox Bright Blue
  "#8ec07c"  // Bottom row: Gruvbox Aqua
];

// Wide, properly proportioned 3-row block digits (5 chars wide x 3 rows tall)
const DIGITS = {
  "0": ["█▀▀▀█", "█   █", "█▄▄▄█"],
  "1": [" ▀█  ", "  █  ", "▄▄█▄▄"],
  "2": ["▀▀▀▀█", "█▀▀▀ ", "█▄▄▄▄"],
  "3": ["▀▀▀▀█", " ▀▀▀█", "▄▄▄▄█"],
  "4": ["█   █", "▀▀▀▀█", "    █"],
  "5": ["█▀▀▀▀", "▀▀▀▀█", "▄▄▄▄█"],
  "6": ["█▀▀▀▀", "█▀▀▀█", "█▄▄▄█"],
  "7": ["▀▀▀▀█", "   █ ", "  █  "],
  "8": ["█▀▀▀█", "█▀▀▀█", "█▄▄▄█"],
  "9": ["█▀▀▀█", "▀▀▀▀█", "▄▄▄▄█"],
  ":": ["   ", " ▄ ", " ▀ "]
};

const now = new Date();
let hours = now.getHours();
let ampm = "";

if (USE_12_HOUR) {
  ampm = hours >= 12 ? " PM" : " AM";
  hours = hours % 12 || 12;
}

const hh = String(hours).padStart(2, "0");
const mm = String(now.getMinutes()).padStart(2, "0");
const timeStr = `${hh}:${mm}`;

const days = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];
const months = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
const dateStr = `${days[now.getDay()]} ${String(now.getDate()).padStart(2, "0")} ${months[now.getMonth()]} ${now.getFullYear()}${ampm}`;

// Build Medium Widget
const widget = new ListWidget();
widget.backgroundColor = new Color(BG_COLOR);
widget.setPadding(10, 14, 10, 14);
widget.url = `scriptable:///run/${encodeURIComponent(Script.name())}?openEditor=false`;

// Top shell prompt
const header = widget.addText("user@ios:~$ tty-clock -c -C 4");
header.font = new Font("Menlo-Bold", 10);
header.textColor = new Color(HEADER_COLOR);

widget.addSpacer();

// Render the 3-row proportioned ASCII block clock with blue gradient
const clockFont = new Font("Menlo-Bold", 16);
for (let row = 0; row < 3; row++) {
  const rowStack = widget.addStack();
  rowStack.layoutHorizontally();
  rowStack.spacing = 0;
  rowStack.addSpacer();

  const rowColor = new Color(GRADIENT_ROWS[row]);

  for (let i = 0; i < timeStr.length; i++) {
    const ch = timeStr[i];
    const glyphRow = DIGITS[ch][row];
    const part = rowStack.addText(glyphRow + (i < timeStr.length - 1 ? " " : ""));
    part.font = clockFont;
    part.textColor = ch === ":" ? new Color(COLON_COLOR) : rowColor;
  }

  rowStack.addSpacer();
}

widget.addSpacer(8);

// Centered Date Footer
const dateStack = widget.addStack();
dateStack.layoutHorizontally();
dateStack.addSpacer();
const dateText = dateStack.addText(dateStr);
dateText.font = new Font("Menlo-Bold", 11);
dateText.textColor = new Color(DATE_COLOR);
dateStack.addSpacer();

widget.addSpacer();

widget.refreshAfterDate = new Date(Date.now() + 60 * 1000);

if (!config.runsInWidget) {
  await widget.presentMedium();
}

Script.setWidget(widget);
Script.complete();
