(function injectSectionTitle() {
  var NUM = "01";
  var TITLE = "在此输入章节主标题";
  var SUMMARY = "在此输入本章节导语";

  var FONT = [
    "-apple-system,BlinkMacSystemFont,",
    "'PingFang SC','Helvetica Neue',",
    "Arial,sans-serif"
  ].join("");

  var boxStyle = [
    "box-sizing:border-box",
    "margin:26px 8px 18px 8px",
    "padding:2px 2px 14px 2px",
    "border-bottom:1px solid rgba(128,128,128,0.15)",
    "font-family:" + FONT,
    "line-height:1.6",
    "text-align:left"
  ].join(";");

  var topStyle = [
    "box-sizing:border-box",
    "display:flex",
    "align-items:baseline",
    "justify-content:space-between",
    "margin:0 0 2px 0"
  ].join(";");

  var numStyle = [
    "font-size:44px",
    "line-height:1.2",
    "font-weight:800",
    "letter-spacing:-2px",
    "color:rgba(10,132,255,0.20)"
  ].join(";");

  var markStyle = [
    "font-size:12px",
    "line-height:1.3",
    "font-weight:700",
    "opacity:0.20"
  ].join(";");

  var h2Style = [
    "margin:0",
    "padding:0",
    "font-size:22px",
    "line-height:1.35",
    "font-weight:800",
    "letter-spacing:0",
    "opacity:0.94",
    "font-family:" + FONT
  ].join(";");

  var ruleRowStyle = [
    "box-sizing:border-box",
    "display:flex",
    "align-items:center",
    "margin:10px 0 9px 0"
  ].join(";");

  var blueBarStyle = [
    "width:32px",
    "height:2px",
    "border-radius:1px",
    "background-color:#0A84FF",
    "overflow:hidden"
  ].join(";");

  var grayBarStyle = [
    "flex:1",
    "height:1px",
    "background-color:rgba(128,128,128,0.16)",
    "overflow:hidden"
  ].join(";");

  var summaryStyle = [
    "margin:0",
    "padding:0",
    "font-size:13px",
    "line-height:1.74",
    "letter-spacing:0.25px",
    "opacity:0.62",
    "text-align:justify",
    "font-family:" + FONT
  ].join(";");

  var htmlString = [
    '<p><br></p>',
    '<section style="' + boxStyle + '">',
    '<section style="' + topStyle + '">',
    '<span style="' + numStyle + '">',
    NUM,
    '</span>',
    '<span style="' + markStyle + '">//</span>',
    '</section>',
    '<h2 style="' + h2Style + '">',
    TITLE,
    '</h2>',
    '<section style="' + ruleRowStyle + '">',
    '<section style="' + blueBarStyle + '">',
    '</section>',
    '<section style="' + grayBarStyle + '">',
    '</section>',
    '</section>',
    '<p style="' + summaryStyle + '">',
    SUMMARY,
    '</p>',
    '</section>'
  ].join("");

  function copyRichHtml() {
    var plainText = NUM + " " + TITLE + "\n" + SUMMARY;
    if (navigator.clipboard && window.ClipboardItem) {
      var htmlBlob = new Blob(
        [htmlString],
        { type: "text/html" }
      );
      var textBlob = new Blob(
        [plainText],
        { type: "text/plain" }
      );
      return navigator.clipboard.write([
        new ClipboardItem({
          "text/html": htmlBlob,
          "text/plain": textBlob
        })
      ]);
    }
    return navigator.clipboard.writeText(plainText);
  }

  function bindClickFallback() {
    console.log(
      "%c[待授权] 请点击页面空白处复制",
      "color:#ff9500;font-weight:bold;"
    );
    function onDocClick() {
      document.removeEventListener(
        "click",
        onDocClick
      );
      copyRichHtml().then(function () {
        console.log(
          "%c[已复制] 请到正文粘贴",
          "color:#30d158;font-weight:bold;"
        );
      }).catch(function (err) {
        console.error("复制失败:", err);
      });
    }
    document.addEventListener(
      "click",
      onDocClick,
      { once: true }
    );
  }

  copyRichHtml().then(function () {
    console.log(
      "%c[已复制] 请到公众号正文粘贴",
      "color:#30d158;font-weight:bold;"
    );
  }).catch(bindClickFallback);
})();
