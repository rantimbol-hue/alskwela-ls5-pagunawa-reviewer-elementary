// Pag-unawa sa Sarili at Lipunan stimuli v4.2.0
// The same drawing commands serve the question, review, print and offline PDF.
globalThis.ls5Figures = (() => {
  const teal = '#125658', blue = '#214868', sea = '#e5f4fc', mint = '#e3f5ec';
  const line = '#427980', gold = '#fff2ce';
  function figure(title, description, height, paint) {
    return {width:320, height, description, draw(g) {
      g.box(0,0,320,32,teal);
      g.label(title,10,22,15,true,'#ffffff');
      paint(g);
    }};
  }
  function columns(title, left, right, a, b) {
    const height = 85 + 20*Math.max(a.length,b.length);
    return figure(title, title + '. ' + left + ' – ' + a.join(' ') + '. ' + right + ' – ' + b.join(' ') + '.', height, g => {
      [a,b].forEach((rows,i) => {
        const x = i*160;
        g.box(x,34,159,height-34,i ? sea : mint);
        g.label(i ? right : left,x+9,55,14,true,blue);
        g.box(x,63,159,1,line);
        rows.forEach((s,j) => g.label(s,x+9,85+20*j,14));
      });
    });
  }
  function arrow(g,x,y) {
    g.path([[x,y],[x+20,y]],{stroke:line,weight:2});
    g.path([[x+13,y-6],[x+20,y],[x+13,y+6]],{stroke:line,weight:2});
  }
  function branch(g, xs, top, bottom) {
    const mid = (top+bottom)/2;
    g.path([[160,top],[160,mid]],{stroke:line,weight:2});
    g.path([[xs[0],mid],[xs[xs.length-1],mid]],{stroke:line,weight:2});
    xs.forEach(x => g.path([[x,mid],[x,bottom]],{stroke:line,weight:2}));
  }

  // Simplified outlines for orientation only. No territorial boundaries.
  function islands(g,x,y,k) {
    const shapes = [
      [[11,0],[18,1],[19,10],[16,14],[20,18],[24,18],[27,24],[22,21],[17,18],[13,20],[8,14],[11,10]],
      [[11,21],[15,22],[14,27],[11,25]], [[9,26],[7,32],[0,39],[4,32]],
      [[17,27],[22,27],[19,32]], [[23,29],[25,32],[23,36],[21,33]],
      [[27,28],[26,34],[25,35]], [[27,23],[31,24],[32,29],[29,28]],
      [[29,29],[31,32],[29,35]], [[27,35],[28,36],[26,36]],
      [[32,34],[35,38],[36,45],[33,42],[31,47],[26,45],[26,41],[20,44],[22,40],[27,37],[30,39]]
    ];
    shapes.forEach(poly => g.path(poly.map(([u,v]) => [x+k*u,y+k*v]),
      {closed:true,fill:'#62b99a',stroke:teal,weight:1}));
  }
  function location(east) {
    return figure(east ? 'Tanong ni Rico' : 'Vietnam at Pilipinas',
      east ? 'Aling anyong tubig ang nasa silangan ng Pilipinas?' : 'Nasa silangan ng Vietnam ang Pilipinas.',
      198, g => {
        g.box(0,33,320,134,sea);
        if (!east) {
          g.path([[8,39],[40,35],[56,43],[42,61],[61,83],[66,111],[42,134],[32,143],[30,125],[52,107],[51,86],[31,62],[32,50],[19,54]],
            {closed:true,fill:'#f5d88f',stroke:'#93631d'});
          g.label('Vietnam',8,101,14,true);
        }
        const x = east ? 79 : 177;
        islands(g,x,44,2.4);
        g.label('Pilipinas',x-47,88,14,true,teal);
        if (east) {
          arrow(g,178,101);
          g.label('?',211,111,29,true,blue);
        }
        g.label('H',278,51,13,true);
        g.path([[283,56],[283,76],[304,76]],{stroke:blue,weight:2});
        g.path([[278,62],[283,56],[288,62]],{stroke:blue,weight:2});
        g.path([[298,71],[304,76],[298,81]],{stroke:blue,weight:2});
        g.label('Silangan',249,97,13,true,blue);
        g.label(east ? 'Anong anyong tubig ang nasa silangan?' : 'Nasa silangan ng Vietnam ang Pilipinas.',8,188,14);
      });
  }

  // Shared vector artwork for the learner screen and the offline report.
  const white='#ffffff', navy='#19364c', red='#bb3b3d', yellow='#ffbf32',
    clay='#ad5736', tan='#edbb82', grass='#3e8057', water='#73c3dc';
  function art(g,x,y){
    const rect=(u,v,w,h,c)=>g.box(x+u,y+v,w,h,c);
    const coords=p=>p.map(([u,v])=>[x+u,y+v]);
    const stroke=(p,c=navy,w=2)=>g.path(coords(p),{stroke:c,weight:w});
    const fill=(p,c)=>g.path(coords(p),{closed:true,fill:c});
    const oval=(u,v,w,h,c)=>fill(Array.from({length:32},(_,i)=>
      [u+w*Math.cos(i*Math.PI/16),v+h*Math.sin(i*Math.PI/16)]),c);
    function person(u,v,color,scale=1){
      const k=scale;
      oval(u,v-15*k,10*k,11*k,navy);
      oval(u,v-12*k,9*k,9*k,tan);
      fill([[u-15*k,v+23*k],[u-12*k,v+4*k],[u,v-1*k],[u+12*k,v+4*k],[u+15*k,v+23*k]],color);
      for(const a of [-3,3])oval(u+a*k,v-13*k,k,k,navy);
    }
    function house(u,v,k=1,roof=clay){
      rect(u-30*k,v-5*k,60*k,34*k,tan);
      rect(u-20*k,v+5*k,14*k,24*k,navy);
      rect(u+5*k,v+4*k,16*k,14*k,blue);
      fill([[u-38*k,v-5*k],[u,v-32*k],[u+38*k,v-5*k]],roof);
    }
    function pot(){
      oval(0,6,32,24,clay);rect(-19,-23,38,22,clay);
      oval(0,-22,25,7,tan);oval(0,-22,20,4,navy);
      rect(-30,2,60,4,tan);rect(-30,9,60,2,tan);
    }
    function speech(){
      fill([[-32,-21],[32,-21],[32,12],[-9,12],[-21,24],[-19,12],[-32,12]],teal);
      for(const u of [-14,0,14])oval(u,-4,4,4,white);
    }
    function book(){
      for(const s of [-1,1]){
        fill([[0,-18],[s*35,-26],[s*35,20],[0,27]],blue);
        fill([[0,-20],[s*30,-28],[s*30,14],[0,22]],white);
        for(const v of [-9,0,9])stroke([[s*5,v],[s*25,v-5]],line);
      }
    }
    function song(){
      stroke([[-15,16],[-15,-23],[22,-30],[22,9]],teal,5);
      stroke([[-15,-15],[22,-22]],teal,4);
      oval(-23,18,11,8,navy);oval(14,11,11,8,navy);
    }
    function paper(){
      rect(-22,-29,50,62,tan);rect(-28,-33,50,62,white);
      rect(-20,-23,34,5,clay);
      for(let i=0;i<4;i++)rect(-20,-10+i*9,32,2,blue);
    }
    function flag(){
      // Schematic Philippine flag in peacetime orientation.
      rect(-69,-37,148,37,'#0038a8');rect(-69,0,148,37,'#ce1126');
      fill([[-69,-37],[-5,0],[-69,37]],white);
      oval(-48,0,7,7,yellow);
      for(let j=0;j<8;j++){
        const a=j*Math.PI/4;
        stroke([[-48+9*Math.cos(a),9*Math.sin(a)],[-48+14*Math.cos(a),14*Math.sin(a)]],yellow,3);
      }
      for(const [u,v] of [[-62,-25],[-62,25],[-18,0]])
        fill(Array.from({length:10},(_,i)=>[u+(i%2?2:5)*Math.sin(i*Math.PI/5),v-(i%2?2:5)*Math.cos(i*Math.PI/5)]),yellow);
    }
    function tree(u,v){
      rect(u-3,v,6,29,clay);oval(u,v,20,15,grass);oval(u+3,v-13,14,14,teal);
    }
    return {rect,stroke,fill,oval,person,house,pot,speech,book,song,paper,flag,tree};
  }

  function panel(title,lines,paint,alt=''){
    return figure(title,[title,alt,...lines].filter(Boolean).join(' '),134+19*lines.length,g=>{
      g.box(0,33,320,90,sea);
      paint(art(g,160,78),g);
      lines.forEach((s,i)=>g.label(s,10,142+i*19,14));
    });
  }
  function pair(title,left,right,a,b){
    return figure(title,[title,left,right].join('. '),160,g=>{
      [a,b].forEach((paint,i)=>{
        g.box(161*i,33,159,126,i?mint:sea);
        paint(art(g,79+161*i,80));
        g.label(i?right:left,9+161*i,144,13,true,blue);
      });
    });
  }
  function note(title,tag,rows){
    return figure(title,[title,tag,...rows].join(' '),81+20*rows.length,g=>{
      g.box(0,33,320,48+20*rows.length,sea);
      g.box(10,42,300,29+20*rows.length,white);
      g.box(10,42,5,29+20*rows.length,'#da9128');
      g.label(tag,23,62,14,true,teal);
      rows.forEach((s,i)=>g.label(s,23,85+20*i,14));
    });
  }
  function posts(title,name1,msg1,name2,msg2){
    return figure(title,[title,name1,...msg1,name2,...msg2].join(' '),193,g=>{
      g.box(0,33,320,160,sea);
      [msg1,msg2].forEach((lines,i)=>{
        const x=10+i*22,y=40+76*i;
        g.box(x,y,278,69,i?mint:white);
        g.label(i?name2:name1,x+12,y+18,13,true,teal);
        lines.forEach((s,j)=>g.label(s,x+12,y+39+j*18,14));
      });
    });
  }
  function bridge(title,lines){
    return panel(title,lines,({rect,stroke,fill})=>{
      rect(-160,12,320,32,water);
      for(const u of [-140,78])rect(u,0,63,44,grass);
      for(const u of [-73,64])rect(u,0,10,32,clay);
      for(const s of [-1,1]){
        stroke([[s*132,-2],[s*46,-2],[s*11,11]],clay,9);
        stroke([[s*118,-22],[s*42,-22],[s*9,-10]],navy,3);
        for(const u of [50,82,117])rect(s*u,-22,3,19,navy);
      }
      fill([[-8,-36],[0,-25],[-4,-19],[7,-13],[-1,-25],[4,-31]],red);
    });
  }
  function activity(title,words){
    return figure(title,[title,...words].join('. '),58+35*words.length,g=>{
      words.forEach((s,i)=>{
        g.box(6,41+i*35,308,31,i%2?mint:sea);
        g.box(17,51+i*35,10,10,teal);g.label(s,37,62+i*35,14);
      });
    });
  }
  function barangayIssue(title,lines,kind){
    return panel(title,lines,({house,rect,fill,oval,stroke})=>{
      rect(-160,24,320,20,grass);house(-88,5,.75,blue);house(63,-2,1.2);
      if(kind==='roof'){
        fill([[42,-30],[61,-40],[66,-20],[82,-22],[64,-7],[48,-15]],sea);
        stroke([[104,28],[119,22],[131,28]],clay,6);
      }else if(kind==='flood'){
        rect(-160,12,320,32,water);
        for(let u=-160;u<160;u+=32)oval(u+16,13,17,5,water);
        for(let u=-148;u<148;u+=60)stroke([[u,29],[u+27,29]],white);
      }else{
        oval(-131,-27,12,12,yellow);
        for(let i=0;i<3;i++)stroke([[-45,-12-i*4],[-33-i*4,-5],[-45,4+i*5]],clay,2);
        rect(-73,-13,15,23,navy);oval(-66,1,5,5,white);
      }
    });
  }
  function globe(){
    return panel('Gawain ni Aya',['Tukuyin sa globo ang tiyak na lokasyon','ng Pilipinas.'],({oval,stroke,rect},g)=>{
      rect(-8,24,16,16,navy);rect(-34,37,68,5,blue);
      oval(0,-4,38,38,blue);oval(0,-4,36,36,water);
      for(const w of [13,26])g.path(Array.from({length:49},(_,i)=>[160+w*Math.cos(i*Math.PI/24),74+36*Math.sin(i*Math.PI/24)]),{stroke:blue,weight:1});
      for(const v of [-18,0,18]){
        const dx=Math.sqrt(1296-v*v);
        stroke([[-dx,v-4],[dx,v-4]],blue,1);
      }
      islands(g,154,64,.35);
    });
  }

  const displays=[
    [1,figure('Biodata ni Mira   /   Gawain sa ALS','Biodata para sa ALS. Pangalan, Mira. Blangko ang puwang para sa kakayahan.',161,g=>{
      g.box(0,33,320,128,sea);g.box(10,43,300,108,white);
      g.label('Pangalan',23,68,14,true,blue);g.label('Mira',129,68,15);
      g.box(122,74,169,1,line);g.label('Kakayahan',23,105,14,true,blue);
      for(const v of [109,135])g.box(122,v,169,1,line);
    })],
    [3,note('Payo ni Lolo','Para kay Paolo',['“Sabihin mo ang totoo kahit may','nagawa kang pagkakamali.”'])],
    [4,panel('Tungkol kay Leo',['Mahusay siyang magkumpuni ng bisikleta','pero nahihiya siyang magpaliwanag.'],({oval,stroke,rect})=>{
      for(const u of [-55,55]){oval(u,12,29,29,navy);oval(u,12,25,25,white)}
      stroke([[-55,12],[-23,-22],[3,12],[-55,12]],red,5);
      stroke([[3,12],[36,-22],[-23,-22]],red,5);
      stroke([[55,12],[34,-32],[52,-32]],navy,4);rect(-38,-28,27,5,navy);
    })],
    [5,panel('Sa tahanan ni Lito',['Magkasama sa bahay si Lito at ang lola','niyang nag-aalaga sa kaniya.'],({house,person})=>{
      house(-63,2,1.2);person(38,-2,blue,1.4);person(83,9,clay,.9);
    })],
    [6,activity('Mga gawain sa bahay',['Pagluluto','Paglilinis','Pag-aalaga ng bata'])],
    [9,columns('Pamilya ni Ben','Dati','Ngayon',['Mas mataas','ang kita.'],['Bumaba ang kita.','Kailangang ayusin','ang badyet.'])],
    [10,barangayIssue('Pagkatapos ng bagyo',['Nasira ang bubong ng bahay.'],'roof')],
    [13,pair('Sa barangay','Lumang palayok','Bayanihan',a=>a.pot(),({person,rect})=>{
      person(-37,0,blue);person(37,0,clay);rect(-27,-6,54,32,tan);rect(-5,-6,10,32,clay);
    })],
    [15,barangayIssue('Sa magkabilang bahay',['Nagkagalit ang magkapitbahay dahil','sa malakas na ingay sa gabi.'],'noise')],
    [17,panel('Proyekto ng barangay',['Pagtatanim ng mga puno sa bakanteng','lote sa barangay'],({rect,tree,oval})=>{
      rect(-160,19,320,25,grass);tree(-112,-6);tree(116,-7);
      for(const u of [-45,0,45]){
        rect(u-10,10,20,18,clay);rect(u-2,-13,4,23,teal);
        oval(u-7,-9,9,4,grass);oval(u+6,-17,9,4,grass);
      }
    })],
    [18,panel('Tawiran sa tapat ng palengke',['May nakatalagang tawiran sa abalang','kalsada malapit sa palengke.'],({rect,oval},g)=>{
      rect(-72,-38,144,25,white);g.label('PALENGKE',118,58,14,true,blue);
      rect(-160,-9,320,53,'#526578');
      for(let v=-5;v<42;v+=10)rect(-24,v,48,6,white);
      for(const [u,v,c] of [[-116,-3,yellow],[59,19,red]]){
        rect(u,v,48,20,c);rect(u+7,v+3,8,14,navy);rect(u+33,v+3,8,14,navy);
      }
    })],
    [19,barangayIssue('Baha sa purok',['May pamilyang naapektuhan ng baha.'],'flood')],
    [20,note('Panawagan sa purok','Paglilinis ng kanal',['Kulang pa ang mga boluntaryo.','Kailangan namin ng dagdag na tutulong.'])],
    [21,globe()],
    [22,posts('Isyung pandagat   /   Halimbawa','Pahayag 1',['“Sang-ayon ako sa panukala','para sa bahaging ito ng dagat.”'],'Pahayag 2',['“Tutol ako sa panukala','para sa lugar na ito.”'])],
    [24,panel('Sa isang programa',['Maingat na itinataas ang watawat','ng Pilipinas.'],a=>{
      a.rect(-73,-43,4,87,navy);a.flag();
    })],
    [25,note('Usaping pambansa','Panukalang batas',['Pinag-uusapan pa ang mungkahing','batas para sa bansa.'])],
    [26,note('Paanyaya sa mga hindi nag-aaral','Pagkakataong makapag-aral',['Layunin ng programa na mas marami','ang makabalik sa pag-aaral.'])],
    [28,panel('Mga dagat sa paligid ng Pilipinas',['Bakit mahalaga ang mga karagatang','nakapalibot sa ating bansa?'],(_,g)=>islands(g,128,38,1.65))],
    [29,note('Paunawa sa mga residente','Serbisyong pangkalusugan',['May serbisyo na malapit sa mga','pamilyang nasa malalayong sitio.'])],
    [30,note('Palatuntunan sa komunidad','Paksa ng pagtitipon',['Responsableng paglahok ng mga','mamamayan sa komunidad'])],
    [31,figure('Pagpapakilala sa bagong pangkat','Magpapakilala ang isang mag-aaral sa ALS. Blangko ang sasabihin niya.',150,g=>{
      g.box(0,33,320,117,sea);art(g,49,98).person(0,0,teal,1.4);
      g.box(94,49,208,56,white);
      g.path([[94,78],[77,89],[94,94]],{closed:true,fill:white});
      g.box(114,83,170,1,line);g.label('Mag-aaral sa ALS',122,132,15,true,blue);
    })],
    [33,panel('Aral mula sa ina ni Lani',['Ipinakita ng ina kay Lani kung paano','magtabi ng pera para sa pangangailangan.'],({oval,rect})=>{
      rect(-38,-11,76,49,teal);rect(-32,-5,64,37,white);rect(-42,-17,84,8,navy);
      for(const [u,v] of [[-18,20],[0,19],[17,22],[1,-30]]){oval(u,v,10,10,clay);oval(u,v,8,8,yellow)}
    })],
    [37,columns('Mga tradisyon ng magkapitbahay','Pamilya 1','Pamilya 2',['Nagdiriwang','ng piyesta.'],['May ibang','tradisyong','panrelihiyon.'])],
    [38,note('Narinig ni Eva','Tungkol sa kalusugang reproduktibo',['May narinig si Eva na maling payo','tungkol sa pangangalaga sa katawan.','“Paniniwalaan ko ba ito?”'])],
    [39,columns('Oras ng magulang','Dati','Sa bagong trabaho',['Mas maraming','oras para sa','pamilya.'],['Mas abala.','Mas kaunti ang','oras sa pamilya.'])],
    [40,panel('Mga nag-alaga sa bata',['Lumaki ang bata sa pangangalaga','ng kaniyang tiyahin at tiyuhin.'],({person})=>{
      person(-58,0,blue,1.4);person(0,11,grass,.92);person(58,0,clay,1.4);
    })],
    [42,panel('Pagkatapos ng ulan',['Magkakasamang nag-aayos ng sirang','daanan ang mga taga-purok.'],({person,rect,fill})=>{
      fill([[-27,-43],[27,-43],[93,44],[-93,44]],tan);
      for(const [i,c] of [[-46,blue],[49,teal],[-90,clay]])person(i,0,c);
      for(const u of [-50,-19,12,43])rect(u,26,28,13,line);
    })],
    [43,pair('Pamana ng komunidad','Pagkukuwento','Hinabing banig',({speech,person})=>{
      person(-51,16,clay,.85);person(51,16,blue,.85);speech();
    },({rect})=>{
      rect(-52,-30,104,60,tan);
      for(let i=0;i<10;i++)for(let j=0;j<6;j++)rect(-50+i*10,-30+j*10,9,9,(i+j)%2?clay:gold);
    })],
    [44,panel('Daanang pampubliko',['Sira ang ilaw sa daanan sa barangay.'],({rect,oval,stroke})=>{
      rect(-160,-45,320,90,navy);rect(-160,29,320,15,line);oval(-90,-22,12,12,gold);
      stroke([[-9,30],[-9,-27],[25,-27],[25,-18]],white,4);
      rect(12,-19,26,10,line);rect(18,-9,14,4,white);
    })],
    [46,panel('Paunawa sa komunidad',['Bawal magsunog ng basura.'],({oval,rect,fill,stroke})=>{
      oval(0,0,41,41,red);oval(0,0,36,36,white);
      fill([[-18,-4],[16,-4],[13,23],[-14,23]],blue);
      fill([[-10,-6],[-11,-19],[-4,-15],[2,-29],[8,-15],[14,-19],[11,-6]],clay);
      stroke([[-27,-27],[27,27]],red,6);
    })],
    [47,note('Mungkahi ng pangkat sa ALS','Layunin',['Tulungan ang mga batang kulang','sa gamit sa pag-aaral.'])],
    [48,note('Tanong ni Mara','Bagong lipat sa barangay',['“Ano-ano kaya ang mga serbisyong','makukuha ko rito sa barangay?”'])],
    [50,panel('Paunawa sa health center',['Limitado ang paradahan malapit','sa pasukan ng health center.'],({rect},g)=>{
      rect(-68,-39,136,59,white);rect(-15,-9,30,29,blue);
      g.label('PASUKAN',126,60,14,true,navy);
      rect(-160,20,320,24,line);rect(-15,20,30,24,tan);
      for(const u of [-120,85]){rect(u,-13,30,30,blue);g.label('P',160+u+9,87,20,true,white)}
    })],
    [52,note('Balitang pandagat   /   Halimbawa','Pangisdaan sa pinagtatalunang lugar',['May magkakaibang pahayag tungkol','sa teritoryong sakop ng pangisdaan.'])],
    [54,panel('Pambansang pagdiriwang',['Sabay-sabay na inaawit ng pangkat','ang “Lupang Hinirang”.'],({song,person})=>{
      song();person(-78,1,teal);person(77,1,clay);
    })],
    [56,bridge('Plano ng pamahalaan',['Aayusin ang sirang tulay na ginagamit','sa pagdadala ng produkto.'])],
    [58,pair('Isang pangyayari sa kasaysayan','Lumang dokumento','Salaysay',a=>a.paper(),a=>a.speech())],
    [59,note('Ulat ng mga opisyal','Serbisyo publiko',['Sinimulan na namin ang programa','upang mapabuti ang serbisyo publiko.'])],
    [60,note('Programa sa kabuhayan','Para sa maliliit na negosyante',['Isinasagawa na ang programa','para sa inyong mga negosyo.'])],
    [61,columns('Dalawang mag-aaral   /   Halimbawa','Mag-aaral 1','Mag-aaral 2',['Hilig ang musika.','Marunong','umawit.'],['Hilig ang sining.','Marunong','gumuhit.'])],
    [64,note('Payo ni Aling Belen','Para sa mga anak',['“Tumulong kapag kaya ninyo.','Maglaan pa rin ng sapat na pera','para sa gastusin sa bahay.”'])],
    [66,activity('Mga kasapi ng pamilya',['Unang magulang   /   Nagtatrabaho','Ikalawang magulang   /   Nagtatrabaho','Anak   /   Nag-aaral'])],
    [69,panel('Trabaho sa malayong lugar',['Kailangang lumayo ng isang magulang','para magtrabaho para sa pamilya.'],({house,person,rect})=>{
      house(-87,0);person(97,0,blue,1.4);
      for(let i=0;i<7;i++)rect(-38+16*i,0,8,3,line);
    })],
    [72,columns('Isang pamayanan   /   Halimbawa','Residente 1','Residente 2',['Wika','Kapampangan','Hanapbuhay','Pananahi'],['Wika','Tagalog','Hanapbuhay','Pagtatanim'])],
    [73,pair('Nais pangalagaan ng barangay','Lumang gusali','Katutubong awit',a=>a.house(0,0,1.2),a=>a.song())],
    [74,bridge('Tulay sa pamayanan',['Nasira ang maliit na tulay na madalas','tawiran ng mga residente.'])],
    [75,posts('Usapan sa group chat   /   Halimbawa','Mensahe sa grupo',['“Si [pangalan] daw ang kumuha','ng gamit natin.”'],'Kalagayan',['Mali ang paratang sa kasapi','ng komunidad.'])],
    [76,figure('Koleksiyon ng basura sa barangay','Halimbawang iskedyul lamang. Lunes at Huwebes ng umaga ang koleksiyon.',154,g=>{
      g.box(0,33,320,121,sea);
      g.label('Halimbawang iskedyul',15,55,15,true,blue);
      for(const [i,day] of ['Lunes','Huwebes'].entries()){
        const u=12+151*i;
        g.box(u,68,144,75,white);g.box(u,68,144,29,teal);
        g.label(day,u+36,88,15,true,white);g.label('Umaga',u+42,126,16,true);
      }
    })],
    [78,posts('Talakayan   /   Sayaw ng komunidad','Unang pananaw',['“Mahalaga pa rin sa atin ang','lumang sayaw na ito.”'],'Ikalawang pananaw',['“Mahalaga pa ba ito sa atin','ngayon?”'])],
    [79,posts('Paghahanda sa paglilinis','Boluntaryo 1   /   Halimbawa',['“Magtakda muna tayo ng lugar','na paglilinisan.”'],'Boluntaryo 2   /   Halimbawa',['“Alamin muna natin kung sinu-sino','ang makakasama.”'])],
    [80,note('Pagkatapos ng paglilinis','Tanong ng pangkat',['“Naging kapaki-pakinabang ba','ang isinagawa nating paglilinis?”'])],
    [82,posts('Usaping teritoryal   /   Talakayan','Mag-aaral 1',['“Ganito ang pagkaunawa ko sa','usapin sa teritoryo ng Pilipinas.”'],'Mag-aaral 2',['“Iba ang pananaw ko tungkol','sa usaping iyan.”'])],
    [84,panel('Poster   /   Mga pambansang sagisag',['Watawat ng Pilipinas at ang pambansang','awit na “Lupang Hinirang”'],a=>{
      a.flag();a.rect(-113,22,5,14,teal);a.oval(-119,35,8,5,teal);
      a.rect(118,-28,5,23,teal);a.oval(112,-5,8,5,teal);
    })],
    [86,note('Programa sa pamayanan','Layunin',['Matulungan ang mga pangkat na','lutasin ang hindi pagkakaunawaan.'])],
    [87,note('Gawain sa barangay','Pahayag ng isang kabataan',['“Nais kong magboluntaryo sa','gawaing ito ng barangay.”'])],
    [89,panel('Sa museo',['May lumang watawat at paliwanag','tungkol dito sa eksibit.'],({rect,fill,stroke})=>{
      rect(-125,-37,135,74,clay);rect(-119,-31,123,62,gold);
      fill([[-99,-20],[-66,-15],[-36,-20],[-16,-15],[-16,13],[-36,8],[-66,13],[-99,8]],tan);
      stroke([[-99,-22],[-99,26]],navy,3);rect(30,-27,94,55,white);
      rect(39,-16,52,5,teal);for(let i=0;i<3;i++)rect(39,-4+i*9,73,2,line);
    })],
    [90,posts('Panukalang proyekto   /   Halimbawa','Isang residente',['“Sang-ayon ako sa proyekto.”'],'Isa pang residente',['“Hindi ako sang-ayon sa','mungkahing ito.”'])],
  ];

  return new Map([
    ...displays.map(([n,f])=>['LS5-ELEM-'+String(n).padStart(3,'0'),f]),
    ['LS5-ELEM-002', figure('Mga tala ni Nena',
      'Mga tala ni Nena. Unang araw sa ALS, unang trabaho, paglipat ng tirahan.',142,g => {
        ['Unang araw sa ALS','Unang trabaho','Paglipat ng tirahan'].forEach((s,i) => {
          g.box(6,37+35*i,308,31,i===1 ? sea : mint);
          g.box(16,48+35*i,8,8,teal);
          g.label(s,36,58+35*i,15);
        });
      })],
    ['LS5-ELEM-007', pair('Pagbati ng dalawang pamilya','Pagmamano','Pagyuko',
      ({oval,fill,stroke})=>{
        fill([[-59,34],[-52,-10],[-32,-10],[-23,34]],blue);
        oval(-43,-24,14,16,line);oval(-37,-21,10,12,tan);
        fill([[17,34],[23,5],[40,8],[56,34]],teal);
        oval(19,-6,15,14,navy);oval(12,-2,10,11,tan);
        stroke([[-39,-4],[-23,7],[-2,-6]],tan,8);
        stroke([[28,14],[9,21],[-2,-2]],tan,7);
        oval(-1,-6,6,4,tan);
      },({oval,fill})=>{
        for(const s of [-1,1]){
          fill([[s*55,34],[s*45,-15],[s*26,-6],[s*32,34]],s<0?blue:teal);
          oval(s*22,-19,14,14,navy);oval(s*16,-14,10,10,tan);
          oval(s*10,-14,1.4,1.4,navy);
        }
      })],
    ['LS5-ELEM-012', figure('Sa isang barangay',
      'May palengke, paaralan, health center at mga tahanan sa isang barangay.',166,g => {
        g.box(0,35,320,131,mint);
        g.box(152,35,16,131,'#b2c5cd');
        g.box(0,93,320,14,'#b2c5cd');
        ['Palengke','Paaralan','Health center','Mga tahanan'].forEach((s,i) => {
          const x = i%2*168+76, y = i<2 ? 40 : 111;
          g.box(x-18,y+11,36,18,'#ffffff');
          g.path([[x-24,y+12],[x,y],[x+24,y+12]],{closed:true,fill:blue});
          if(i===2) {
            g.box(x-2,y+13,4,14,teal);
            g.box(x-7,y+18,14,4,teal);
          } else {
            g.box(x-5,y+16,10,13,teal);
            for(const dx of [-15,9]) g.box(x+dx,y+17,6,7,line);
          }
          g.label(s,x-[32,30,48,46][i],y+46,14,true);
        });
      })],
    ['LS5-ELEM-016', figure('Patakaran sa barangay',
      'Paghiwalayin ang nabubulok at di-nabubulok na basura.',138,g => {
        g.label('Paghiwalayin ang basura',69,55,15,true);
        branch(g,[80,240],62,84);
        ['Nabubulok','Di-nabubulok'].forEach((s,i) => {
          const x = i*160;
          g.box(x+10,84,140,5,teal);
          g.box(x+15,90,130,42,i ? sea : mint);
          g.label(s,x+(i ? 32 : 42),116,15,true);
        });
      })],
    ['LS5-ELEM-023', figure('Timeline ng kasaysayan ng Pilipinas',
      'Apat na patlang para sa mga yugto ng kasaysayan ng Pilipinas mula noon hanggang ngayon.',124,g => {
        for(let i=0;i<4;i++){
          g.box(6+i*84,47,55,40,mint);
          g.label('?',28+i*84,74,21,true,teal);
          if(i<3) arrow(g,65+i*84,67);
        }
        g.label('Noon',6,111,14,true);
        g.label('Ngayon',258,111,14,true);
      })],
    ['LS5-ELEM-032', columns('Si Rosa','Noong bata pa','Ngayon sa ALS',
      ['Takot siyang','magsalita.'],['Aktibo siyang','nagbabahagi.'])],
    ['LS5-ELEM-034', figure('Talaan ni Ben',
      'Talaan ng mahahalagang pangyayari sa buhay ni Ben. Anong detalye ang idaragdag?',135,g => {
        g.box(0,34,320,46,sea);
        g.label('Mahahalagang',10,52,14,true);
        g.label('pangyayari sa buhay',10,71,14,true);
        g.label('Detalye',207,62,15,true);
        g.box(167,34,2,99,line);
        for (const y of [80,106,132]) g.box(0,y,320,1,line);
        for (const y of [99,125]) g.label('?',236,y,16,true);
      })],
    ['LS5-ELEM-049', figure('Plano para sa komunidad',
      'Nagplano ang paaralan at health center ng kampanya sa kalinisan.',136,g => {
        g.box(4,40,152,34,sea);
        g.box(164,40,152,34,sea);
        g.label('Paaralan',48,62,15,true);
        g.label('Health center',192,62,15,true);
        branch(g,[80,240],98,74);
        g.box(38,98,244,34,mint);
        g.label('Kampanya sa kalinisan',78,120,15,true);
      })],
    ['LS5-ELEM-051', location(false)],
    ['LS5-ELEM-062', figure('Mga karanasan ni Ina',
      'Lumipat si Ina ng paaralan, nagpatuloy sa pag-aaral at natutong makibagay.',161,g => {
        ['Lumipat ng paaralan','Nagpatuloy sa pag-aaral','Natutong makibagay'].forEach((s,i) => {
          const y = 41+i*41;
          g.box(41,y,269,32,i===1 ? sea : mint);
          g.label(s,53,y+21,15);
          g.box(11,y+4,24,24,teal);
          g.label(String(i+1),19,y+21,14,true,'#ffffff');
          if(i<2) g.box(22,y+28,2,17,teal);
        });
      })],
    ['LS5-ELEM-067', figure('T-chart ng mga mag-aaral',
      'T-chart na may dalawang blangkong hanay para sa dalawang tradisyon ng pamilya.',161,g => {
        g.label('Mga tradisyon ng pamilya',66,54,15,true);
        g.label('Tradisyon 1',38,80,15,true,blue);
        g.label('Tradisyon 2',198,80,15,true,blue);
        g.box(6,87,308,3,teal);
        g.box(159,62,3,95,teal);
        for (const x of [16,176]) for(const y of [116,144]) g.box(x,y,128,1,'#94b5be');
      })],
    ['LS5-ELEM-077', columns('Mga mungkahing proyekto','Mungkahi 1','Mungkahi 2',
      ['Libreng paglilinis','ng parke'],['Pamimigay ng','hindi nagagamit','na tarpaulin'])],
    ['LS5-ELEM-081', figure('Dalawang mapa ng Pilipinas',
      'Mapa 1 na may mga koordinado. Mapa 2 na may mga karatig na bansa at dagat.',205,g => {
        g.box(0,35,158,167,sea);
        g.box(162,35,158,167,sea);
        g.label('Mapa 1',53,54,15,true,blue);
        g.label('Mapa 2',213,54,15,true,blue);
        for (const x of [64,103]) g.box(x,61,1,112,line);
        for (const y of [87,126]) g.box(40,y,106,1,line);
        islands(g,44,61,2.4);
        // Draw the degree mark so the offline ASCII PDF keeps compact grid labels.
        function coordinate(value,dir,x,y) {
          const cx = x + value.length*7 + 2;
          g.label(value,x,y,12,true);
          g.path([[cx-1.6,y-8],[cx-1,y-9.5],[cx+1,y-9.5],[cx+1.6,y-8],
            [cx+1,y-6.5],[cx-1,y-6.5]],{closed:true,stroke:blue});
          g.label(dir,cx+3,y,12,true);
        }
        coordinate('15','N',6,91);
        coordinate('10','N',6,130);
        coordinate('120','E',45,193);
        coordinate('125','E',86,193);
        islands(g,212,81,1.86);
        g.path([[236,60],[240,61],[236,74],[232,69]],{closed:true,fill:line});
        g.label('Taiwan',246,72,12,true);
        g.label('Dagat',268,87,12,true,blue);
        g.label('Pilipinas',257,101,12,true,blue);
        g.label('Dagat',168,130,12,true,blue);
        g.label('Sulu',172,145,12,true,blue);
        g.path([[163,171],[181,161],[197,150],[217,158],[203,166],[202,188],[163,188]],{closed:true,fill:'#f2d493'});
        g.label('Malaysia',164,181,12,true);
      })],
    ['LS5-ELEM-083', figure('Eksibit sa kasaysayan','Sinaunang pamayanan at mga kilusan para sa kalayaan. Mga larawang halimbawa lamang.',176,g=>{
      g.box(0,34,159,142,gold);g.box(161,34,159,142,sea);
      const a=art(g,77,82),b=art(g,241,82);
      a.house(-21,4,.74);a.house(32,0,.55,teal);a.tree(5,-12);
      b.person(-34,6,blue);b.person(34,6,teal);b.person(0,4,clay);
      b.rect(-17,-41,35,13,white);b.rect(-18,-41,2,39,navy);
      g.label('Sinaunang',40,139,14,true);g.label('pamayanan',36,158,14,true);
      g.label('Mga kilusan para',180,139,14,true);g.label('sa kalayaan',198,158,14,true);
    })],
    ['LS5-ELEM-085', figure('Tsart ng klase',
      'Tatlong sangay ng pambansang pamahalaan. Lehislatibo, Ehekutibo at Hudikatura.',143,g => {
        g.box(43,41,234,32,sea);
        g.label('Pambansang pamahalaan',68,62,15,true);
        branch(g,[52,160,268],73,96);
        ['Lehislatibo','Ehekutibo','Hudikatura'].forEach((s,i) => {
          g.box(1+108*i,96,102,40,mint);
          g.label(s,14+108*i,121,14,true);
        });
      })],
    ['LS5-ELEM-088', location(true)]
  ]);
})();

