(() => {
  "use strict";
  const id = key => document.getElementById(key);
  const label = (key,value) => { id(key).textContent=value; };
  function choices(attr, callback) {
    const controls = [...document.querySelectorAll("[data-"+attr+"]")];
    const select = button => {
      controls.forEach(b=>b.setAttribute("aria-pressed", String(b===button)));
      callback(button.dataset[attr]);
    };
    controls.forEach(b=>b.onclick=()=>select(b));
    select(controls[0]);
  }

  let isHitch;
  const history = id("history");
  function drawTime() {
    const i = id("elapsed").valueAsNumber;
    const w = Math.max(200,history.clientWidth), h = history.clientHeight;
    const max = isHitch ? 360 : 60;
    const raw = n => isHitch ? (n===0 ? 353.37 : 16.67) : 50.34;
    const smoothed = [50.34];
    for(let n=1;n<=30;n++) smoothed.push(0.9*smoothed[n-1]+0.1*raw(n));
    const x = n => 38 + n/30*(w-51);
    const y = v => h-29-v/max*(h-47);
    history.setAttribute("viewBox","0 0 "+w+" "+h);
    let marks="";
    for(let k=0;k<=3;k++){
      const v=max*k/3;
      marks+='<line x1="38" x2="'+(w-13)+'" y1="'+y(v)+'" y2="'+y(v)+'" stroke="var(--line)"/><text text-anchor="end" x="31" y="'+(y(v)+4)+'">'+v+'</text>';
    }
    for(let n=0;n<=30;n+=5) marks+='<text x="'+x(n)+'" y="'+(h-7)+'" text-anchor="middle">'+n+'</text>';
    function line(data,color,dash,radius){
      const points=data.map((v,n)=>x(n)+","+y(v)).join(" ");
      return '<polyline fill="none" stroke="'+color+'" stroke-width="2.6" stroke-dasharray="'+dash+'" points="'+points+'"/><circle cx="'+x(i)+'" cy="'+y(data[i])+'" r="'+radius+'" fill="'+color+'"/>';
    }
    history.innerHTML='<g font-size="12" fill="var(--muted)">'+marks+'</g><line x1="'+x(i)+'" x2="'+x(i)+'" y1="9" y2="'+(h-29)+'" stroke="var(--muted)" stroke-dasharray="2 3"/>'+line(smoothed,"var(--accent)","none",6)+line(smoothed.map((v,n)=>raw(n)),"var(--server)","5 5",3.5);
    label("elapsed-val",i+"개");
    const when=i===0?"시작점":i+"프레임 뒤";
    label("frame-read",when+" · 원시값 "+raw(i).toFixed(2)+" ms / 표시값 "+smoothed[i].toFixed(2)+" ms. "+(isHitch?(i?"원시값은 회복됐지만 직전 값의 영향이 남아 있습니다.":"한 번의 긴 프레임을 가정했습니다."):"같은 간격이 계속되므로 두 선이 겹칩니다."));
  }
  choices("run",mode=>{isHitch=mode==="hitch";drawTime();});
  id("elapsed").oninput=drawTime;
  new ResizeObserver(drawTime).observe(history);

  let metal;
  function drawMaterial(){
    const byte = id("channel").valueAsNumber;
    const ev = id("exposure").valueAsNumber;
    const linear = byte/255;
    const decoded = linear<=0.04045 ? linear/12.92 : ((linear+0.055)/1.055)**2.4;
    label("channel-read",byte);
    label("exposure-read",ev.toFixed(1)+" EV");
    for(const [key,r] of [["linear",linear],["decoded",decoded]]){
      label(key+"-read",r.toFixed(3));
      drawStudySphere(id(key),r,metal,ev);
    }
    const note = linear===decoded ? "두 끝값인 0과 255에서는 이 변환이 차이를 만들지 않습니다."
      : linear**2<=0.02 ? "두 값 모두 α 최솟값에 걸려 반사 폭의 차이가 작습니다. 미세면의 가림 항 G에는 원래 거칠기가 반영됩니다."
      : "오른쪽은 더 매끄러운 재질로 계산됩니다. 노출은 두 구에 같이 적용됩니다.";
    label("material-read","거칠기 차이 "+(linear-decoded).toFixed(3)+" · "+note);
  }
  choices("metal",m=>{metal=m==="1";drawMaterial();});
  id("exposure").oninput=id("channel").oninput=drawMaterial;
  id("reset-material").onclick=()=>{
    id("channel").value="128"; id("exposure").value="0";
    document.querySelector('[data-metal="1"]').click();
  };

  let both;
  function drawTiles(){
    let invalidated=0, fresh=0;
    const cells=id("tiles");
    cells.replaceChildren();
    for(let i=0;i<48;i++){
      const col=i%12, row=Math.floor(i/12);
      const isNew=col===11 && id("pan").checked;
      const moves=(row===1||row===2) && ((col>=1&&col<=3)||(both&&col>=5&&col<=7));
      const tile=document.createElement("i");
      tile.className=isNew?"new":moves?"redraw":"reused";
      tile.textContent=isNew?"+":moves?"↻":"✓";
      tile.setAttribute("aria-hidden","true");
      cells.append(tile);
      if(isNew) fresh++;
      else if(moves) invalidated++;
    }
    const total=invalidated+fresh;
    const message="무효화 "+invalidated+"개 + 새 요청 "+fresh+"개 = 다시 그릴 페이지 "+total+"개. 나머지 "+(48-total)+"개는 재사용합니다.";
    cells.setAttribute("aria-label",message);
    label("pages-read",message+" 칸 수가 절반이 되어도 페이지마다 그릴 물체가 달라 시간은 절반이 아닐 수 있습니다.");
  }
  choices("wpo",v=>{both=v==="both";drawTiles();});
  id("pan").onchange=drawTiles;

  const a=id("series-a"), b=id("series-b");
  const stats=id("statistics");
  function parse(input,name){
    const lines=input.value.split(/\r?\n/);
    const rows=[];
    for(const [i,line] of lines.entries()){
      if(!line.trim()) continue;
      const fields=/[,\t]/.test(line)
        ? line.split(/[,\t]/).map(field=>field.trim())
        : line.trim().split(/ +/);
      const values=fields.map(Number);
      if(![2,4].includes(values.length) || (rows.length && rows[0].length!==values.length) ||
          fields.some((v,j)=>!/^\d+(\.\d+)?$/.test(v)||!Number.isFinite(values[j])) || values[0]<=0){
        throw Error(name+" "+(i+1)+"행을 확인하세요. 모든 행에 동일하게 2개 또는 4개의 음이 아닌 수를 입력하세요. Frame은 0보다 커야 합니다.");
      }
      rows.push(values);
    }
    if(!rows.length) throw Error(name+" 기록을 입력하세요.");
    return rows;
  }
  function summary(rows,index){
    const sorted=rows.map(row=>row[index]).sort((x,y)=>x-y);
    const n=sorted.length;
    const median=(sorted[Math.floor((n-1)/2)]+sorted[Math.floor(n/2)])/2;
    return [median,sorted[Math.ceil(.95*n)-1],sorted[n-1]];
  }
  const ms = v => v.toFixed(2);
  const diff = v => Math.abs(v)<0.005 ? "0.00" : (v>0?"+":"")+ms(v);
  let sampleActive=false;
  function compare(){
    const empty=!a.value.trim()&&!b.value.trim();
    id("sample").disabled=!empty;
    id("clear").disabled=empty;
    label("origin",sampleActive?"가상 연습값":empty?"입력 대기":"입력값 · 출처 직접 확인");
    stats.replaceChildren();
    if(empty) return;
    try {
      const before=parse(a,"A"), after=parse(b,"B");
      if(before[0].length!==after[0].length) throw Error("두 기록의 열 수를 맞춰 주세요.");
      const columns=["Frame","GPU","Shadow Depths","Shadow Projection"];
      let table='<div class="table-wrap"><table><caption>단위 ms · A '+before.length+'개 / B '+after.length+'개 · 차이는 B − A</caption><thead><tr><th>항목</th><th>중앙값 A → B</th><th>차이</th><th>p95 A → B</th><th>차이</th><th>최대 A → B</th></tr></thead><tbody>';
      for(let i=0;i<before[0].length;i++){
        const x=summary(before,i), y=summary(after,i);
        table+="<tr><th scope='row'>"+columns[i]+"</th>";
        for(const k of [0,1,2]){
          table+="<td>"+ms(x[k])+" → "+ms(y[k])+"</td>";
          if(k<2) table+="<td><strong>"+diff(y[k]-x[k])+"</strong></td>";
        }
        table+="</tr>";
      }
      stats.innerHTML=table+"</tbody></table></div>";
      const message=document.createElement("p");
      message.className="answer";
      message.textContent=sampleActive ? "연습 결과 · B에서 Shadow Depths와 Frame 중앙값은 줄었지만 Frame p95는 늘었습니다. 느린 두 프레임에서 GPU 시간도 늘었는지 살펴보고, 원인을 찾기 위해 CPU 작업과 대기 구간을 확인하세요."
        : Math.min(before.length,after.length)<20 ? "20개 미만의 표본에서는 이 방식의 p95가 최댓값입니다. 더 긴 구간에서 반복해 보세요." : "우선 Frame 중앙값과 p95가 같은 방향으로 움직였는지 살펴보세요. 각 열의 p95가 같은 프레임에서 나왔다고 볼 수는 없습니다.";
      stats.append(message);
    }catch(e){stats.textContent=e.message;}
  }
  a.oninput=b.oninput=()=>{sampleActive=false;compare();};
  id("sample").onclick=()=>{
    const example=(isB)=>Array.from({length:20},(_,i)=>{
      const jitter=(i%5-2)*.1;
      return [isB?(i===7?22:i===16?24:15+jitter):16.6+jitter,(isB?12.5:14)+jitter,(isB?1.7:3.2)+jitter,1.6].map(ms).join(", ");
    }).join("\n");
    a.value=example(false); b.value=example(true); sampleActive=true;compare();
  };
  id("clear").onclick=()=>{a.value=b.value="";sampleActive=false;compare();};
  compare();

  const steps=[
    ["RENDER_TARGET","PRESENT","패스 A · RTV로 T를 출력에 연결해 삼각형을 그렸습니다. 백 버퍼는 아직 건드리지 않았습니다."],
    ["PIXEL_SHADER_RESOURCE","PRESENT","전환 · 같은 T에 쓴 결과를 픽셀 셰이더가 읽을 수 있도록 준비합니다. 새로운 텍스처를 만들거나 다른 이미지로 복사하지 않습니다."],
    ["PIXEL_SHADER_RESOURCE","RENDER_TARGET","패스 B · 백 버퍼를 렌더 타깃으로 전환한 뒤 전체 화면 Draw에서 T를 SRV로 읽어 백 버퍼에 색을 씁니다."],
    ["RENDER_TARGET","PRESENT","표시와 다음 쓰기 준비 · 백 버퍼를 PRESENT로, T를 다음 쓰기용 RENDER_TARGET으로 되돌렸습니다. CPU의 명령 메모리 재사용은 Fence 완료 값으로 확인합니다."]
  ];
  choices("pass",key=>{
    id("passes").dataset.step=key;
    const [t,bb,note]=steps[Number(key)];
    label("t-state",t);label("bb-state",bb);label("pass-read",note);
  });

  function dispatch(){
    const count=id("vertex-count").valueAsNumber;
    const size=Number(id("group-size").value);
    const groups=Math.ceil(count/size);
    const grid=id("groups");
    grid.replaceChildren();
    grid.style.setProperty("--columns",size);
    for(let g=0;g<groups;g++){
      const row=document.createElement("div");
      row.innerHTML="<b>그룹 "+g+"</b><span></span>";
      for(let t=0;t<size;t++){
        const i=g*size+t;
        const tag=document.createElement("i");
        tag.textContent=(i>=count?"×":"")+i;
        if(i>=count) tag.className="skip";
        row.lastChild.append(tag);
      }
      grid.append(row);
    }
    label("vertex-read",count+"개");
    label("dispatch-result","올림("+count+" ÷ "+size+") = "+groups+"그룹 · Dispatch("+groups+", 1, 1) 한 번으로 "+(groups*size)+"개를 시작합니다. "+count+"개가 정점을 쓰고 "+(groups*size-count)+"개는 바로 반환합니다.");
    label("kernel","// HLSL 예시 · 버퍼 바인딩 생략, VertexCount = "+count+"\n[numthreads("+size+", 1, 1)]\nvoid Update(uint3 id : SV_DispatchThreadID)\n{\n    if (id.x >= VertexCount)\n        return;\n\n    OutputPositions[id.x] = InputPositions[id.x] + Offset;\n}");
  }
  id("group-size").onchange=id("vertex-count").oninput=dispatch;
  id("reset-threads").onclick=()=>{id("group-size").value="4";id("vertex-count").value="10";dispatch();};
  dispatch();
})();
