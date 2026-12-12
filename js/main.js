"use strict";
const controls=document.querySelector('.filters');
const caption=document.querySelector('.filter-caption');
const filterButtons=[...document.querySelectorAll('[data-filter]')];
const categoryCards=[...document.querySelectorAll('.category-card')];
controls.hidden=false;caption.hidden=false;
filterButtons.forEach(button=>button.addEventListener('click',()=>{
  const key=button.dataset.filter;
  filterButtons.forEach(item=>item.setAttribute('aria-pressed',String(item===button)));
  categoryCards.forEach(card=>{card.hidden=key!=='all'&&card.dataset.group!==key;});
  caption.textContent=key==='all'?'展示全部七个分类':'当前阅读角度：'+button.textContent;
}));
