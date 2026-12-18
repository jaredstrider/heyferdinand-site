/* Home page sky: real stars and Milky Way over the visitor's city, from tonight to sunrise. Credits: assets/sky/CREDITS.txt */
(function(){'use strict';
var root=document.documentElement,cv=document.getElementById('stage');
var RM=matchMedia('(prefers-reduced-motion: reduce)').matches;
/* ---------- place and time ---------- */
var C=[['Auckland','Pacific/Auckland',-36.85,174.76],['Sydney','Australia/Sydney',-33.87,151.21],['Tokyo','Asia/Tokyo',35.68,139.69],['Singapore','Asia/Singapore',1.35,103.82],['Mumbai','Asia/Kolkata',19.08,72.88],['Dubai','Asia/Dubai',25.2,55.27],['Nairobi','Africa/Nairobi',-1.29,36.82],['Cape Town','Africa/Johannesburg',-33.93,18.42],['Johannesburg','Africa/Johannesburg',-26.2,28.05],['Berlin','Europe/Berlin',52.52,13.4],['Lagos','Africa/Lagos',6.52,3.38],['London','Europe/London',51.51,-.13],['São Paulo','America/Sao_Paulo',-23.55,-46.63],['New York','America/New_York',40.71,-74.01],['Chicago','America/Chicago',41.88,-87.63],['Los Angeles','America/Los_Angeles',34.05,-118.24]];
var tz='';try{tz=Intl.DateTimeFormat().resolvedOptions().timeZone}catch(e){}
var off=-new Date().getTimezoneOffset()/4,city=C.filter(function(c){return c[1]===tz})[0]||C.slice().sort(function(a,b){return Math.abs(a[3]-off)-Math.abs(b[3]-off)})[0];
var D=Math.PI/180,sin=Math.sin,cos=Math.cos;
function astro(ms,c){var d=ms/864e5-10957.5,g=(357.529+.98560028*d)*D,q=280.459+.98564736*d,L=(q+1.915*sin(g)+.02*sin(2*g))*D,e=23.439*D,
 ra=Math.atan2(cos(e)*sin(L),cos(L)),dec=Math.asin(sin(e)*sin(L)),gm=(280.46061837+360.98564736629*d)%360,th=(gm+c[3])*D,ph=c[2]*D;
 var M=[-sin(th),cos(th),0,-sin(ph)*cos(th),-sin(ph)*sin(th),cos(ph),cos(ph)*cos(th),cos(ph)*sin(th),sin(ph)];
 var s=[cos(dec)*cos(ra),cos(dec)*sin(ra),sin(dec)],v=[0,1,2].map(function(i){return M[i*3]*s[0]+M[i*3+1]*s[1]+M[i*3+2]*s[2]});
 return {M:M,alt:Math.asin(v[2])/D,az:Math.atan2(v[0],v[1]),dec:dec,sunLon:ra-gm*D}}
var rise,set,az0;
function night(){var t=Date.now(),a=astro(t,city).alt,n,i;rise=0;for(i=1;i<480;i++){n=astro(t+i*18e4,city).alt;if(a<-.8&&n>=-.8){rise=t+i*18e4;break}a=n}
 if(!rise)rise=t+432e5;set=rise-432e5;a=1;for(i=1;i<480;i++){n=astro(rise-i*18e4,city).alt;if(n>-.8&&i>5){set=rise-i*18e4;break}}
 az0=astro(rise,city).az}
var hmFmt={};function hm(ms){var k=city[1],f=hmFmt[k]||(hmFmt[k]=new Intl.DateTimeFormat('en-GB',{hour:'2-digit',minute:'2-digit',timeZone:k}));return f.format(ms)}
/* ---------- gl ---------- */
var gl=cv.getContext('webgl2',{antialias:false,alpha:false,preserveDrawingBuffer:false});
if(!gl)root.classList.add('nogl');
function sh(t,s){var o=gl.createShader(t);gl.shaderSource(o,'#version 300 es\nprecision highp float;\n'+s);gl.compileShader(o);if(!gl.getShaderParameter(o,gl.COMPILE_STATUS))console.error(gl.getShaderInfoLog(o));return o}
function prog(v,f){var p=gl.createProgram();gl.attachShader(p,sh(gl.VERTEX_SHADER,v));gl.attachShader(p,sh(gl.FRAGMENT_SHADER,f));gl.linkProgram(p);var u={},n=gl.getProgramParameter(p,gl.ACTIVE_UNIFORMS);for(var i=0;i<n;i++){var a=gl.getActiveUniform(p,i);u[a.name]=gl.getUniformLocation(p,a.name)}return {p:p,u:u}}
var FS='in vec2 a;void main(){gl_Position=vec4(a,0.,1.);}';
var COM='uniform mat3 M;uniform vec2 R;uniform float az,S,dim,T,dpr,sink;uniform vec4 G;const vec3 BG=vec3(.114,.110,.102);\n#define H0 (R.x<R.y?-.66:-.54)\n'+
'vec3 toCam(vec3 e){vec3 h=e*M;float s=sin(az),c=cos(az);return vec3(h.x*c-h.y*s,h.z,h.x*s+h.y*c);}\n';
var skyF=COM+`uniform sampler2D mw;uniform float sunAlt,sunAz;out vec4 o;
float h1(float n){return fract(sin(n*127.1)*43758.5453);}
float h2(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453);}
float n1(float x){float i=floor(x),f=fract(x);f=f*f*(3.-2.*f);return mix(h1(i),h1(i+1.),f);}
float n2(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h2(i),h2(i+vec2(1,0)),f.x),mix(h2(i+vec2(0,1)),h2(i+vec2(1,1)),f.x),f.y);}
float hill(float a,float k){return (n1(a*5.+k)*.5+n1(a*13.+k*3.)*.28+n1(a*31.+k)*.14+n1(a*90.+k)*.05);}
vec3 sky(vec2 p){vec2 s=p*.5;float n=1.+dot(s,s);vec3 c=vec3(2.*s/n,(1.-dot(s,s))/n);
 float S1=sin(az),C1=cos(az);vec3 h=vec3(c.x*C1+c.z*S1,-c.x*S1+c.z*C1,c.y);
 float alt=asin(clamp(h.z,-1.,1.)),daz=atan(h.x,h.y)-sunAz;daz=atan(sin(daz),cos(daz));
 if(sink>0.){s=(p+vec2(0.,sink))*.5;n=1.+dot(s,s);c=vec3(2.*s/n,(1.-dot(s,s))/n);h=vec3(c.x*C1+c.z*S1,-c.x*S1+c.z*C1,c.y);}
 vec3 e=M*h;float ra=atan(e.y,e.x),dec=asin(clamp(e.z,-1.,1.));
 vec3 m=textureLod(mw,vec2(fract(.5-ra/6.2831853),.5-dec/3.1415927),0.).rgb;
 m=max(m-.16,0.);m=pow(m,vec3(1.35))*1.35*vec3(.86,.95,1.12);
 float tw=smoothstep(-17.,-3.,sunAlt),dw=smoothstep(-9.,1.5,sunAlt);
 float a=max(alt,0.);
 vec3 z=mix(vec3(.012,.018,.040),vec3(.10,.20,.40),tw*.75+dw*.25),hz=mix(vec3(.035,.048,.078),vec3(.62,.66,.72),tw*.45+dw*.55);
 vec3 col=mix(hz,z,1.-exp(-a*3.4));
 col+=m*(1.-tw)*smoothstep(0.,.22,alt)*.95;
 float w=exp(-daz*daz*.62);
 col=mix(col,vec3(.98,.50,.22),tw*w*exp(-a*(8.5-3.*dw))*.86);
 col=mix(col,vec3(1.,.78,.46),dw*exp(-daz*daz*3.2)*exp(-a*13.)*.85);
 col=mix(col,vec3(.66,.36,.44),tw*w*.36*exp(-pow((a-.27)*5.2,2.)));
 float sa=sunAlt*.0174533;float dd=length(vec2(daz,alt-sa));
 col+=vec3(1.,.70,.38)*dw*(exp(-dd*4.5)*.50+exp(-dd*34.)*1.3);
 col+=vec3(1.,.95,.8)*smoothstep(.0155,.0125,dd)*step(0.,alt)*2.5;
 return col;}
void main(){vec2 nd=gl_FragCoord.xy/R*2.-1.;float asp=R.x/R.y;vec2 p=vec2(nd.x*asp,nd.y-H0)*S;
 float px=2.*S/R.y;float y=p.y;float below=step(y,0.);vec2 q=p;
 float tw=smoothstep(-17.,-3.,sunAlt),dw=smoothstep(-9.,1.5,sunAlt);
 if(y<0.){float d=-y;float rip=(n2(vec2(p.x*14./(d+.12),d*150./(d*2.+.25)+T*.25))-.5)+.5*(n2(vec2(p.x*40./(d+.1),d*420./(d*2.+.25)-T*.4))-.5);
  q=vec2(p.x+rip*.010*smoothstep(0.,.2,d),d*1.12+rip*.045*smoothstep(0.,.12,d));}
 vec3 c=sky(vec2(q.x,max(q.y,.0005)));
 float A=q.x+az;float far=.006+.030*hill(A,7.),near=.002+.022*hill(A*1.4,31.);
 vec3 hc=mix(vec3(.020,.026,.040),vec3(.17,.17,.22),tw*.6+dw*.15),nc=mix(vec3(.010,.012,.018),vec3(.055,.055,.070),tw);
 c=mix(c,hc,smoothstep(px,-px,q.y-far));c=mix(c,nc,smoothstep(px,-px,q.y-near));
 float den=smoothstep(.35,.8,n1(A*3.+4.));
 for(int k=0;k<2;k++){float fk=float(k),cs=.0075+.004*fk;float id=floor(A/cs)+fk*991.;float r=h1(id);if(r<.30+.5*den){float lx=(floor(A/cs)+.25+.5*h1(id+5.))*cs,ly=near*(.12+.75*h1(id+9.));
  float dx=(A-lx),dy=(q.y-ly);if(y<0.)dy*=.28;float g=exp(-(dx*dx+dy*dy)/(1.1e-6+.6*px*px))*1.5+exp(-sqrt(dx*dx+dy*dy)/.0024)*.28;
  vec3 lc=mix(vec3(1.,.62,.28),vec3(1.,.86,.66),h1(id+3.));c+=lc*g*(.35+.75*h1(id+7.))*(1.-.75*dw)*(1.-dim)*(y<0.?.5:1.);}}
 if(y<0.){c*=mix(.62,.80,dw);c+=vec3(.004,.006,.010);}
 if(G.w>0.){vec2 g=vec2(nd.x*asp,nd.y)-G.xy;float w=G.w*exp(-dot(g,g)/(G.z*G.z))*smoothstep(-.01,.05,y);c+=(c*1.1+vec3(.010,.016,.026))*min(w,.95);}
 c+=(h2(gl_FragCoord.xy+fract(T))-.5)*.010;
 c=c/(1.+max(max(c.r,max(c.g,c.b))-.85,0.)*.6);
 o=vec4(mix(c,BG,dim),1.);}`;
var VC='vec3 bvc(float b){return b<.3?mix(vec3(.64,.76,1.),vec3(.94,.96,1.),clamp((b+.2)*2.,0.,1.)):mix(vec3(1.,.97,.90),vec3(1.,.68,.42),clamp((b-.3)/1.3,0.,1.));}\n';
var stV=COM+VC+`in vec4 s;uniform float mir,fade;out vec4 c;out float k;
void main(){float r=radians(s.x),d=radians(s.y);vec3 v=toCam(vec3(cos(d)*cos(r),cos(d)*sin(r),sin(d)));
 vec2 p=2.*v.xy/(1.+v.z);float b=pow(2.512,-s.z);p.y-=sink;float alt=sink>0.?p.y:v.y;
 float tw=1.+.28*sin(T*(2.+fract(s.x*7.3)*3.)+s.x*91.)*(1.-smoothstep(0.,.7,alt)*.7);
 c=vec4(bvc(s.w),clamp(.20+1.0*pow(b,.30),0.,1.)*fade*smoothstep(.02,.16,alt)*tw);k=b;
 float gw=0.;if(G.w>0.&&mir<1.){vec2 q=vec2(p.x/S,p.y/S+H0);vec2 g=G.xy-q;gw=G.w*exp(-dot(g,g)/(G.z*G.z));p+=g*min(gw,1.)*.14*S;c.a*=1.+1.5*gw;}
 if(mir>0.){p.y=-p.y/1.12;c.a*=.30;p.x+=.004*sin(T*1.7+s.x*9.)*(-p.y);}
 gl_Position=vec4(p.x/S/(R.x/R.y),p.y/S+H0,0.,1.);if(v.z<-.5||alt<.02)gl_Position=vec4(9.);
 gl_PointSize=(2.0+24.*pow(b,.46))*max(dpr,R.y/900.)*(mir>0.?.8:1.)*(1.+.55*gw);}`;
var stF='in vec4 c;in float k;out vec4 o;void main(){vec2 p=gl_PointCoord*2.-1.;float r=length(p);float a=exp(-r*r*(k>.06?26.:7.))*1.25+(k>.06?exp(-r*5.2)*.42*(1.-r):0.);if(k>.22){vec2 q=abs(p);a+=(exp(-q.x*60.)*exp(-q.y*4.)+exp(-q.y*60.)*exp(-q.x*4.))*.4*(1.-r);}if(r>1.)discard;o=vec4(mix(c.rgb,vec3(1.),exp(-r*r*40.)*.7)*a*c.a,0.);}';
var lnV=COM+'in vec2 s;uniform float fade;out float a;out vec2 q;void main(){float r=radians(s.x),d=radians(s.y);vec3 v=toCam(vec3(cos(d)*cos(r),cos(d)*sin(r),sin(d)));vec2 p=2.*v.xy/(1.+v.z);p.y-=sink;a=smoothstep(.0,.12,p.y)*step(-.2,v.z);q=vec2(p.x/S,p.y/S+H0);gl_Position=vec4(q.x/(R.x/R.y),q.y,0.,1.);}';
var lnF='uniform float fade,near;uniform vec4 G;in float a;in vec2 q;out vec4 o;void main(){vec2 g=G.xy-q;o=vec4(vec3(.62,.79,1.)*a*(fade+near*min(1.,G.w)*exp(-dot(g,g)/.20)),0.);}';
/* the satellite: a point of light with a thin trail. It follows the mouse, or crosses the sky alone */
var saV='in vec4 s;uniform float asp;out vec2 q;void main(){q=s.zw;gl_Position=vec4(s.x/asp,s.y,0.,1.);}';
var trF='in vec2 q;out vec4 o;void main(){float w=1.-abs(q.x);o=vec4(vec3(.72,.84,1.)*w*w*q.y,0.);}';
var hdF='in vec2 q;uniform float fade;out vec4 o;void main(){float r=length(q);if(r>1.)discard;vec2 a=abs(q);float e=(1.-r)*(1.-r);float k=exp(-r*r*900.)*1.6+exp(-r*16.)*.5+e*.085+(exp(-a.y*150.)*exp(-a.x*9.)+exp(-a.x*150.)*exp(-a.y*13.))*.34*(1.-r);o=vec4(mix(vec3(.70,.83,1.),vec3(1.,.98,.94),exp(-r*14.))*k*fade,0.);}';
var P={},buf={},tex={},ready={};
function buffer(n,arr,size){var b=gl.createBuffer();gl.bindBuffer(gl.ARRAY_BUFFER,b);gl.bufferData(gl.ARRAY_BUFFER,new Float32Array(arr),gl.STATIC_DRAW);buf[n]={b:b,n:arr.length/size,s:size}}
function use(p,n,at){gl.useProgram(p.p);var b=buf[n],l=gl.getAttribLocation(p.p,at);gl.bindBuffer(gl.ARRAY_BUFFER,b.b);for(var i=0;i<4;i++)gl.disableVertexAttribArray(i);gl.enableVertexAttribArray(l);gl.vertexAttribPointer(l,b.s,gl.FLOAT,false,0,0)}
function image(n,src,mip){if(tex[n])return;tex[n]=gl.createTexture();var im=new Image();im.onload=function(){gl.bindTexture(gl.TEXTURE_2D,tex[n]);gl.texImage2D(gl.TEXTURE_2D,0,gl.RGB,gl.RGB,gl.UNSIGNED_BYTE,im);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_S,gl.REPEAT);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_T,gl.CLAMP_TO_EDGE);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MAG_FILTER,gl.LINEAR);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MIN_FILTER,mip?gl.LINEAR_MIPMAP_LINEAR:gl.LINEAR);if(mip)gl.generateMipmap(gl.TEXTURE_2D);ready[n]=1;dirty=true};im.src=src}
function bind(u,n,i){gl.activeTexture(gl.TEXTURE0+i);gl.bindTexture(gl.TEXTURE_2D,tex[n]);gl.uniform1i(u,i)}
/* ---------- state ---------- */
var dirty=true,pan=0,panV=0,drag=null,lineA=0,prog1=0,shown=0,t0=performance.now(),clockEl,work=[[0,'You go home. Ferdinand starts.'],[.12,'Reads today’s visits and mail'],[.26,'Matches 6 invoices to 6 parcels'],[.4,'Checks stock at the main depot'],[.54,'Writes the quote for Keystone Pharmacy'],[.68,'Plans Thursday’s post'],[.82,'Puts the work in order for you'],[.95,'Good morning. 4 things are ready.']];
/* ---------- the slow turn and the satellite (home page only for the satellite) ---------- */
var TURN=.015,drift=0,mouse=null,lean=0,sat={x:9,y:0,vx:0,vy:0,on:0,t:[]},dyn=null;
function ss(a,b,v){v=Math.min(1,Math.max(0,(v-a)/(b-a)));return v*v*(3-2*v)}
/* Computers with animations turned off: nothing moves alone. The light follows the mouse, and the sky turns only while the mouse moves. */
var moved=-1e9,stir=-1e9;
addEventListener('pointermove',function(e){if(e.pointerType==='mouse'){mouse={x:e.clientX/innerWidth,y:e.clientY/innerHeight};moved=stir=performance.now()}},{passive:true});
document.documentElement.addEventListener('mouseleave',function(){mouse=null;stir=performance.now()});
if(RM)addEventListener('scroll',function(){stir=performance.now()},{passive:true});
function satellite(dt,T,asp,sc){var hz=(asp<1?-.66:-.54)+.012,tx,ty,f=(T/30+.12)%1,lost=!mouse;
 if(mouse){tx=(mouse.x*2-1)*asp;ty=1-mouse.y*2}else{tx=asp*(1.2-2.4*f);ty=(asp<1?.02:.34)+.30*Math.sin(Math.PI*f)}
 var low=mouse?ss(.02,-.22,ty-hz):0;ty=Math.max(hz,ty);
 var fall=ss(.02,.40,sc);ty+=(hz-ty)*fall;if(lost)tx-=asp*.25*fall;
 if(sat.x===9||lost&&Math.abs(tx-sat.x)>asp*1.9){sat.x=tx;sat.y=ty;sat.vx=sat.vy=0;sat.t=[]}
 var k=mouse?70:16,c=2*Math.sqrt(k);sat.vx+=((tx-sat.x)*k-sat.vx*c)*dt;sat.vy+=((ty-sat.y)*k-sat.vy*c)*dt;sat.x+=sat.vx*dt;sat.y+=sat.vy*dt;
 var to=(1-ss(.27,.44,sc))*(1-low)*(RM&&!mouse?0:1);sat.on+=(to-sat.on)*Math.min(1,dt*7);
 sat.t.unshift([sat.x,sat.y,T]);while(sat.t.length>2&&(T-sat.t[sat.t.length-1][2]>(mouse?(asp<1?.75:1.5):2.6)||sat.t.length>260))sat.t.pop();return hz}
