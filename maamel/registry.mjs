import * as access from './access/model.mjs';
import * as forms from './forms/model.mjs';
import * as canva from './canva/model.mjs';
import * as video from './video/model.mjs';
import * as vex from './vex/model.mjs';
import * as mail from './mail/model.mjs';
import * as python from './python/model.mjs';
import * as kodu from './kodu/model.mjs';
import * as siteslab from './siteslab/model.mjs';
import * as cad from './cad/model.mjs';
import * as clipchamp from './clipchamp/model.mjs';
import * as blog from './blog/model.mjs';
import * as cloud from './cloud/model.mjs';
import * as teams from './teams/model.mjs';
import * as audacity from './audacity/model.mjs';
import * as windows from './windows/model.mjs';
import * as word from './word/model.mjs';
import * as slides from './slides/model.mjs';
import * as sheets from './sheets/model.mjs';
import * as scratch from './scratch/model.mjs';
import * as robot from './robot/model.mjs';
import * as web from './web/model.mjs';
import * as media from './media/model.mjs';
import * as review from './review/model.mjs';
import * as av from './av/model.mjs';
import * as ai from './ai/model.mjs';
import * as localwp from './localwp/model.mjs';
import * as gdrive from './gdrive/model.mjs';
import * as logic from './logic/model.mjs';
import * as freeplane from "./freeplane/model.mjs";
import * as notebook from "./notebook/model.mjs";
import * as html from "./html/model.mjs";
import * as gimp from "./gimp/model.mjs";
import * as pencil2d from "./pencil2d/model.mjs";
import * as scribus from "./scribus/model.mjs";
export const labs={scribus,pencil2d,gimp,html,notebook,freeplane,logic,gdrive,localwp,access,forms,canva,video,vex,mail,python,kodu,siteslab,cad,clipchamp,blog,cloud,teams,audacity,windows,word,slides,sheets,scratch,robot,web,media,av,ai,review};
export function validateLab(lab,task){return Object.hasOwn(labs,lab)&&labs[lab].tasks.some(t=>t.id===task)}
export function initial(lab,task){if(!Object.hasOwn(labs,lab))throw Error('مختبر غير معروف');return labs[lab].initial(task)}
export function grade(lab,state,task){if(!validateLab(lab,task))throw Error('نشاط غير معروف');return labs[lab].grade(state,task)}
