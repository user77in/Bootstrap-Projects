const moveRange = 40;
const images = document.querySelectorAll('.move-img');
console.log(typeof images);


document.addEventListener('mousemove',(event)=>{
  const x = event.clientX / window.innerWidth - 0.5;
  const y = event.clientY / window.innerHeight - 0.5;
  const moveX = -x * moveRange;
  const moveY = -y * moveRange;

  images.forEach(img =>{
    img.style.transform = `translate(${moveX}px, ${moveY}px)`;
  })
  
});