function drawSat(asp,H,d,hz){if(!P.hd){P.hd=prog(saV,hdF);P.tr=prog(saV,trF);dyn=gl.createBuffer()}
 var a=[],t=sat.t,n=t.length,px=2*d/H,i,m;gl.enable(gl.BLEND);gl.blendFunc(gl.ONE,gl.ONE);
 function put(p,data,u){gl.useProgram(p.p);var l=gl.getAttribLocation(p.p,'s');gl.bindBuffer(gl.ARRAY_BUFFER,dyn);gl.bufferData(gl.ARRAY_BUFFER,new Float32Array(data),gl.DYNAMIC_DRAW);for(var i=0;i<4;i++)gl.disableVertexAttribArray(i);gl.enableVertexAttribArray(l);gl.vertexAttribPointer(l,4,gl.FLOAT,false,0,0);gl.uniform1f(p.u.asp,asp);if(p.u.fade)gl.uniform1f(p.u.fade,u);gl.drawArrays(gl.TRIANGLE_STRIP,0,data.length/4)}
 for(m=0;m<2;m++){a=[];/* 0 the light, 1 its reflection in the water */
  var near=m?Math.exp(-Math.pow((sat.y-hz)/.16,2))*.5:1;if(near<.02)continue;var fy=function(y){return m?2*(hz-.012)-y:y};
  for(i=0;i<n;i++){var p=t[Math.max(0,i-1)],q=t[Math.min(n-1,i+1)],dx=p[0]-q[0],dy=p[1]-q[1],l=Math.hypot(dx,dy)||1,f=1-i/(n-1||1),w=px*(asp<1?.5+1.5*f:.8+3.4*f),al=f*f*(asp<1?.62:.95)*sat.on*near,ox=-dy/l*w,oy=dx/l*w;a.push(t[i][0]+ox,fy(t[i][1]+oy),1,al,t[i][0]-ox,fy(t[i][1]-oy),-1,al)}
  if(n>3)put(P.tr,a,0);
  var s=px*(asp<1?62:Math.max(150,H/d*.17)),x=sat.x,y=fy(sat.y),sy=m?s*2.2:s;put(P.hd,[x-s,y-sy,-1,-1,x+s,y-sy,1,-1,x-s,y+sy,-1,1,x+s,y+sy,1,1],sat.on*near)}}
