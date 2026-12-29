const $ = (s, root=document) => root.querySelector(s);
const $$ = (s, root=document) => [...root.querySelectorAll(s)];
$("#today").textContent = new Intl.DateTimeFormat("ta-IN",{dateStyle:"full"}).format(new Date());
$("#year").textContent = new Date().getFullYear();

$("#menuBtn").addEventListener("click",()=>$("#navLinks").classList.toggle("open"));
$$(".nav-links a").forEach(a=>a.addEventListener("click",()=>$("#navLinks").classList.remove("open")));
$("#themeToggle").addEventListener("click",()=>document.body.classList.toggle("dark"));
$("#searchToggle").addEventListener("click",()=>$("#searchPanel").classList.toggle("show"));
$("#siteSearch").addEventListener("input",e=>{
  const q=e.target.value.trim().toLocaleLowerCase();
  $$(".article").forEach(card=>card.hidden=!!q&&!card.innerText.toLocaleLowerCase().includes(q));
  $$(".archive-entry").forEach(card=>card.hidden=!!q&&!card.innerText.toLocaleLowerCase().includes(q));
});

let activeFilter="all";
function filterArticles(){
  const q=$("#articleSearch").value.trim().toLocaleLowerCase();
  let count=0;
  $$(".article").forEach(card=>{
    const category=activeFilter==="all"||card.dataset.category===activeFilter;
    const match=!q||(card.dataset.search+" "+card.innerText).toLocaleLowerCase().includes(q);
    card.hidden=!(category&&match); if(!card.hidden) count++;
  });
  $("#noResults").hidden=count>0;
}
$("#filters").addEventListener("click",e=>{
  const btn=e.target.closest("button[data-filter]"); if(!btn)return;
  $$("#filters button").forEach(b=>b.classList.remove("selected"));
  btn.classList.add("selected"); activeFilter=btn.dataset.filter; filterArticles();
});
$("#articleSearch").addEventListener("input",filterArticles);

function filterArchive(){
  const decade=$("#decade").value,region=$("#region").value,type=$("#docType").value;
  $$(".archive-entry").forEach(card=>{
    card.hidden=!( (decade==="all"||card.dataset.decade===decade) &&
      (region==="all"||card.dataset.region===region) &&
      (type==="all"||card.dataset.type===type) );
  });
}
["#decade","#region","#docType"].forEach(id=>$(id).addEventListener("change",filterArchive));

// Demo-only form: connect a mailing-list provider or backend before collecting subscribers.
$("#subscribeForm").addEventListener("submit",e=>{
  e.preventDefault();
  $("#subscribeMessage").textContent="நன்றி! இது மாதிரி பதிவு மட்டுமே. உண்மையான சந்தாவிற்கு மின்னஞ்சல் சேவையை இணைக்கவும்.";
  e.target.reset();
});
