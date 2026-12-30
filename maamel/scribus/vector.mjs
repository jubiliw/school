const namespace='http://www.w3.org/2000/svg';
const shapes=new Set(['svg','g','rect','circle','ellipse','line','polyline','polygon','path','text','tspan','title','desc']);
const attrs=new Set('width height viewBox preserveAspectRatio x y x1 y1 x2 y2 cx cy r rx ry d points transform fill stroke stroke-width opacity fill-opacity stroke-opacity stroke-linecap stroke-linejoin fill-rule font-size font-family font-weight text-anchor'.split(' '));

export function logoSource(text){
 const doc=new DOMParser().parseFromString(text,'image/svg+xml'),root=doc.documentElement;
 if(doc.doctype||root.localName!=='svg'||root.namespaceURI!==namespace||root.querySelectorAll('*').length>1500)throw Error('اختر رسم SVG بسيطًا.');
 function clean(node){
  if(node.namespaceURI!==namespace||!shapes.has(node.localName))throw Error('صدّر الشعار بأشكال ومسارات SVG بسيطة.');
  const out=document.createElementNS(namespace,node.localName);
  for(const attr of node.attributes){
   if(attrs.has(attr.name)&&!attr.namespaceURI&&!/url\s*\(|[\\;]/i.test(attr.value))out.setAttribute(attr.name,attr.value);
  }
  for(const child of node.childNodes){
   if(child.nodeType===1)out.append(clean(child));
   else if(child.nodeType===3&&['text','tspan','title','desc'].includes(node.localName))out.append(document.createTextNode(child.textContent));
  }return out;
 }
 const svg=clean(root);
 if(!svg.querySelector('rect,circle,ellipse,line,polyline,polygon,path,text'))throw Error('الرسم فارغ.');
 if(!svg.hasAttribute('viewBox')&&Number.parseFloat(svg.getAttribute('width'))>0&&Number.parseFloat(svg.getAttribute('height'))>0)svg.setAttribute('viewBox','0 0 '+Number.parseFloat(svg.getAttribute('width'))+' '+Number.parseFloat(svg.getAttribute('height')));
 return 'data:image/svg+xml;base64,'+btoa(Array.from(new TextEncoder().encode(new XMLSerializer().serializeToString(svg)),b=>String.fromCharCode(b)).join(''));
}