function when(p){var a=Math.max(set+.22*(rise-set),rise-9*36e5),b=rise+66e4;return a+(b-a)*p}
function size(){var d=Math.min(devicePixelRatio||1,innerWidth>2200?1:1.75),w=Math.round(innerWidth*d),h=Math.round(innerHeight*d);if(cv.width!==w||cv.height!==h){cv.width=w;cv.height=h;dirty=true}return d}
/* On the other pages the sky sits behind the title only: tonight, no dimming, no sunrise. */
var last=document.getElementById('last'),still=!last;
var talk=document.getElementById('talk'),lastTop=1,talkEnd=0,timeEls=document.querySelectorAll('[data-time]'),clockB=null,clockT=null,lastClock='',lastZero='';
function measure(){if(still)return;lastTop=Math.max(1,last.offsetTop);talkEnd=talk?talk.offsetTop+talk.offsetHeight:0;dirty=true}
measure();
if(!still&&typeof ResizeObserver!=='undefined'){new ResizeObserver(measure).observe(document.body)}
document.addEventListener('ferd-kind',measure);
function dimAt(){if(still)return 0;var vh=innerHeight,y=scrollY,end=lastTop,s=talk?talkEnd-vh*.9:vh*.16;var a=Math.min(1,Math.max(0,(y-s)/(vh*.6))),b=Math.min(1,Math.max(0,(y-(end-vh*1.0))/(vh*.8)));return Math.max(0,a-b)*.84}
function prg(){if(still)return 0;return Math.min(1,Math.max(0,scrollY/lastTop))}
function ui(p){if(!clockEl)return;var ms=when(p),w=work[0][1];work.forEach(function(x){if(p>=x[0])w=x[1]});var t=hm(ms),key=t+'\0'+w;if(key!==lastClock){lastClock=key;if(!clockB){clockEl.textContent='';clockB=document.createElement('b');clockT=document.createTextNode('');clockEl.append(clockB,clockT)}clockB.textContent=t;clockT.nodeValue=w}clockEl.classList.toggle('on',p>.02&&p<.985);var z=hm(when(0));if(z!==lastZero){lastZero=z;timeEls.forEach(function(e){e.textContent=z})}}
var was=0;
function frame(now){requestAnimationFrame(frame);if(RM&&now-stir<2500)dirty=true;var dt=Math.min(.05,Math.max(0,(now-was)/1000));was=now;if(document.hidden||still&&scrollY>innerHeight*.75)return;var tgt=prg();if(RM)prog1=tgt;else prog1+=(tgt-prog1)*.12;if(Math.abs(tgt-prog1)<1e-4)prog1=tgt;var dim=dimAt(),T=(now-t0)/1000;
 if(Math.abs(prog1-shown)>2e-4||dirty){ui(prog1);shown=prog1}
 if(!gl)return;if(!drag){pan+=panV;panV*=.94}lineA+=((drag?1:0)-lineA)*.06;
 if(RM&&!dirty&&!drag&&prog1===shown&&lineA<.01&&frame.d===dim)return;frame.d=dim;if(dim>=.84&&!dirty&&(frame.k=(frame.k||0)+1)%6)return;
 var d=size(),W=cv.width,H=cv.height,asp=W/H;gl.viewport(0,0,W,H);gl.disable(gl.BLEND);var ms=when(prog1)+(RM?0:(1-prog1)*T*12e3),tT=RM?0:T;
 if(!ready.mw)return;var a=astro(ms,city),S=asp<1?.74:.62,top=prog1<.5||still,sc=scrollY/innerHeight,az,G=[0,0,1,0],hz=0,sink=top&&!RM&&!still&&!talk?.62*ss(.04,1,sc):0;
  if(top&&(!RM||mouse)){if(!drag)drift+=TURN*(asp<1?1:2)*dt*(RM?1-ss(300,1500,now-moved):1);lean+=((mouse?(mouse.x-.5)*.10:0)-lean)*Math.min(1,dt*3)}
  az=az0-(asp>1?.30*Math.min(asp*S,1.4)/1:.1)+pan+(!top?0:drift+lean+(still||RM||talk?0:.22*Math.min(1.2,sc)));
  if(!still&&sc<1.1&&(!RM||mouse||sat.on>.01)){hz=satellite(dt,T,asp,sc);G=[sat.x,sat.y,asp<1?.30:.44,sat.on*(asp<1?1:1.7)]}
  function com(p,f){var u=p.u;gl.uniformMatrix3fv(u.M,false,a.M);gl.uniform2f(u.R,W,H);gl.uniform1f(u.az,az);gl.uniform1f(u.S,S);if(u.dim)gl.uniform1f(u.dim,dim);if(u.T)gl.uniform1f(u.T,tT);if(u.sink)gl.uniform1f(u.sink,sink);if(u.G)gl.uniform4f(u.G,G[0],G[1],G[2],G[3]);if(u.dpr)gl.uniform1f(u.dpr,d);if(u.fade)gl.uniform1f(u.fade,f)}
  use(P.sky,'quad','a');com(P.sky);gl.uniform1f(P.sky.u.sunAlt,a.alt);gl.uniform1f(P.sky.u.sunAz,a.az);bind(P.sky.u.mw,'mw',0);gl.drawArrays(gl.TRIANGLES,0,3);
  var k=(1-Math.min(1,Math.max(0,(a.alt+15)/11)))*(1-dim);if(k>.01&&buf.stars){gl.enable(gl.BLEND);gl.blendFunc(gl.ONE,gl.ONE);use(P.st,'stars','s');com(P.st,k);gl.uniform1f(P.st.u.mir,0);gl.drawArrays(gl.POINTS,0,buf.stars.n);gl.uniform1f(P.st.u.mir,1);gl.drawArrays(gl.POINTS,0,Math.min(1600,buf.stars.n));
   if(buf.lines){use(P.ln,'lines','s');com(P.ln,k*(.05+.34*lineA));gl.uniform1f(P.ln.u.near,asp<1?0:k*.8);gl.drawArrays(gl.LINES,0,buf.lines.n)}}
 if(G[3]>.01)drawSat(asp,H,d,hz);
 dirty=false;root.dataset.ready='1'}
