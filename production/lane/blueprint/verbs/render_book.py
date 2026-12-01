import json
d=json.load(open('data/verbs.json'))['verbs']
groups=[('body','Body and feet'),('manners','Manners and signals'),('talk','Talk, the phone, orders and sends'),('hands','Hands on things and people'),('fight','Fighting'),('vehicle','Vehicles')]
out=[]
for g,title in groups:
    rows=[r for r in d if r['group']==g]
    out.append(f"\n## {title}\n")
    for r in rows:
        core=' (stage 1 core)' if r['core'] else ''
        out.append(f"### {r['verb']}{core}\n")
        out.append(f"- Id: {r['id']}. Stage {r['stage']}. Status: {r['status']}. Source: {r['source']}.")
        out.append(f"- Input: pad {r['pad']}; keys {r['keys']}; talk: {r['talk']}.")
        out.append(f"- Takes: {r['objects']}. Needs: {r['preconditions']}.")
        out.append(f"- Animation family: {r['anim_family']} ({r['clip']}; Unreal band {r['cost']}).")
        out.append(f"- On screen: {r['feedback']}.")
        out.append(f"- Writes (law 1): deed {r['deed']}; facts {r['facts']}. Seen or heard by: {r['seen']}.\n")
open('verbs/BOOK-BODY.md','w').write('\n'.join(out))
core=[r['id'] for r in d if r['core']]
print(len(d),len(core))
# compact list for judges
with open('verbs/VERBS-COMPACT.md','w') as f:
    f.write('# The verb book in one line a verb (for premise judges)\n\nEach line: id | verb | takes | needs | stage | status\n\n')
    for r in d:
        f.write(f"- {r['id']} | {r['verb']} | {r['objects']} | {r['preconditions']} | stage {r['stage']} | {r['status'].split(' (')[0]}\n")
