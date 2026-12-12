import assert from 'node:assert/strict'
import test from 'node:test'
import {grade,sample,mix,trimEnd,readProject,endTime} from './model.mjs'
import {pack,wav} from '../av/model.mjs'
test('forest project retains independently edited pitch, timing and exported samples',()=>{
 const tracks=Array.from({length:5},(_,i)=>trimEnd({pcm:pack(sample(i)),name:'مسار '+i,gain:.6,speed:i===1?1.5:1,pitch:i===2?4:0,offset:i/50},1))
 const pcm=mix(tracks),exported={name:'G5.S2.2.1_Sample2.wav',pcm:pack(pcm)}
 assert.ok(tracks.every(t=>Math.abs(endTime(t)-1)<.001))
 const restored=readProject(JSON.stringify({format:'maamel-audio-1',tracks}))
 assert.equal(grade({tracks:restored,exported}).score,100)
 assert.equal(new TextDecoder().decode(wav(pcm).slice(0,4)),'RIFF')
 restored[2].pitch=0
 assert.notDeepEqual(mix(restored),pcm)
 assert.ok(grade({tracks:restored,exported}).score<100)
 assert.throws(()=>trimEnd(tracks[1],0))
 assert.throws(()=>readProject(JSON.stringify({format:'maamel-audio-1',tracks:[{...tracks[0],speed:0}]})))
})