function load(){if(!gl)return;{if(!P.sky){P.sky=prog(FS,skyF);P.st=prog(stV,stF);P.ln=prog(lnV,lnF)}image('mw','/assets/sky/milkyway-'+(gl.getParameter(gl.MAX_TEXTURE_SIZE)>=8192&&innerWidth*Math.min(devicePixelRatio||1,1.75)>2200?'8k':'4k')+'.webp')}}
clockEl=document.getElementById('clock');
if(gl){buffer('quad',[-1,-1,3,-1,-1,3],2);['stars','lines'].forEach(function(n){fetch('/assets/sky/'+n+'.json').then(function(r){return r.json()}).then(function(a){buffer(n,a,n==='stars'?4:2);dirty=true})})}
/* ---------- whose sky ---------- */
var sel=document.getElementById('city'),said=document.getElementById('whose'),KEY='ferdinand-city',started=false;
/* The city menu: our own glass list, because the list of the computer does not take our look. */
var pop=document.getElementById('cities'),typed='',typedAt=0;
function list(){if(!pop)return;pop.textContent='';var a=C.slice().sort(function(a,b){return a[0].localeCompare(b[0])});pop.style.setProperty('--rows',Math.ceil(a.length/2));
 a.forEach(function(c){var o=document.createElement('span');o.setAttribute('role','option');o.tabIndex=-1;o.textContent=c[0];o.setAttribute('aria-selected',String(c===city));o.addEventListener('click',function(){pick(c)});pop.append(o)})}
