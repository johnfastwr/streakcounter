const buttonEl = document.querySelector('button');
let count = Number(localStorage.getItem('streak'))||0;
const countEl = document.querySelector("#streak-count");
const streakImg = document.querySelector('#streak-img');
const clearEl = document.querySelector('.clear-btn');
countEl.textContent = count;
buttonEl.addEventListener('click',()=>{
count++;
localStorage.setItem('streak',String(count));
countEl.textContent = count;
streakImg.classList.add('animate-streak');
setTimeout(()=>{
  streakImg.classList.remove('animate-streak');
},500)
});
clearEl.addEventListener('click',()=>{
  localStorage.removeItem('streak');
  count = 0;
  countEl.textContent = count;
});
