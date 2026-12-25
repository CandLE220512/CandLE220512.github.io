(() => {
  const menu=document.querySelector(".language");
  const quick=document.querySelector(".mobile-toc");
  const headings=[...document.querySelectorAll("article section[id]")];
  const links=[...document.querySelectorAll(".toc li a")];
  const choices=menu.querySelectorAll("a");
  function selected(id){
    if(!id||!headings.some(h=>h.id===id))return;
    for(const link of links){
      if(link.hash==="#"+id)link.setAttribute("aria-current","location");
      else link.removeAttribute("aria-current");
    }
    if(!document.body.classList.contains("common")) for(const a of choices)a.hash=id;
  }
  if(headings.length){
    function update(){
      if(menu.open)return;
      const edge=document.querySelector("header").getBoundingClientRect().bottom+65;
      const visible=headings.filter(h=>h.getBoundingClientRect().top<=edge).at(-1);
      if(visible)selected(visible.id);
      else {
        links.forEach(a=>a.removeAttribute("aria-current"));
        choices.forEach(a=>a.hash="");
      }
    }
    selected(location.hash.slice(1));
    addEventListener("scroll",update,{passive:true});
    addEventListener("pageshow",update);
    quick.addEventListener("click",e=>{if(e.target.closest("a"))quick.open=false;});
  }
  document.addEventListener("click",e=>{if(!menu.contains(e.target))menu.open=false;});
  document.addEventListener("keydown",e=>{
    if(e.key==="Escape"){
      const opened=menu.open?menu:quick;
      if(opened?.open){opened.open=false;opened.querySelector("summary").focus();}
    }
  });
})();
