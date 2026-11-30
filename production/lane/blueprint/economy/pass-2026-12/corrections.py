import run_checks as r
C = [
 ('re-run as written', {}),
 ('C1 third car deposit once', {'fix_terms': True}),
 ('C2 other firm repay at its rate', {'fix_other_rate': True}),
 ('C3 learners from the first repeat (lifts)', {'learners_early': True}),
 ("C4 Widow's tax until a post", {'widow_tax': True}),
 ('C5 keys two weeks after the deal', {'keys_delay': 2}),
 ('C6 share credited at what was paid', {'credit_paid': True}),
 ('C7 solicitor at rung 3 (paper)', {'rung3_paper': True}),
 ("C8 bank reads Mickey's weeks too", {'mickey_weeks': 8, 'mickey_clean': 8.0}),
]
ALL = {}
for _, c in C[1:]: ALL.update(c)
C.append(('all corrections', ALL))
styles = ['honest','racketeer','mix','builder','greedy','hoarder','focused']
def main():
    print('| Run | ' + ' | '.join(styles) + ' |')
    print('|---|' + '---|'*len(styles))
    res = {}
    for name, cfg in C:
        out = r.run(cfg)
        res[name] = out
        cells = []
        for st in styles:
            v = out[st]
            a = v['agreed']; s = v['shop']
            cells.append(f"{s if s<99 else '-'}/{a if a<99 else '-'}/£{v['w26']:,.0f}")
        print(f"| {name} | " + ' | '.join(cells) + ' |')
    import pickle; pickle.dump({k:{s:{kk:vv for kk,vv in v.items() if kk!='log'} for s,v in o.items()} for k,o in res.items()}, open('corr.pkl','wb'))
    o = res['all corrections']
    for st in styles: print(st, o[st]['log'][:3], 'tests', o[st]['T1'], o[st]['T2'], o[st]['mp02'], 'minbook', round(o[st]['minbook']))

if __name__=='__main__':
    main()
