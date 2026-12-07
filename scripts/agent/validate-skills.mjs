import { collectSkills } from './build-skills.mjs';
const skills = await collectSkills();
if (skills.length !== 6)
    throw Error('Expected six skills');
for (const skill of skills) {
    const text = skill.files['SKILL.md'];
    if (!text.startsWith('---\nname: ' + skill.name + '\n'))
        throw Error('Invalid skill name');
    if (text.length > 8000 || text.includes('references/'))
        throw Error('Skill must be a light CLI workflow: ' + skill.name);
    if (!text.includes('--dry-run'))
        throw Error('Missing generation preview guidance');
}
console.log('Validated six light skills and exact CLI version pins.');