function pick(c){try{localStorage.setItem(KEY,c[0])}catch(e){}at(c,'own');shut(true)}
function opts(){return [].slice.call(pop.children)}
function shut(back){if(!pop||pop.hidden)return;pop.hidden=true;sel.setAttribute('aria-expanded','false');if(back)sel.focus({preventScroll:true})}
/* Light bends at the edge of the glass. Only Chrome and Edge can draw this; other browsers get the same glass without the bend. */
function bend(){var ua=navigator.userAgentData;if(!ua||!ua.brands.some(function(b){return b.brand==='Chromium'}))return;
 var w=pop.offsetWidth,h=pop.offsetHeight,r=parseFloat(getComputedStyle(pop).borderTopLeftRadius)||24,z=26,c=document.createElement('canvas'),x=c.getContext('2d'),m,i,j;if(bend.k===w+'x'+h)return;bend.k=w+'x'+h;c.width=w;c.height=h;m=x.createImageData(w,h);
 for(j=0;j<h;j++)for(i=0;i<w;i++){var px=i+.5-w/2,py=j+.5-h/2,qx=Math.abs(px)-w/2+r,qy=Math.abs(py)-h/2+r,ax=Math.max(qx,0),ay=Math.max(qy,0),l=Math.hypot(ax,ay),d=-(l+Math.min(Math.max(qx,qy),0)-r),nx=l?ax/l:qx>qy?1:0,ny=l?ay/l:qx>qy?0:1,t=Math.max(0,1-d/z),k=t*t*t,o=(j*w+i)*4;
  m.data[o]=128-127*k*nx*Math.sign(px);m.data[o+1]=128-127*k*ny*Math.sign(py);m.data[o+2]=128;m.data[o+3]=255}
 x.putImageData(m,0,0);var old=document.getElementById('lg-s');if(old)old.remove();
 var b=document.createElement('div');b.id='lg-s';b.style.cssText='position:absolute;width:0;height:0;overflow:hidden';b.innerHTML='<svg width="0" height="0" aria-hidden="true"><filter id="lg" x="0" y="0" width="'+w+'" height="'+h+'" filterUnits="userSpaceOnUse" primitiveUnits="userSpaceOnUse" color-interpolation-filters="sRGB"><feGaussianBlur in="SourceGraphic" stdDeviation="3.5" result="b"/><feImage href="'+c.toDataURL()+'" x="0" y="0" width="'+w+'" height="'+h+'" preserveAspectRatio="none" result="m"/><feDisplacementMap in="b" in2="m" scale="84" xChannelSelector="R" yChannelSelector="G"/></filter></svg>';
 document.body.append(b);pop.style.backdropFilter='url(#lg) saturate(1.7) brightness(.82)'}
