// Procedural illustration adapted from the preserved standalone prototype.
// This is an interpretive mesh, not a photogrammetry scan.
function vec(x,y,z){return [x,y,z]}function addTri(out,a,b,c,color){out.push({a,b,c,color})}function quad(out,a,b,c,d,color){addTri(out,a,b,c,color);addTri(out,a,c,d,color)}
function box(out,cx,cy,cz,w,h,d,color){let x=cx-w/2,X=cx+w/2,y=cy-h/2,Y=cy+h/2,z=cz-d/2,Z=cz+d/2;quad(out,vec(x,y,Z),vec(X,y,Z),vec(X,Y,Z),vec(x,Y,Z),color);quad(out,vec(X,y,z),vec(x,y,z),vec(x,Y,z),vec(X,Y,z),color);quad(out,vec(X,y,Z),vec(X,y,z),vec(X,Y,z),vec(X,Y,Z),color);quad(out,vec(x,y,z),vec(x,y,Z),vec(x,Y,Z),vec(x,Y,z),color);quad(out,vec(x,Y,Z),vec(X,Y,Z),vec(X,Y,z),vec(x,Y,z),color);quad(out,vec(x,y,z),vec(X,y,z),vec(X,y,Z),vec(x,y,Z),color)}
function lathe(out,rings,n,color){for(let r=0;r<rings.length-1;r++){let [y0,rx0,rz0]=rings[r],[y1,rx1,rz1]=rings[r+1];for(let i=0;i<n;i++){let a=i*2*Math.PI/n,b=(i+1)*2*Math.PI/n;let p=vec(Math.sin(a)*rx0,y0,Math.cos(a)*rz0),q=vec(Math.sin(b)*rx0,y0,Math.cos(b)*rz0),u=vec(Math.sin(b)*rx1,y1,Math.cos(b)*rz1),v=vec(Math.sin(a)*rx1,y1,Math.cos(a)*rz1);quad(out,p,q,u,v,typeof color==='function'?color(r,i):color)}}}
function ellipsoid(out,c,r,col,lat=9,lon=13){for(let i=0;i<lat;i++){let p0=-Math.PI/2+i*Math.PI/lat,p1=-Math.PI/2+(i+1)*Math.PI/lat;for(let j=0;j<lon;j++){let a=j*2*Math.PI/lon,b=(j+1)*2*Math.PI/lon;let pt=(p,t)=>vec(c[0]+r[0]*Math.cos(p)*Math.sin(t),c[1]+r[1]*Math.sin(p),c[2]+r[2]*Math.cos(p)*Math.cos(t));quad(out,pt(p0,a),pt(p0,b),pt(p1,b),pt(p1,a),col)}}}
function rod(out,a,b,r,col,n=10){let d=[b[0]-a[0],b[1]-a[1],b[2]-a[2]],len=Math.hypot(...d);d=d.map(v=>v/len);let cross=Math.abs(d[1])>.9?[1,0,0]:[0,1,0],u=[d[1]*cross[2]-d[2]*cross[1],d[2]*cross[0]-d[0]*cross[2],d[0]*cross[1]-d[1]*cross[0]],ul=Math.hypot(...u);u=u.map(v=>v/ul);let v=[d[1]*u[2]-d[2]*u[1],d[2]*u[0]-d[0]*u[2],d[0]*u[1]-d[1]*u[0]];for(let i=0;i<n;i++){let t=i*2*Math.PI/n,s=(i+1)*2*Math.PI/n;let p=(o,k)=>vec(o[0]+r*(u[0]*Math.cos(k)+v[0]*Math.sin(k)),o[1]+r*(u[1]*Math.cos(k)+v[1]*Math.sin(k)),o[2]+r*(u[2]*Math.cos(k)+v[2]*Math.sin(k)));quad(out,p(a,t),p(a,s),p(b,s),p(b,t),col)}}
function taperedBox(out,y0,y1,w0,w1,d0,d1,col){let a=[[-w0/2,y0,d0/2],[w0/2,y0,d0/2],[w0/2,y0,-d0/2],[-w0/2,y0,-d0/2]],b=[[-w1/2,y1,d1/2],[w1/2,y1,d1/2],[w1/2,y1,-d1/2],[-w1/2,y1,-d1/2]];for(let i=0;i<4;i++)quad(out,a[i],a[(i+1)%4],b[(i+1)%4],b[i],col);quad(out,b[0],b[1],b[2],b[3],col)}
// The costume is an illustrative mesh based on the supplied front and back photos.
 // The reference garment stays visually unchanged; contemporary craft is shown as sourced context.
