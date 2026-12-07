import {collectSkills} from '../../../scripts/agent/build-skills.mjs';
import {writeFile,readFile} from 'node:fs/promises';
import {createHash} from 'node:crypto';
const own=JSON.parse(await readFile(new URL('../package.json',import.meta.url),'utf8'));
const catalog=JSON.parse(await readFile(new URL('../dist/catalog.json',import.meta.url),'utf8'));
if(catalog.cliVersion!==own.version)throw Error('CLI/catalog version mismatch');
for(const [name,version]of Object.entries(catalog.sources)){
 const pkg=JSON.parse(await readFile(new URL('../../'+name.replace('@w-sue/','')+'/package.json',import.meta.url),'utf8'));
 if(pkg.version!==version)throw Error('Source package version changed after asset build: '+name);
}
for(const resource of catalog.resources){
 const hash=createHash('sha256').update(typeof resource.content==='string'?resource.content:JSON.stringify(resource.content)).digest('hex');
 if(hash!==resource.hash)throw Error('Invalid asset hash '+resource.id);
}
await writeFile(new URL('../dist/skills.json',import.meta.url),JSON.stringify(await collectSkills()));
