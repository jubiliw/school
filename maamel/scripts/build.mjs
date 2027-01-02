import fs from 'node:fs';
import {createHash} from 'node:crypto';
import path from 'node:path';
import {execFileSync} from 'node:child_process';
import {createCatalog} from './course-index.mjs';
import {labs} from '../registry.mjs';
const read=p=>fs.readFileSync(p,'utf8');
const assets={};
function add(file,route='/'+file){assets[route]=read(file)}
assets['/ui/kufi-headings.woff']=fs.readFileSync('ui/kufi-headings.woff').toString('base64');
add('vendor/lamejs/lame.all.js');add('vendor/lamejs/LICENSE');add('vendor/lamejs/COPYING');add('vendor/lamejs/COPYING.GPL');add('vendor/noto/LICENSE');add('vendor/acorn/LICENSE');
for(const program of ['word','sheets','python']){const file='ui/scene-'+program+'.webp';assets['/'+file]=fs.readFileSync(file).toString('base64');}
assets['/access/frame.html']=read('access/frame.html').replace('/* QUERY_ENGINE */',()=>read('access/query.mjs').replace('export function queryRows','function queryRows')+'\n'+read('access/query-ui.js'));add('index.html','/');add('backend/admin-ui.mjs','/admin-ui.mjs');
for(const dir of ['ui','studio','office-common',...Object.keys(labs)])for(const file of fs.readdirSync(dir)){
 if(/\.(mjs|css|svg)$/.test(file)&&!file.includes('.test.'))add(dir+'/'+file)
}
import {books} from '../courses/index.mjs';
const catalog=createCatalog(labs,books);
const pythonBridge=read('studio/python-frame.mjs').replace(/\r\n?/g,'\n');
const pythonBridgeHash=createHash('sha256').update(pythonBridge).digest('base64');
assets['/studio/python-frame.html']=read('studio/python-frame.html').replace('<!--BRIDGE-->',()=>'<script>'+pythonBridge+'</script>').replace('<!--RUNTIME-->',()=>'<script type="text/plain" id="runtime">'+[read('vendor/skulpt/skulpt.min.js'),read('vendor/skulpt/skulpt-stdlib.js'),'const maamelTextFiles='+JSON.stringify(read('studio/textfiles.py'))+';const maamelTurtle='+JSON.stringify(read('studio/turtle.py'))+';const maamelTk='+JSON.stringify(read('studio/tkinter.py'))+';const maamelWorkbook='+JSON.stringify(read('studio/openpyxl.py'))+';',read('studio/python-engine.js')].join('\n').replace(/<\/script/gi,'<\\/script')+'</script>');
assets['/vendor/skulpt/LICENSE']=read('vendor/skulpt/LICENSE');
assets['/inventor/android-player.js']=execFileSync(process.env.ESBUILD_BIN||path.resolve('node_modules/.bin/esbuild'),['inventor/android-player-entry.mjs','--bundle','--format=iife','--target=es2019'],{encoding:'utf8'});
assets['/catalog.json']=JSON.stringify(catalog);
for(const lab of catalog){if(!assets['/'+lab.id+'/index.mjs'])throw Error('Missing simulator '+lab.id)}
fs.mkdirSync('.generated',{recursive:true});fs.mkdirSync('dist/server',{recursive:true});fs.mkdirSync('dist/.openai',{recursive:true});
fs.writeFileSync('.generated/assets.mjs','export const pythonBridgeHash='+JSON.stringify(pythonBridgeHash)+';\nexport default '+JSON.stringify(assets));
execFileSync(process.env.ESBUILD_BIN||path.resolve('node_modules/.bin/esbuild'),['worker.mjs','--format=esm','--bundle','--target=es2022','--outfile=dist/server/index.js'],{stdio:'inherit'});
fs.copyFileSync('.openai/hosting.json','dist/.openai/hosting.json');
console.log(catalog.length+' labs; '+catalog.reduce((n,l)=>n+l.tasks.length,0)+' tasks.');
