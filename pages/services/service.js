lucide.createIcons();

// side menu click
const menuItems = document.querySelectorAll('#serviceMenu li');

menuItems.forEach(li=>{
  li.addEventListener('click',()=>{
    menuItems.forEach(a=>a.classList.remove('active'));
    li.classList.add('active');
  });
});

// FAQ Toggle
document.querySelectorAll('.faq-q').forEach(q=>{
  q.addEventListener('click',()=>{
    let ans = q.nextElementSibling;
    let btn = q.querySelector('.toggle-btn');

    if(ans.style.display=="block"){
      ans.style.display="none";
      btn.textContent="+";
    }else{
      ans.style.display="block";
      btn.textContent="-";
    }
  });
});
