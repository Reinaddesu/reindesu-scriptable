// Variables used by Scriptable.
// These must be at the very top of the file. Do not edit.
// icon-color: orange; icon-glyph: sf:wand.and.stars;
let widget = new ListWidget();
widget.addText("ギターの練習をしてきなさい。");

if (config.runsInAccessoryWidget) {
  Script.setWidget(widget);
} else {
  widget.presentAccessoryInline();
}
Script.complete();
