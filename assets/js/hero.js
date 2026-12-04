/* First-visit intro for the home page title. Plays on every visit, skipped for reduced motion.
   Add #intro to the address to watch it again. */
(function () {
  var root = document.documentElement;
  if (!root.classList.contains("intro-on")) return;
  var brand = document.querySelector(".brandmark");
  if (!brand) { root.classList.remove("intro-on"); return; }
  var c1 = document.getElementById("c1"), word1 = document.getElementById("word1"),
      c2 = document.getElementById("c2"), c2s = document.getElementById("c2s"),
      word2 = document.getElementById("word2"),
      tagline = document.querySelector(".introhero .tagline"),
      rest = document.querySelector(".introhero .intro-rest");

  var HOOK = "-0.34em";
  var K = 4 / 9; // speed-up: every duration is multiplied by this (two rounds of 1/3 faster)
  var anims = [];
  var track = function (a) { anims.push(a); return a; };
  var finish = function () {
    tagline.classList.add("is-visible"); rest.classList.add("is-visible");
    setTimeout(function () { root.classList.remove("intro-on"); }, 1200 * K);
  };
  // Safety net: never leave the page hidden if something goes wrong
  var safety = setTimeout(function () { anims.forEach(function (a) { a.cancel(); });
    [c1, word1, c2, word2].forEach(function (e) { e.style.opacity = "1"; e.style.transform = ""; });
    finish(); }, 20000);

  function drop(el, from, to, duration) {
    return track(el.animate([
      { transform: from + " scale(0.97, 1.05)", offset: 0, easing: "cubic-bezier(0.5, 0, 0.9, 0.55)" },
      { transform: "translateY(" + to + ") scale(1, 1)", offset: 0.72 },
      { transform: "translateY(" + to + ") scale(1.055, 0.87)", offset: 0.83 },
      { transform: "translateY(calc(" + to + " - 2px)) scale(0.99, 1.02)", offset: 0.93 },
      { transform: "translateY(" + to + ") scale(1, 1)", offset: 1 }
    ], { duration: duration * K, easing: "linear", fill: "forwards" }));
  }
  function spin(el, turns, duration, ease) {
    return track(el.animate([{ rotate: "y 0deg" }, { rotate: "y " + (turns * 360) + "deg" }],
      { duration: duration * K, easing: ease || "cubic-bezier(0.3, 0.7, 0.4, 1)", fill: "forwards" }));
  }
  function hangSwing(duration) {
    return track(c2.animate([
      { transform: "translateY(calc(-65vh + " + HOOK + ")) scale(0.97, 1.05)", offset: 0, easing: "cubic-bezier(0.5, 0, 0.9, 0.55)" },
      { transform: "translateY(" + HOOK + ") scale(1, 1)", offset: 0.72 },
      { transform: "translateY(" + HOOK + ")" }
    ], { duration: duration * K, easing: "linear", fill: "forwards" }));
  }
  // Slips a little, then lets go
  function slip(duration) {
    return track(c2.animate([
      { transform: "translateY(" + HOOK + ")", offset: 0 },
      { transform: "translateY(calc(" + HOOK + " + 0.05em))", offset: 0.35 },
      { transform: "translateY(calc(" + HOOK + " + 0.02em))", offset: 0.55 },
      { transform: "translateY(calc(" + HOOK + " + 0.08em))", offset: 1 }
    ], { duration: duration * K, easing: "ease-in-out", fill: "forwards" }));
  }
  function letGo(duration) {
    return track(c2.animate([
      { transform: "translateY(" + HOOK + ")", offset: 0, easing: "cubic-bezier(0.55, 0.05, 0.9, 0.6)" },
      { transform: "translateY(0px) scale(1, 1)", offset: 0.78 },
      { transform: "translateY(0px) scale(1.04, 0.93)", offset: 0.89 },
      { transform: "translateY(0px) scale(1, 1)", offset: 1 }
    ], { duration: duration * K, easing: "ease-out", fill: "forwards" }));
  }

  async function run() {
    [c1, word1, c2, word2].forEach(function (e) { e.style.opacity = "0"; });
    c1.style.transform = "translateY(-65vh)";
    word1.style.transform = "translateY(-65vh)";
    c2.style.transform = "translateY(calc(-65vh + " + HOOK + "))";
    word2.style.transform = "translateY(-75vh)";

    // 1. Both Cs drop together, hooked, and spin eight times: very fast at first, slowing to a stop
    c1.style.opacity = "1"; c2.style.opacity = "1";
    var SLOW = "cubic-bezier(0.06, 0.7, 0.15, 1)";
    var d1 = drop(c1, "translateY(-65vh)", "0px", 1200), h = hangSwing(1200);
    var s1 = spin(c1, 8, 5200, SLOW), s2 = spin(c2s, 8, 5200, SLOW);
    await Promise.all([d1.finished, h.finished, s1.finished, s2.finished]);

    // 2. "oollawyer" drops while the second C slips, loses its grip and falls to line 2
    word1.style.opacity = "1";
    var w1 = drop(word1, "translateY(-65vh)", "0px", 1100);
    var fall = letGo(650), turn = spin(c2s, 2, 1900);
    await Promise.all([w1.finished, fall.finished, turn.finished]);

    // 3. "onsulting" drops in, then the tagline and the rest of the hero
    word2.style.opacity = "1";
    await drop(word2, "translateY(-75vh)", "0px", 900).finished;
    clearTimeout(safety);
    finish();
  }
  var skipBtn = document.createElement("button");
  skipBtn.type = "button"; skipBtn.className = "intro-skip"; skipBtn.textContent = "Skip animation";
  skipBtn.addEventListener("click", function () {
    clearTimeout(safety); anims.forEach(function (a) { try { a.cancel(); } catch (e) {} });
    [c1, word1, c2, word2].forEach(function (e) { e.style.opacity = "1"; e.style.transform = ""; });
    skipBtn.remove(); finish();
  });
  document.querySelector(".introhero").appendChild(skipBtn);
  var go = function () { run().catch(function () { clearTimeout(safety); anims.forEach(function (a) { a.cancel(); }); [c1, word1, c2, word2].forEach(function (e) { e.style.opacity = "1"; e.style.transform = ""; }); finish(); }); };
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(go); else go();
})();

;(function(){var f=document.querySelector('.flow');if(!f)return;document.querySelectorAll('.pills a[data-hl]').forEach(function(a){a.addEventListener('click',function(e){e.preventDefault();f.setAttribute('data-hl',a.getAttribute('data-hl'));var t=document.getElementById('fit');if(t)t.scrollIntoView({behavior:'smooth',block:'start'})})})})();
