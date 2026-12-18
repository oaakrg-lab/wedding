"use strict";
const date = Date.parse("2027-07-15T14:00:00+03:00");
const paths = [
  [106,"M53 1 Q104 1 104 58 Q104 116 53 116 Q2 116 2 58 Q2 1 53 1 M48 3 C22 3 17 26 17 57 C17 91 30 114 58 114 C82 114 89 92 89 61 C89 26 76 3 48 3Z"],
  [36,"M1 18L19 3 33 1V114L18 116V7L3 20Z"],
  [86,"M3 17 C16 -8 81 -6 81 34 Q81 78 11 111H67V101L82 99V114L67 116V113H1V111Q66 85 66 35C66 -1 21 -10 6 22Z"],
  [100,"M10 3V17L25 15V5H81L20 49V51Q82 42 82 81C82 120 18 123 6 96L1 104C20 125 97 120 97 80Q97 44 26 48L89 4V3Z"],
  [89,"M58 0L71 6Q55 53 9 86H71V44L85 42V86H89V89H85V116H71V89H1V86Q45 57 58 0Z"],
  [99,"M21 4H70L82 1V16L67 18V6H23L17 45Q97 32 97 79C97 118 36 128 2 104L5 97C31 125 80 114 80 79Q80 37 14 48Z"],
  [105,"M1 56Q2 1 53 1 Q81 1 97 13L93 20Q73 -5 40 6Q16 14 16 54Q46 34 79 48C112 61 113 115 56 116Q1 117 1 56M16 59C16 96 31 114 56 114C100 114 101 44 52 45Q34 45 16 59Z"],
  [94,"M3 3H92L40 116H24L86 6H18V18L3 20V3M20 78H69V81H20Z"],
  [105,"M52 1C-5 1 -5 48 31 55C-13 66 -10 116 52 116C118 116 116 63 74 55C110 46 112 1 52 1M52 3C93 3 93 54 52 54C12 54 12 3 52 3M52 56C98 56 98 114 52 114C6 114 6 56 52 56"],
  [105,"M103 61Q102 116 51 116 Q21 116 7 104L11 96Q22 121 63 112Q88 105 88 62Q58 82 25 69C-8 56 -9 1 48 1Q103 0 103 61M88 57C88 20 73 3 48 3C4 3 3 72 52 72Q70 72 88 57Z"]
];
function ending(n,forms){
  if(n%100>10&&n%100<20)return forms[2];
  return forms[n%10===1?0:n%10>=2&&n%10<=4?1:2];
}
function remaining(){return Math.max(0,Math.ceil((date-Date.now())/60000))}
const labels=[["день","дня","дней"],["час","часа","часов"],["минута","минуты","минут"]];

function updateCountdown() {
  const box = document.getElementById("countdown");
  const minutes = remaining();
  if (minutes === 0) {
    const greeting = document.createElement("p");
    greeting.className = "arrived";
    greeting.textContent = "С любовью, Александр и Дарья";
    box.replaceChildren(greeting);
    return;
  }
  const numbers = [Math.floor(minutes/1440),Math.floor(minutes/60)%24,minutes%60];
  box.querySelectorAll(".remaining").forEach((item,i) => {
    const value = numbers[i];
    const digits = String(value).padStart(2,"0").split("").map(n => {
      const [width,path] = paths[Number(n)];
      return '<svg style="width:'+width/116+'em" viewBox="0 0 '+width+' 117" height="1em" aria-hidden="true"><path d="'+path+'" fill="currentColor" fill-rule="evenodd"/></svg>';
    });
    item.querySelector(".digits").innerHTML = '<span class="screen-reader">'+value+' </span>'+digits.join("");
    item.lastElementChild.textContent = ending(value,labels[i]);
  });
  box.firstElementChild.style.visibility = "visible";
}
function configureForm(raw) {
  if (!raw) return;
  let url;
  try { url = new URL(raw); } catch { return; }
  if (url.protocol !== "https:" || !["forms.yandex.ru","forms.yandex.com","forms.360.yandex.ru"].includes(url.hostname) || url.pathname === "/" || url.username || url.password) return;
  const link = document.getElementById("open-form");
  link.href = url.href;
  link.hidden = false;
  document.getElementById("preview").hidden = true;
  document.getElementById("later").hidden = true;
}
configureForm(window.WEDDING_FORM_URL);
updateCountdown();
setInterval(updateCountdown,5000);
document.addEventListener("visibilitychange",updateCountdown);