function open(){list();pop.hidden=false;sel.setAttribute('aria-expanded','true');pop.style.maxHeight=Math.max(180,sel.getBoundingClientRect().top-84)+'px';bend();var o=pop.querySelector('[aria-selected=true]')||pop.firstChild;if(o)o.focus({preventScroll:true})}
/* how: 'ip' = worked out from the visitor's address, 'own' = they picked it, 'guess' = time zone only */
function at(c,how){city=c;pan=0;var cn=document.getElementById('cityname');if(cn)cn.textContent=c[0];list();night();dirty=true;ui(prog1)}
function start(){if(started)return;started=true;load();requestAnimationFrame(frame)}
if(sel&&pop){sel.addEventListener('click',function(){if(pop.hidden)open();else shut(true)});
 sel.addEventListener('keydown',function(e){if(pop.hidden&&(e.key==='ArrowDown'||e.key==='ArrowUp')){e.preventDefault();open()}});
 pop.addEventListener('keydown',function(e){var a=opts(),i=a.indexOf(document.activeElement),n=a.length,r=Math.ceil(n/2),k=e.key,to=-1;
  if(k==='Escape'){e.preventDefault();return shut(true)}if(k==='Tab')return shut(false);if(k==='Enter'||k===' '){e.preventDefault();if(a[i])a[i].click();return}
  if(k==='ArrowDown')to=Math.min(n-1,i+1);else if(k==='ArrowUp')to=Math.max(0,i-1);else if(k==='ArrowRight')to=Math.min(n-1,i+r);else if(k==='ArrowLeft')to=Math.max(0,i-r);else if(k==='Home')to=0;else if(k==='End')to=n-1;
  else if(k.length===1&&!e.metaKey&&!e.ctrlKey){var t=Date.now();typed=t-typedAt<700?typed+k:k;typedAt=t;to=a.findIndex(function(o){return o.textContent.toLowerCase().indexOf(typed.toLowerCase())===0})}
  if(to>=0){e.preventDefault();a[to].focus()}});
 document.addEventListener('pointerdown',function(e){if(!e.target.closest('.pick-w'))shut(false)});
 addEventListener('scroll',function(){if(!pop.hidden&&sel.getBoundingClientRect().top<260)shut(false)},{passive:true});addEventListener('resize',function(){shut(false)})}
