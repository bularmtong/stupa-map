// 「석탑 명상」을 누른 뒤에만 받는다. 지도 쪽 문(app/wind.js)이 들판의 첫 재료를 받으며 숫자를 올리고, 그동안 화면은 들판의 여는 바탕색으로 잠긴다. 들판이 그 숫자를 같은 자리에서 이어받는다
const wait=ms=>new Promise(f=>setTimeout(f,ms));
export async function enter(href) {
  const go=()=>location.assign(href);
  const late=wait(3000).then(()=>{ throw 0; });
  late.catch(()=>{});
  await Promise.race([import('../app/wind.js'),late]);
  const got=window.바람받기(), box=document.documentElement.lastElementChild;
  const veil=document.createElement('div'), color=/rgba\((\d+,\s*\d+,\s*\d+)/.exec(box.style.background)?.[1]??'233,231,225';
  veil.style.cssText=`position:fixed;inset:0;z-index:2147483000;background:rgb(${color});opacity:0;transition:opacity 1s ease`;
  box.before(veil);
  veil.getBoundingClientRect();
  veil.style.opacity=1;
  addEventListener('pageshow',e=>{ if(e.persisted) veil.remove(); },{once:true});
  await Promise.all([got,wait(1060)]);
  go();
}
