import {mountEditor} from '../scratch/editor.mjs';
import {initial} from './model.mjs';
export function mount(host,state,onChange,task){return mountEditor(host,state,onChange,'robot',()=>initial(typeof task==='string'?task:task?.id));}
