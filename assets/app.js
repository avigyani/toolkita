
function peso(n){return '\u20B1'+Number(n).toLocaleString('en-PH',{minimumFractionDigits:2,maximumFractionDigits:2});}
function num(id){var v=parseFloat(document.getElementById(id).value);return isNaN(v)?0:v;}
function setOut(id,html){document.getElementById(id).innerHTML=html;}
function rows(pairs){var h='<table>';pairs.forEach(function(p){h+='<tr><td>'+p[0]+'</td><td class="num"><strong>'+p[1]+'</strong></td></tr>';});return h+'</table>';}
document.addEventListener('DOMContentLoaded',function(){
  var y=document.getElementById('yr');if(y)y.textContent=new Date().getFullYear();
  var cp=document.getElementById('copyLink');
  if(cp)cp.addEventListener('click',function(){navigator.clipboard&&navigator.clipboard.writeText(location.href);cp.textContent='Link copied';});
  var s=document.getElementById('toolSearch');
  if(s)s.addEventListener('input',function(){var q=s.value.toLowerCase();
    document.querySelectorAll('[data-search]').forEach(function(c){
      c.style.display=c.getAttribute('data-search').toLowerCase().indexOf(q)>-1?'':'none';});});
});