var hero=document.getElementById('top');
[hero,last].filter(Boolean).forEach(function(el){el.addEventListener('pointerdown',function(e){if(e.target.closest('a,button,.cities,.kinds,.hero-card')||!gl)return;drag={x:e.clientX,id:e.pointerId}});});
addEventListener('pointermove',function(e){if(!drag||e.pointerId!==drag.id)return;var dx=e.clientX-drag.x;drag.x=e.clientX;var k=-1.5*dx/innerWidth;pan+=k;panV=k*.5;dirty=true;getSelection&&getSelection().removeAllRanges()});
['pointerup','pointercancel'].forEach(function(n){addEventListener(n,function(){drag=null})});
addEventListener('resize',measure);
var own='';try{own=localStorage.getItem(KEY)||''}catch(e){}
own=C.filter(function(c){return c[0]===own})[0];
if(own){at(own,'own');start()}else{at(city,'guess');start();
 fetch('/api/where').then(function(r){return r.ok?r.json():null}).then(function(w){
  if(w&&w.city&&w.lat!==null&&w.lon!==null&&w.tz&&Math.abs(w.lat)<64){new Intl.DateTimeFormat('en-GB',{timeZone:w.tz});
   var c=[w.city,w.tz,w.lat,w.lon];C=C.filter(function(x){return x[0]!==w.city});C.push(c);at(c,'ip')}
 }).catch(function(){})}
})();
