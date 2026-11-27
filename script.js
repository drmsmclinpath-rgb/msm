(function(){
var d=document,top=d.querySelector('.msm-top');
function go(id){var el=d.getElementById(id);if(el)el.scrollIntoView({behavior:'smooth',block:'start'});}
d.querySelectorAll('[data-go]').forEach(function(a){a.addEventListener('click',function(e){e.preventDefault();go(a.getAttribute('data-go'));});});
var links=[].slice.call(d.querySelectorAll('.msm-top nav a'));
function onScroll(){top.classList.toggle('sc',window.scrollY>40);var cur='';links.forEach(function(a){var el=d.getElementById(a.getAttribute('data-go'));if(el&&el.getBoundingClientRect().top<140)cur=a.getAttribute('data-go');});links.forEach(function(a){a.classList.toggle('on',a.getAttribute('data-go')===cur);});}
onScroll();window.addEventListener('scroll',onScroll,{passive:true});
var rv=[].slice.call(d.querySelectorAll('.msm-rv'));
if('IntersectionObserver' in window){var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target);}});},{threshold:.12});rv.forEach(function(e){io.observe(e);});}else rv.forEach(function(e){e.classList.add('in');});
d.querySelectorAll('[data-count]').forEach(function(el){var to=+el.getAttribute('data-count');if(!('IntersectionObserver' in window))return;el.textContent='0';var o=new IntersectionObserver(function(en){if(!en[0].isIntersecting)return;o.disconnect();var t0=performance.now();(function tick(t){var p=Math.min(1,(t-t0)/1200);el.textContent=Math.round(to*(1-Math.pow(1-p,3)));if(p<1)requestAnimationFrame(tick);})(t0);},{threshold:.5});o.observe(el);});
d.querySelectorAll('.msm-fi > button').forEach(function(b){b.addEventListener('click',function(){var it=b.parentNode,open=it.classList.contains('open');d.querySelectorAll('.msm-fi').forEach(function(x){x.classList.remove('open');x.firstElementChild.setAttribute('aria-expanded','false');});if(!open){it.classList.add('open');b.setAttribute('aria-expanded','true');}});});
var ans={},N=d.querySelectorAll('.msm-seg').length,res=d.getElementById('res');
function render(){var n=Object.keys(ans).length;d.getElementById('bar').style.width=(n/N*100)+'%';d.getElementById('prog').textContent=n===N?'اكتمل الفحص':'أجبت على '+n+' من '+N;
d.querySelectorAll('.msm-seg').forEach(function(s){var q=s.getAttribute('data-q');s.querySelectorAll('button').forEach(function(b){var on=ans[q]===+b.getAttribute('data-v');b.classList.toggle('on',on);b.setAttribute('aria-pressed',on);});});
if(n<N){res.className='msm-res';res.innerHTML='<p class="msm-small">أكمل الأسئلة لتظهر نتيجتك هنا.</p>';return;}
var s=0;for(var k in ans)s+=ans[k];var t=Math.round(s/(N*2)*100);
var v=t<40?'الأساسيات ناقصة. باقة التأسيس تناسبك.':t<75?'عندك أساس جيد وتحتاج سد فجوات محددة ثم متابعة شهرية.':'وضعك جيد. المتابعة الشهرية تكفي للحفاظ عليه.';
var m='السلام عليكم، أجريت فحص الجاهزية على موقع M.S.M ونتيجتي '+t+' من 100. أريد موعداً لمراجعة النتيجة.';
res.className='msm-res show';res.innerHTML='<div class="msm-score">'+t+'<small> / 100</small></div><p>'+v+'</p><a class="msm-btn msm-wa" target="_blank" rel="noopener" href="https://wa.me/201500161477?text='+encodeURIComponent(m)+'">احجز مراجعة النتيجة على واتساب</a><button type="button" class="msm-link" id="again">إعادة الفحص</button>';
d.getElementById('again').addEventListener('click',function(){ans={};render();});}
d.querySelectorAll('.msm-seg').forEach(function(s){s.querySelectorAll('button').forEach(function(b){b.addEventListener('click',function(){ans[s.getAttribute('data-q')]=+b.getAttribute('data-v');render();});});});
})();
