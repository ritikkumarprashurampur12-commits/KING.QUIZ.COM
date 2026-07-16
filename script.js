
let i=0,score=0,ans=[];let t=3600,iv;
function begin(){if(!name.value||!roll.value)return alert('Enter name & roll');
start.classList.add('hide');quiz.classList.remove('hide');show();
iv=setInterval(()=>{t--;timer.innerText='Time: '+Math.floor(t/60)+':'+String(t%60).padStart(2,'0');if(t<=0)finish();},1000);}
function show(){let x=QUESTIONS[i];q.innerHTML='<h3>'+x.q+'</h3>';opts.innerHTML='';
x.options.forEach((o,k)=>opts.innerHTML+=`<label><input type=radio name=o value=${k}> ${o}</label>`);}
function nextQ(){let c=document.querySelector('input[name=o]:checked');if(c)ans[i]=+c.value;i=Math.min(i+1,QUESTIONS.length-1);show();}
function finish(){clearInterval(iv);let c=document.querySelector('input[name=o]:checked');if(c)ans[i]=+c.value;
score=ans.filter((v,j)=>v===QUESTIONS[j].answer).length;quiz.classList.add('hide');result.classList.remove('hide');
score.innerHTML=`<h3>${name.value} (${roll.value})</h3><p>Score: <b>${score}/100</b></p>`;
cert.innerHTML=`<hr><h2>🏆 CERTIFICATE</h2><p>This certifies that <b>${name.value}</b> completed the KING Quiz Hub English MCQ Test and scored <b>${score}/100</b>.</p>`;}
