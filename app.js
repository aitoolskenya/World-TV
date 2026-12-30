const starterChannels = [
  {name:"Add your first channel",country:"Your country",category:"Other",url:"",placeholder:true}
];
let channels = JSON.parse(localStorage.getItem("worldtv_channels") || "null") || starterChannels;
let activeFilter = "All";
const grid = document.getElementById("channels");
const search = document.getElementById("search");
const count = document.getElementById("count");
const dialog = document.getElementById("addDialog");

function render(){
  const term = search.value.trim().toLowerCase();
  const shown = channels.filter(c => (activeFilter==="All" || c.category===activeFilter) &&
    (`${c.name} ${c.country} ${c.category}`).toLowerCase().includes(term));
  count.textContent = `${shown.length} channel${shown.length===1?"":"s"}`;
  grid.innerHTML = "";
  if(!shown.length){grid.innerHTML='<div class="empty">No channels found. Try another search or add a channel.</div>';return;}
  shown.forEach(c=>{
    const card=document.createElement("article");card.className="channel";
    const top=document.createElement("div");top.className="channel-top";
    const logo=document.createElement("div");logo.className="channel-logo";logo.textContent=c.name.slice(0,1).toUpperCase();
    const info=document.createElement("div");
    const h=document.createElement("h3");h.textContent=c.name;
    const m=document.createElement("div");m.className="meta";m.textContent=c.country;
    info.append(h,m);top.append(logo,info);card.append(top);
    const tag=document.createElement("span");tag.className="tag";tag.textContent=c.category;card.append(tag);
    if(c.url){const a=document.createElement("a");a.className="watch";a.href=c.url;a.target="_blank";a.rel="noopener noreferrer";a.textContent="Watch on official site ↗";card.append(a);}
    else {const note=document.createElement("div");note.className="meta";note.style.marginTop="14px";note.textContent="Your directory is ready. Add an authorized channel link.";card.append(note);}
    grid.append(card);
  });
}
document.getElementById("filters").addEventListener("click",e=>{
  const b=e.target.closest("button[data-filter]");if(!b)return;
  activeFilter=b.dataset.filter;
  document.querySelectorAll(".chip").forEach(x=>x.classList.toggle("active",x===b));render();
});
search.addEventListener("input",render);
document.getElementById("addOpen").addEventListener("click",()=>dialog.showModal());
document.getElementById("closeDialog").addEventListener("click",()=>dialog.close());
document.getElementById("addForm").addEventListener("submit",e=>{
  e.preventDefault();const f=new FormData(e.currentTarget);
  const url=String(f.get("url")).trim();
  if(!/^https?:\\/\\//i.test(url)){alert("Please enter a valid https:// or http:// URL.");return;}
  channels=channels.filter(c=>!c.placeholder);
  channels.push({name:String(f.get("name")).trim(),country:String(f.get("country")).trim(),category:String(f.get("category")),url});
  localStorage.setItem("worldtv_channels",JSON.stringify(channels));
  e.currentTarget.reset();dialog.close();activeFilter="All";
  document.querySelectorAll(".chip").forEach(x=>x.classList.toggle("active",x.dataset.filter==="All"));render();
});
render();
if("serviceWorker" in navigator){window.addEventListener("load",()=>navigator.serviceWorker.register("./sw.js").catch(()=>{}));}
