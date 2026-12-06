const PRODUCTS=[
{id:"torta",name:"Torta de Chocolate",price:65000,img:"../img/productos/torta-chocolate.svg"},
{id:"pan",name:"Pan Artesanal",price:8000,img:"../img/productos/pan-artesanal.svg"},
{id:"croissant",name:"Croissant",price:6500,img:"../img/productos/croissant.svg"},
{id:"galletas",name:"Galletas",price:12000,img:"../img/productos/galletas.svg"},
{id:"postre",name:"Postre Especial",price:18000,img:"../img/productos/postre.svg"}];
function getCart(){return JSON.parse(localStorage.getItem("laExcelenciaCart")||"[]")}
function saveCart(c){localStorage.setItem("laExcelenciaCart",JSON.stringify(c));updateCartBadge()}
function money(n){return new Intl.NumberFormat("es-CO",{style:"currency",currency:"COP",maximumFractionDigits:0}).format(n)}
function addToCart(id){const p=PRODUCTS.find(x=>x.id===id);if(!p)return;const c=getCart(),i=c.find(x=>x.id===id);i?i.qty++:c.push({...p,qty:1});saveCart(c);alert(p.name+" fue agregado al carrito.")}
function updateCartBadge(){const n=getCart().reduce((s,x)=>s+x.qty,0);document.querySelectorAll("[data-cart-count]").forEach(e=>e.textContent=n)}
function renderCart(){const b=document.querySelector("#cart-list"),t=document.querySelector("#cart-total");if(!b||!t)return;const c=getCart();if(!c.length){b.innerHTML='<div class="notice">Tu carrito está vacío. Explora nuestros productos para realizar un pedido.</div>';t.textContent=money(0);return}b.innerHTML=c.map(x=>`<div class="cart-item"><img src="${x.img}" alt="${x.name}"><div><strong>${x.name}</strong><div class="muted">${money(x.price)} por unidad</div><div class="qty"><button onclick="changeQty('${x.id}',-1)">−</button><span>${x.qty}</span><button onclick="changeQty('${x.id}',1)">+</button></div></div><div class="remove"><strong>${money(x.price*x.qty)}</strong><br><button class="btn secondary" onclick="removeItem('${x.id}')">Eliminar</button></div></div>`).join("");t.textContent=money(c.reduce((s,x)=>s+x.price*x.qty,0))}
function changeQty(id,d){const c=getCart(),i=c.find(x=>x.id===id);if(!i)return;i.qty+=d;saveCart(c.filter(x=>x.qty>0));renderCart()}
function removeItem(id){saveCart(getCart().filter(x=>x.id!==id));renderCart()}
document.addEventListener("DOMContentLoaded",()=>{updateCartBadge();renderCart();document.querySelectorAll("[data-product]").forEach(b=>b.addEventListener("click",()=>addToCart(b.dataset.product)));document.querySelectorAll("[data-demo-form]").forEach(f=>f.addEventListener("submit",e=>{e.preventDefault();alert("Información enviada correctamente. Esta es una maqueta frontend.");f.reset()}))});
