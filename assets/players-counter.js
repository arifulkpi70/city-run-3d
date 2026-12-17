"use strict";
/* ---------- খেলোয়াড় কাউন্টার (আলাদা ফাইল) ----------
   এই ফাইলটা গেমের মূল কোড থেকে আলাদা রাখা হয়েছে, যাতে ভবিষ্যতে
   গেমের আপডেট দিলেও কাউন্টারের হিসাব বদলায় না বা রিসেট হয় না।
   Abacus কাউন্টার: namespace "akash-kushtia-city-run", key "players" —
   এই দুটো সবসময় একই থাকবে।
   প্রতিটা নতুন ব্রাউজার প্রথমবার খুললে কাউন্ট একবারই বাড়ে
   (localStorage-এ পতাকা থাকে), একই ব্রাউজার বারবার খুললে বাড়ে না।
   কাউন্টার লোড না হলে লাইনটা শুধু দেখাবে না — গেম আটকাবে না। */
(function () {
  /* ফোন / ট্যাবলেট ব্লক করা ভিজিটর কাউন্টে যোগ হবে না —
     গেম শুধু ল্যাপটপ / পিসিতে, ব্লক স্ক্রিন দেখলেই ফিরে যাবে। */
  if (window.__isPhoneBlocked && window.__isPhoneBlocked()) return;
  var el = document.getElementById("playerCount");
  if (!el) return;
  var FLAG = "cityRun3d.playerCounted";
  var counted = false;
  try { counted = !!localStorage.getItem(FLAG); } catch (e) { counted = false; }
  var url = "https://abacus.jasoncameron.dev/" + (counted ? "get" : "hit") + "/akash-kushtia-city-run/players";
  fetch(url).then(function (r) { return r.json(); }).then(function (d) {
    if (d && typeof d.value === "number") {
      if (!counted) { try { localStorage.setItem(FLAG, "1"); } catch (e) {} }
      var BN = "০১২৩৪৫৬৭৮৯";
      var txt = String(d.value).replace(/[0-9]/g, function (ch) { return BN[+ch]; });
      el.textContent = "এ পর্যন্ত " + txt + " জন খেলেছে";
      el.style.display = "block";
    }
  }).catch(function () { /* কাউন্টার না এলে কিছুই দেখাবে না */ });
})();
