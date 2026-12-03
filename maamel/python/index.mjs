import {mount as openEditor} from '../studio/code.mjs';
export function mount(host,state,change){return openEditor(host,state,change,'python');}
