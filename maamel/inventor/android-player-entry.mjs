import {playPhone} from './phone-player.mjs';
const project=JSON.parse(document.getElementById('project').textContent);
document.title=project.name;
playPhone(document.getElementById('app'),project);
