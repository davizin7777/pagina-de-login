const container = document.querySelector(".particles");

for(let i=0;i<45;i++){

let p=document.createElement("span");

p.classList.add("particula");

let size=Math.random()*6+2;

p.style.width=size+"px";
p.style.height=size+"px";

p.style.left=Math.random()*100+"%";

p.style.animationDuration=(Math.random()*10+8)+"s";

p.style.animationDelay=Math.random()*5+"s";

container.appendChild(p);

}