// Original Elementary LS5 Pag-unawa sa Sarili at Lipunan classroom samples for Set D.
(function(){
const descriptions={
  "91": "Kard ng kasapi. Pangalan ay Lira. Hilig ang pakikinig sa radyo. Pangarap ang maging guro. Blangko ang patlang na “Kakayahan”.",
  "92": "Tala ni Nestor. Noong bata pa siya, sinasamahan siya ng ate sa pagbili. Sa unang buwan sa ALS, gumawa siya ng sariling listahan ng bibilhin. Ngayon, siya na ang namimili at sumusuri ng sukli nang mag-isa.",
  "94": "Tala ni Iko sa dalawang pagsubok. Pagkuha ng sukat ng tela nang mag-isa, tama sa una at tama sa ikalawa. Paggupit ayon sa padron, may gabay sa una at may gabay sa ikalawa.",
  "99": "May ₱900 ang pamilya para sa linggo. Tinatayang gastos sa pagkain ₱600, pamasahe sa pag-aaral ₱200, tubig ₱100 at palamuti sa sala ₱150. Walang dagdag na pondo.",
  "101": "Paggunita sa mga ninuno. Ang pamilya Reyes at pamilya Cruz ay kapwa nagtitipon tuwing Nobyembre sa bulwagan ng barangay. Sama-samang tumitingin sa lumang larawan ang mga Reyes at nakikinig sa kuwento ng lola ang mga Cruz.",
  "106": "Patakaran sa palengke. Panatilihing maluwag ang pasilyo. Bago ang patakaran, sa limang pagbisita tuwing alas-otso ng umaga, apat na beses may harang sa pasilyo. Pagkatapos, sa limang pagbisita sa parehong oras, isang beses may harang.",
  "113": "Dalawang pangyayari. Noong 1898 sa Kawit, Cavite, ipinahayag ang kalayaan ng Pilipinas. Noong 1899 sa Malolos, Bulacan, pinasinayaan ang Unang Republika ng Pilipinas.",
  "117": "May isang kompyuter para sa dalawang mag-aaral. Oras ni Lina mula 2:00 hanggang 2:30 ng hapon. Oras ni Omar mula 2:30 hanggang 3:00 ng hapon. Kapwa kailangang magsumite ngayong araw. Puwedeng humiling ng dagdag na oras sa tagapangasiwa."
},ink='#173651',teal='#08685d',mint='#d7f0e7',white='#ffffff',gold='#fac55e',rust='#8c4226'
function add(n,height,title,paint){
globalThis.ls5Figures.set('LS5-ELEM-'+String(n).padStart(3,'0'),{width:320,height,description:descriptions[n],draw(g){
 const B=(x,y,w,h,c=white)=>g.box(x,y,w,h,c)
 const T=(s,x,y,z=15,b=false,c=ink)=>g.label(s,x,y,z,b,c)
 const F=(pts,fill)=>g.path(pts,{fill,closed:true})
 B(0,0,320,height,'#e9f4f9');B(0,0,320,35,ink);T(title,12,23,16,true,white);T('HALIMBAWA',230,22,12,true,gold)
 const R=(y,cols,rows,h=36)=>rows.forEach((row,i)=>row.forEach((v,j)=>{
 B(cols[j],y+i*h,cols[j+1]-cols[j]-2,h-2,i?white:mint)
 v.split('/').forEach((s,l)=>T(s,cols[j]+7,y+i*h+(v.includes('/')?h/2-4+l*18:h/2+5),15,!i,i?ink:teal))
 }))
 const dot=(x,y,r,c)=>F(Array.from({length:64},(_,k)=>[x+r*Math.cos(k*Math.PI/32),y+r*Math.sin(k*Math.PI/32)]),c)
 paint(B,T,F,R,dot,g)
}})
}
add(91,211,'Kard ng kasapi',(B,T,F,R)=>{
 R(46,[9,122,313],[['Pangalan','Lira'],['Hilig','Makinig sa radyo'],['Pangarap','Maging guro'],['Kakayahan','']],38)
 B(132,188,162,1,ink)
})
add(92,260,'Tala ni Nestor',(B,T,F,R,dot)=>{
 B(9,45,302,205);B(26,59,3,158,teal)
 const data=[['Noong bata pa ako','Kasama ko si Ate sa pamimili.'],['Unang buwan ko sa ALS','Gumawa ako ng sarili kong','listahan ng bibilhin.'],['Ngayon','Mag-isa na akong namimili at','sinusuri ko ang sukli.']]
 data.forEach(([title,...lines],i)=>{let y=[67,123,196][i];dot(27,y-6,7,teal);T(title,46,y,16,true,teal);lines.forEach((s,j)=>T(s,46,y+22+19*j,16))})
})
add(94,202,'Pagsasanay ni Iko',(B,T,F,R)=>{
 R(47,[8,119,216,314],[['Gawain','Unang/subok','Ikalawang/subok'],['Pagsukat ng/tela mag-isa','Tama','Tama'],['Paggupit sa/padron','May gabay','May gabay']],48)
})
add(99,259,'Badyet sa isang linggo',(B,T,F,R)=>{
 B(9,45,302,35,teal);T('Pondo ng pamilya',18,68,17,true,white);T('₱900',214,68,17,true,white)
 R(86,[9,222,313],[['Gastos','Halaga'],['Pagkain','₱600'],['Pamasahe sa pag-aaral','₱200'],['Tubig','₱100'],['Palamuti sa sala','₱150']],28)
 T('Walang dagdag na pondo.',15,246)
})
add(101,231,'Paggunita sa mga ninuno',(B,T,F,R)=>{
 R(45,[7,75,192,315],[['Tala','Reyes','Cruz'],['Buwan','Nobyembre','Nobyembre'],['Lugar','Bulwagan ng/barangay','Bulwagan ng/barangay'],['Gawain','Pagtingin sa/lumang retrato','Pakikinig sa/kuwento ni Lola']],44)
})
add(106,241,'Pasilyo ng palengke',(B,T,F,R)=>{
 B(9,44,302,55);T('Patakaran',18,65,16,true,teal);T('Panatilihing maluwag ang pasilyo.',18,87,16)
 T('Oras ng pagbisita: 8 ng umaga',15,122,16,true)
 R(134,[8,168,234,314],[['Pagbisita','Bago','Matapos'],['Lahat','5','5'],['May harang','4','1']],32)
})
add(113,222,'Pagbuo ng bansa',(B,T,F,R,dot)=>{
 B(9,45,302,167);B(26,66,3,86,teal)
 for(const [y,year,town,a,b] of [[69,'1898','Kawit, Cavite','Ipinahayag ang kalayaan','ng Pilipinas.'],[152,'1899','Malolos, Bulacan','Pinasinayaan ang Unang','Republika ng Pilipinas.']]){
 dot(27,y-5,7,teal);T(year+'  •  '+town,46,y,16,true,teal);T(a,46,y+23,16);T(b,46,y+44,16)}
})
add(117,248,'Gamit ng kompyuter',(B,T,F,R)=>{
 T('Iisang kompyuter • Ngayong hapon',13,60,16,true)
 R(72,[9,124,313],[['Gagamit','Oras'],['Lina','2:00 hanggang 2:30'],['Omar','2:30 hanggang 3:00']],32)
 B(9,175,302,64);T('Parehong magsusumite ngayon.',16,193,15,true)
 T('Maaaring humiling ng dagdag na',16,214);T('oras sa tagapangasiwa.',16,232)
})
})();