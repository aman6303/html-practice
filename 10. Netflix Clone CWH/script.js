// Basic row drag-to-scroll and keyboard accessibility
document.addEventListener('DOMContentLoaded', ()=>{
  const rows = document.querySelectorAll('[data-row]');

  rows.forEach(row => {
    let isDown = false;
    let startX;
    let scrollLeft;

    row.addEventListener('mousedown', (e)=>{
      isDown = true;
      row.classList.add('active');
      startX = e.pageX - row.offsetLeft;
      scrollLeft = row.scrollLeft;
      e.preventDefault();
    });
    row.addEventListener('mouseleave', ()=>{isDown=false;row.classList.remove('active')});
    row.addEventListener('mouseup', ()=>{isDown=false;row.classList.remove('active')});
    row.addEventListener('mousemove', (e)=>{
      if(!isDown) return;
      const x = e.pageX - row.offsetLeft;
      const walk = (x - startX) * 1.5;
      row.scrollLeft = scrollLeft - walk;
    });

    // touch support
    let touchStartX = 0; let touchStartScroll = 0;
    row.addEventListener('touchstart', (e)=>{
      touchStartX = e.touches[0].pageX;
      touchStartScroll = row.scrollLeft;
    }, {passive:true});
    row.addEventListener('touchmove', (e)=>{
      const x = e.touches[0].pageX;
      const dx = x - touchStartX;
      row.scrollLeft = touchStartScroll - dx;
    }, {passive:true});

    // keyboard accessibility: left/right arrows
    row.setAttribute('tabindex', '0');
    row.addEventListener('keydown', (e)=>{
      if(e.key === 'ArrowRight'){
        row.scrollBy({left: 300, behavior: 'smooth'});
      } else if(e.key === 'ArrowLeft'){
        row.scrollBy({left: -300, behavior: 'smooth'});
      }
    });
  });
});
