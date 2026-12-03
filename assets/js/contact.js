(function () {
  var f = document.getElementById("bookform");
  if (!f) return;
  var msg = document.getElementById("bookmsg");
  var TO = String.fromCharCode(106,117,100,105,116,104,46,115,105,108,118,101,114) + String.fromCharCode(64) + String.fromCharCode(99,111,111,108,108,97,119,121,101,114,99,111,110,115,117,108,116,105,110,103,46,97,105);
  var MAX = 1500;
  f.addEventListener("submit", function (e) {
    e.preventDefault();
    var req = f.querySelectorAll("[required]"), missing = null;
    for (var i = 0; i < req.length; i++) {
      if (!req[i].value.trim()) { missing = req[i]; break; }
    }
    if (missing) {
      msg.textContent = "Please fill in the required field: " + f.querySelector('label[for="' + missing.id + '"]').textContent.split("(")[0].trim() + ".";
      missing.focus();
      return;
    }
    function v(id) { return document.getElementById(id).value.trim(); }
    var lines = [
      "Name: " + v("f-name"),
      "Title: " + v("f-title"),
      "Company: " + v("f-company"),
      "Company size (employees and/or annual revenue): " + v("f-size"),
      "Email: " + v("f-email"),
      "Phone: " + v("f-phone"),
      "Preferred days for a call: " + v("f-days"),
      "Preferred time of day and time zone: " + v("f-time"),
      "",
      "Agrees to receive news, updates and marketing emails (may opt out at any time): " + (document.getElementById("f-news").checked ? "Yes" : "No"),
      "Newsletter signup, I agree (may opt out at any time): " + (document.getElementById("f-letter").checked ? "Yes" : "No"),
      "",
      "Summary of the matter:",
      v("f-summary")
    ];
    lines.push("", "Privacy notice: I have read https://coollawyerconsulting.ai/privacy-policy.html");
    var body = lines.join("\n");
    var subject = "Introductory call request: " + v("f-company");
    var short = body;
    var long = body.length > MAX;
    if (long) {
      short = lines.slice(0, 10).join("\n") + "\n" + v("f-summary").slice(0, 600) + "\n[Summary continues. Full text pasted below or attached.]";
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(body).catch(function () {});
      }
    }
    window.location.href = "mailto:" + TO + "?subject=" + encodeURIComponent(subject) + "&body=" + encodeURIComponent(short);
    msg.textContent = long
      ? "Your email program should open with your details. Your summary is long, so we copied the full message to your clipboard. Paste it into the email before you send."
      : "Your email program should open with your message ready to send. If nothing opens, write to " + TO + " and include the same details.";
  });
})();

(function () {
  var f = document.getElementById("newsform");
  if (!f) return;
  var msg = document.getElementById("newsmsg");
  var TO = String.fromCharCode(106,117,100,105,116,104,46,115,105,108,118,101,114) + String.fromCharCode(64) + String.fromCharCode(99,111,111,108,108,97,119,121,101,114,99,111,110,115,117,108,116,105,110,103,46,97,105);
  f.addEventListener("submit", function (e) {
    e.preventDefault();
    var em = document.getElementById("n-email").value.trim();
    if (!em || em.indexOf("@") < 1) { msg.textContent = "Please enter your email address."; document.getElementById("n-email").focus(); return; }
    if (!document.getElementById("n-agree").checked) { msg.textContent = "Please check the box to agree to receive the newsletter."; return; }
    var body = ["Newsletter signup", "Email: " + em, "Name: " + document.getElementById("n-name").value.trim(),
      "Agreed to receive the newsletter and news emails (may opt out at any time): Yes",
      "Date: " + new Date().toISOString().slice(0, 10), "Source: " + location.href,
      "Privacy notice: I have read https://coollawyerconsulting.ai/privacy-policy.html"].join("\n");
    msg.textContent = "Opening your email program. Please review and send the message.";
    window.location.href = "mailto:" + TO + "?subject=" + encodeURIComponent("Newsletter signup") + "&body=" + encodeURIComponent(body);
  });
})();
