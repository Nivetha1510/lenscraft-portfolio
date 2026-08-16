document.addEventListener('DOMContentLoaded',()=>{
  const current=document.body.dataset.current;
  document.querySelectorAll('[data-page]').forEach(a=>{if(a.dataset.page===current)a.classList.add('active')});

  const CATEGORY_IMAGES={
    wedding:[
      ['pos1/1','pos3/1','pos5/1','pos7/1','pos2/1','pos4/1','pos6/1'],
      ['pos1/10','pos3/10','pos5/5','pos7/10','pos2/9','pos4/5','pos6/5'],
      ['pos1/11','pos3/11','pos5/6','pos7/11','pos2/10','pos4/6','pos6/6'],
      ['pos1/12','pos3/12','pos5/1','pos7/1','pos2/11','pos4/11','pos6/7']
    ],
    portraits:[
      ['pos1/13','pos3/13','pos5/7','pos7/12','pos2/12','pos4/8','pos6/8'],
      ['pos1/14','pos3/14','pos5/8','pos7/13','pos2/13','pos4/9','pos6/9'],
      ['pos1/15','pos3/15','pos5/10','pos7/14','pos2/14','pos4/10','pos6/10'],
      ['pos1/16','pos3/16','pos5/13','pos7/15','pos2/15','pos4/8','pos6/13']
    ],
    fashion:[
      ['pos1/4','pos3/4','pos5/11','pos7/17','pos2/3','pos6/9','pos7/16'],
      ['pos1/17','pos3/2','pos5/9','pos7/2','pos2/16','pos6/10','pos7/3'],
      ['pos1/2','pos3/3','pos5/7','pos7/4','pos2/3','pos6/9','pos7/17'],
      ['pos1/3','pos3/17','pos5/11','pos7/16','pos2/16','pos6/10','pos7/3']
    ],
    travel:[
      ['pos1/5','pos3/6','pos5/2','pos7/5','pos2/5','pos4/5','pos6/3'],
      ['pos1/6','pos3/7','pos5/3','pos7/7','pos2/6','pos4/2','pos6/4'],
      ['pos1/8','pos3/18','pos5/12','pos7/8','pos2/7','pos4/4','pos6/12'],
      ['pos1/18','pos3/5','pos5/6','pos7/5','pos2/4','pos4/3','pos6/3']
    ],
    nature:[
      ['pos1/5','pos3/5','pos5/4','pos7/9','pos2/4','pos4/12','pos6/3'],
      ['pos1/6','pos3/6','pos5/2','pos7/5','pos2/5','pos4/13','pos6/4'],
      ['pos1/8','pos3/7','pos5/3','pos7/7','pos2/6','pos4/2','pos6/12'],
      ['pos1/9','pos3/8','pos5/12','pos7/8','pos2/7','pos4/3','pos6/2']
    ]
  };
  const ALL_IMAGES=['pos1/18','pos3/18','pos5/13','pos7/18','pos2/17','pos4/13','pos6/13'];
  const grid=document.getElementById('portfolioGrid');
  const lightbox=document.getElementById('lightbox');

  const openLightbox=(src)=>{if(!lightbox)return;lightbox.querySelector('img').src=src;lightbox.classList.add('show');lightbox.setAttribute('aria-hidden','false')};
  const makeItem=(ref,key,i)=>{
    const [pos,n]=ref.split('/');
    const item=document.createElement('figure'); item.className='gallery-item';
    const img=document.createElement('img'); img.src=`assets/portfolio/${pos}/${n}.jpg`; img.alt=`${key} photography ${i+1}`; img.loading='lazy';
    item.appendChild(img); item.addEventListener('click',()=>openLightbox(img.src)); return item;
  };
  const render=(key)=>{
    if(!grid)return; grid.innerHTML='';
    const bands=key==='all'?[ALL_IMAGES]:CATEGORY_IMAGES[key];
    bands.forEach((refs,b)=>{
      const band=document.createElement('section'); band.className='portfolio-band';
      const side=document.createElement('div'); side.className='band-side';
      const main=document.createElement('div'); main.className='band-main';
      const accent=document.createElement('div'); accent.className='band-accent';
      const gallery=document.createElement('div'); gallery.className='band-grid';
      refs.forEach((ref,i)=>gallery.appendChild(makeItem(ref,key,b*7+i)));
      main.append(accent,gallery); band.append(side,main); grid.appendChild(band);
    });
  };
  if(grid){
    render('all');
    document.querySelectorAll('.filter-btn').forEach(btn=>btn.addEventListener('click',()=>{
      document.querySelectorAll('.filter-btn').forEach(b=>b.classList.remove('active'));
      btn.classList.add('active'); render(btn.dataset.filter);
    }));
  }
  if(lightbox){
    const close=()=>{lightbox.classList.remove('show');lightbox.setAttribute('aria-hidden','true')};
    lightbox.querySelector('.lightbox-close').addEventListener('click',close);
    lightbox.addEventListener('click',e=>{if(e.target===lightbox)close()});
  }

  (()=>{
    const signInEl=document.getElementById('signInModal'),paymentEl=document.getElementById('paymentModal');
    if(!signInEl||!paymentEl||!window.bootstrap)return;
    const signInModal=new bootstrap.Modal(signInEl),paymentModal=new bootstrap.Modal(paymentEl);
    const signInForm=document.getElementById('signInForm'),paymentForm=document.getElementById('paymentForm'),paymentSuccess=document.getElementById('paymentSuccess');
    let currentPlan={name:'Studio Photoshoot',price:'$150.00'};
    document.querySelectorAll('[data-book]').forEach(btn=>btn.addEventListener('click',()=>{
      const card=btn.closest('.price-card'),titleEl=card&&card.querySelector('.image-title');
      currentPlan.name=btn.dataset.plan||(titleEl?titleEl.textContent.replace(/\s+/g,' ').trim():'Studio Photoshoot');
      currentPlan.price=btn.dataset.price||currentPlan.price;
      document.getElementById('signInPlanLabel').textContent=`Booking: ${currentPlan.name}`;
      document.getElementById('paymentPlanLabel').textContent=currentPlan.name;
      document.getElementById('paymentPlanPrice').textContent=currentPlan.price;
      signInForm.reset();signInForm.classList.remove('was-validated');signInModal.show();
    }));
    signInForm.addEventListener('submit',e=>{e.preventDefault();if(!signInForm.checkValidity()){signInForm.classList.add('was-validated');return}const email=document.getElementById('siEmail').value;document.getElementById('successEmail').textContent=email;document.getElementById('successPlan').textContent=currentPlan.name;paymentForm.classList.remove('d-none');paymentSuccess.classList.add('d-none');paymentForm.reset();signInModal.hide();paymentModal.show()});
    const cardNumber=document.getElementById('cardNumber');cardNumber.addEventListener('input',()=>{cardNumber.value=cardNumber.value.replace(/\D/g,'').slice(0,16).replace(/(.{4})/g,'$1 ').trim()});
    const cardExpiry=document.getElementById('cardExpiry');cardExpiry.addEventListener('input',()=>{let v=cardExpiry.value.replace(/\D/g,'').slice(0,4);if(v.length>2)v=v.slice(0,2)+'/'+v.slice(2);cardExpiry.value=v});
    const cardCvc=document.getElementById('cardCvc');cardCvc.addEventListener('input',()=>{cardCvc.value=cardCvc.value.replace(/\D/g,'').slice(0,4)});
    paymentForm.addEventListener('submit',e=>{e.preventDefault();if(cardNumber.value.replace(/\s/g,'').length<16)cardNumber.setCustomValidity('short');else cardNumber.setCustomValidity('');if(!paymentForm.checkValidity()){paymentForm.classList.add('was-validated');return}paymentForm.classList.add('d-none');paymentSuccess.classList.remove('d-none')});
    paymentEl.addEventListener('hidden.bs.modal',()=>{paymentForm.classList.remove('d-none');paymentSuccess.classList.add('d-none')});
  })();

  const form=document.getElementById('contactForm');
  if(form)form.addEventListener('submit',e=>{e.preventDefault();if(!form.checkValidity()){form.classList.add('was-validated');return}document.getElementById('formStatus').textContent='Message sent successfully.';form.reset();form.classList.remove('was-validated')});
});
