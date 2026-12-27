/* ===================== REVIEWS =====================
   TO ADD A NEW REVIEW: copy one line below, paste it on its own line
   inside the brackets, and edit the name and text. Keep the quotes and
   the comma at the end. Newest reviews look best at the top. */
const REVIEWS = [
  { name:"William Randy Q", text:"Great job per usual." },
  { name:"William Randy Q", text:"Great as usual and extremely effective." },
  { name:"Sergio H",        text:"Very kind, respectful and detail oriented. I would like her each time!" },
  { name:"William Randy Q", text:"Always smiling and cheerful while she does an awesome job." },
  { name:"La Rissa F",      text:"I normally clean my own home because I'm not comfortable having strangers in my house. However, I have to say that I truly enjoyed having Desariee clean my home. She has such a sweet, bubbly personality, and she made me feel completely comfortable from the moment she arrived. She was thorough in every room and took the time to ask questions about how I preferred things to be done. Her attention to detail and the special finishing touches she added made the experience even more worthwhile. I highly recommend Desariee to anyone looking for exceptional service, and I will definitely be requesting her again!" },
  { name:"William Randy Q", text:"Great job as always. Please schedule her always." },
  { name:"Annette H",       text:"Lovely young woman. Does a fine job and happily follows request in directions. Kind and respectful. A great fit for us." },
  { name:"Neal B",          text:"Fantastic work ethic. Great job all around." },
  { name:"William Randy Q", text:"Great job, is quick and efficient." },
  { name:"Tracy S",         text:"Desariee was awesome! I will be booking her again. She is very polite and friendly. She worked quickly and thoroughly." },
  { name:"Mary M",          text:"Desariee was fabulous! Went above and beyond! Thank you!" },
  { name:"Jennifer M",      text:"Desariee was a true professional and is an excellent cleaner! She completed everything I wanted her to and did it very well! My house smelled so good when she was done! I am booking her again and I highly recommend her!" },
  { name:"Bria A",          text:"Desariee did an awesome job cleaning my home. She is very quick but thorough, and if she missed something she wanted to know what it was so that she can correct it. I was 100% satisfied with her work. :)" },
  { name:"Aparna Devi N",   text:"Desariee was amazing. She made the house look spotless. She cleaned everything perfectly. She was soft spoken and very flexible with how we want to go about cleaning." },
  { name:"Annette H",       text:"An amazing young, polite woman. She did a thorough job. Was comfortable to talk to. Took suggestions and followed through." },
  { name:"William Randy Q", text:"Would like her to be the one every time, if she is available. Very pleasant while working very hard." },
  { name:"Charlie and Michelle", text:"Desariee was a joy to meet! She has a warm personality; it's easy (not straining in any way) to communicate with her. Her impeccable work reflects her personality, character, and attention to detail. We will be requesting her henceforth!" }
];
(function renderReviews(){
  const grid = document.getElementById('revGrid');
  if(!grid) return;
  grid.innerHTML = REVIEWS.map(function(r){
    return '<div class="rev-card reveal">' +
             '<div class="rev-stars">\u2605\u2605\u2605\u2605\u2605</div>' +
             '<blockquote>' + r.text + '</blockquote>' +
             '<p class="rev-name">\u2014 ' + r.name + '</p>' +
           '</div>';
  }).join('');
  // re-observe newly injected reveal cards
  if (window.IntersectionObserver){
    const io = new IntersectionObserver(function(entries){
      entries.forEach(function(e){ if (e.isIntersecting){ e.target.classList.add('in'); io.unobserve(e.target);} });
    }, { threshold:.12 });
    grid.querySelectorAll('.reveal').forEach(function(el){ io.observe(el); });
  }
})();