function costumeRibbon(out,points,width,base,edge,pattern){
 for(let i=0;i<points.length-1;i++){
  const a=points[i],b=points[i+1],dx=b[0]-a[0],dy=b[1]-a[1],len=Math.hypot(dx,dy),nx=-dy/len,ny=dx/len;
  const p=(x,t,z)=>[a[0]+dx*t+nx*x,a[1]+dy*t+ny*x,a[2]+(b[2]-a[2])*t+z];
  quad(out,p(-width/2,0,0),p(width/2,0,0),p(width/2,1,0),p(-width/2,1,0),base);
  for(const side of [-1,1])quad(out,p(side*width*.43,0,.006),p(side*width*.49,0,.006),p(side*width*.49,1,.006),p(side*width*.43,1,.006),edge);
  const steps=Math.max(1,Math.floor(len/.085));
  for(let j=0;j<steps;j++){
   const t=(j+.5)/steps,r=width*.24;
   quad(out,p(0,t-.032,.012),p(r,t,.012),p(0,t+.032,.012),p(-r,t,.012),pattern);
   if(j%2===0){quad(out,p(-r*.72,t-.015,.014),p(0,t,.014),p(-r*.72,t+.015,.014),p(-r*1.1,t,.014),edge);quad(out,p(r*.72,t-.015,.014),p(r*1.1,t,.014),p(r*.72,t+.015,.014),p(0,t,.014),edge)}
  }
 }
}
export function clothingMesh(){
 const m=[],green='#62a632',fold='#57962f',shadow='#4d852b',orange='#c96a23',red='#923d32',gold='#e5b05a',dark='#171b19';
 // Shoes and white underskirt remain visible below the long green tunic.
 for(const x of [-.18,.18]){rod(m,[x,-1.34,0],[x,-1.58,0],.105,dark,8);ellipsoid(m,[x,-1.61,.08],[.14,.09,.22],dark,7,10)}
 lathe(m,[[-1.53,.40,.32],[-1.41,.43,.34],[-1.27,.40,.32]],24,'#e5dfcc');
 for(const y of [-1.5,-1.43])lathe(m,[[y,.41,.33],[y+.024,.42,.34]],24,y<-1.45?red:gold);
 // A flared, slightly irregular hem and fitted upper body avoid the cone silhouette.
 const rings=[[-1.34,.64,.43],[-1.29,.68,.45],[-1.02,.61,.41],[-.67,.54,.37],[-.30,.45,.33],[-.08,.36,.30],[.19,.32,.29],[.47,.34,.31],[.76,.39,.31],[.91,.28,.25]];
 lathe(m,rings,36,(r,i)=>i%9===0?shadow:i%3===0?fold:green);
 for(const y of [-1.33,-1.29])lathe(m,[[y,.66,.44],[y+.015,.665,.445]],36,y<-1.31?gold:red);
 // Long sleeves are tapered in sections, with separate shoulders and cuffs.
 for(const side of [-1,1]){
  ellipsoid(m,[side*.40,.77,0],[.18,.19,.28],green,7,10);
  rod(m,[side*.44,.76,0],[side*.58,.27,.015],.145,fold,10);
  rod(m,[side*.58,.28,.015],[side*.65,-.28,.035],.115,green,10);
  rod(m,[side*.65,-.28,.035],[side*.66,-.43,.04],.092,green,10);
  rod(m,[side*.65,-.40,.04],[side*.66,-.43,.04],.102,gold,10);
  ellipsoid(m,[side*.66,-.52,.055],[.07,.11,.07],dark,6,8);
 }
 // Neck, black display mannequin, and layered orange headscarf.
 rod(m,[0,.85,0],[0,1.05,0],.115,dark,10);
 ellipsoid(m,[0,1.29,0],[.205,.31,.19],dark,10,16);
 lathe(m,[[1.51,.21,.19],[1.60,.25,.24],[1.67,.13,.13],[1.69,.02,.02]],18,orange);
 for(const side of [-1,1]){
  const x=side*.20;
  quad(m,[x,1.57,.12],[side*.31,1.42,.23],[side*.29,1.09,.26],[side*.16,1.18,.28],orange);
  quad(m,[side*.31,1.42,.22],[side*.38,1.29,.12],[side*.28,.96,.18],[side*.29,1.09,.27],side<0?'#a84b20':'#db772b');
  quad(m,[side*.19,1.58,-.12],[side*.32,1.39,-.14],[side*.34,1.08,-.16],[side*.20,1.17,-.19],orange);
 }
 // Neck opening and vertical front borders.
 costumeRibbon(m,[[-.19,.90,.314],[0,.65,.337],[.19,.90,.314]],.026,red,gold,gold);
 for(const x of [-.39,.39])costumeRibbon(m,[[x*.64,-.15,.34],[x,-.68,.40],[x*1.30,-1.28,.45]],.026,red,gold,gold);
 // Cross-body embroidered panel, matching the strongest detail in the front photo.
 costumeRibbon(m,[[.43,.91,.36],[.29,.63,.39],[.07,.33,.41],[-.17,.06,.42],[-.31,-.21,.42]],.20,red,gold,'#f3bd65');
 // Wide waist band wraps around the body; the front gets repeated woven motifs.
 lathe(m,[[-.21,.37,.34],[.03,.37,.34]],36,red);
 for(const y of [-.18,-.13,-.04,.015])lathe(m,[[y,.375,.345],[y+.012,.375,.345]],36,gold);
 costumeRibbon(m,[[-.33,-.10,.365],[.33,-.10,.365]],.065,red,gold,gold);
 // The back photo suggests a long panel descending from the left shoulder.
 costumeRibbon(m,[[-.36,.88,-.35],[-.25,.44,-.38],[-.08,-.05,-.39],[.15,-.63,-.43],[.33,-1.05,-.45]],.17,red,gold,gold);
 // Necklace strands hang in front of the bodice.
 for(const spread of [.12,.17]){
  rod(m,[-spread,.90,.34],[-spread*.7,.15,.44],.012,spread<.15?gold:red,6);
  rod(m,[-spread*.7,.15,.44],[0,-.27,.47],.012,spread<.15?gold:red,6);
  rod(m,[0,-.27,.47],[spread*.7,.15,.44],.012,spread<.15?gold:red,6);
  rod(m,[spread*.7,.15,.44],[spread,.90,.34],.012,spread<.15?gold:red,6);
 }
 box(m,0,-.23,.48,.10,.13,.025,'#173a45');
 return m;
}
