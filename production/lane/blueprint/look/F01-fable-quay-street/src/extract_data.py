# Reads the game's data files (read only) and writes the part of them Quay Street's picture needs
# as one JS constant. Nothing here is invented: every row is copied from the repository's data.
import json, sys
R = '/home/claude/tools2/'
m = json.load(open(R + 'data/map.json'))
tune = json.load(open(R + 'data/tune.json'))
look = json.load(open(R + 'data/look.json'))
lw = json.load(open(R + 'data/light-weather.json'))
places = json.load(open(R + 'data/places.json'))
rooms = json.load(open(R + 'data/rooms.json'))
stands = json.load(open(R + 'test/oracles/A4a/s01-places.json'))
veh = json.load(open(R + 'data/vehicles.json'))
X0, X1, Y0, Y1 = -60, 560, -60, 110
def r3(v): return round(v, 3)
def near(x, y): return X0 <= x <= X1 and Y0 <= y <= Y1
out = {}
out['roads'] = [{k: r[k] for k in ('id', 'name', 'pts', 'carriageway_m', 'left', 'right', 'foot_only', 'kerb_upstand_m', 'z', 'spans', 'built') if k in r and r[k] is not None}
                for r in m['roads'] if r['id'] in ('quay_road', 'quay_street', 'back_parade', 'north_road', 'yards_lane', 'ginnel', 'quay_gap', 'basin_road', 'dock_road', 'warehouse_row')]
out['water'] = [{'id': w['id'], 'poly': w['poly']} for w in m['water']]
out['quay_edges'] = [{k: e[k] for k in ('id', 'pts', 'cope_m', 'drop_to_water_m')} for e in m['quay_edges']]
pl = []
place_by_plot = {p.get('plot'): p for p in places['places']}
for p in m['plots']:
    xs = [q[0] for q in p['outline']]; ys = [q[1] for q in p['outline']]
    if not near(sum(xs) / len(xs), sum(ys) / len(ys)): continue
    d = {'id': p['id'], 'name': p['name'], 'o': [[r3(a), r3(b)] for a, b in p['outline']], 'b': 1 if p['building'] else 0,
         's': p.get('storeys'), 'use': p.get('use'), 'st': p.get('street'), 'n': p.get('number')}
    if p.get('note'): d['note'] = p['note'][:120]
    pp = place_by_plot.get(p['id'])
    if pp and pp.get('landmark'): d['lm'] = pp['landmark']
    if pp and pp.get('early_closing') and pp['early_closing'].get('door_sign'): d['ds'] = pp['early_closing']['door_sign']
    pl.append(d)
out['plots'] = pl
out['doors'] = [{'id': d['id'], 'p': d['plot'], 'x': d['x'], 'y': d['y'], 'f': d['facing'], 'k': d['kind']} for d in m['doors'] if near(d['x'], d['y'])]
for key, short in (('name_plates', 'plates'), ('lamp_columns', 'lamps'), ('quay_ladders', 'ladders'), ('bollards', 'bollards'), ('phone_boxes', 'phones'), ('street_furniture', 'furniture'), ('vault_places', 'vaults')):
    rows = []
    for q in m[key]:
        if not near(q['x'], q['y']): continue
        d = {'id': q['id'], 'x': r3(q['x']), 'y': r3(q['y'])}
        for k in ('kind', 'road', 'text', 'model', 'height_m', 'edge', 'way'):
            if k in q: d[k] = q[k]
        rows.append(d)
    out[short] = rows
out['ranks'] = [{'id': c['id'], 'pts': c['pts'], 'cars': c['cars']} for c in m['cab_ranks'] if near(*c['pts'][0])]
kinds = m['props']['kinds']
out['prop_kinds'] = kinds
out['prop_forbidden'] = m['props']['forbidden']
out['prop_seed'] = m['props']['seed']
out['props'] = [[kinds.index(p['kind']), r3(p['x']), r3(p['y'])] for p in m['props']['items'] if -40 <= p['x'] <= 262 and -40 <= p['y'] <= 70 and p['road'] in ('quay_road', 'quay_street', 'yards_lane', 'quay_gap', 'back_parade', 'ginnel')]
out['kit'] = {n['key'][4:]: n['value'] for n in tune['numbers'] if n.get('key', '').startswith('kit.') and isinstance(n['value'], (int, float))}
out['look'] = {n['id'][5:]: n['value'] for n in look['numbers']}
out['look_materials'] = {r['id']: r for r in look['materials']}
w = lw['weather']
prof = {p['id']: {k: p[k] for k in ('rain_level', 'mist', 'wetness_target', 'sky_intensity', 'fog_density_mult', 'fog_max_opacity_add', 'ambient_mult', 'saturation_mult', 'puddle_target')} for p in w['profiles']}
bs = w['bright_spell']
ek = lw['elevation_keys']['curves']
out['light'] = {'profiles': prof,
                'bright_spell': {k: bs[k] for k in ('key_light_mult_over_overcast', 'shadow_softness', 'glare_on_wet', 'drying_mult') if k in bs},
                'fixed_key_light': lw['elevation_keys'].get('fixed_key_light') or lw.get('fixed_key_light'),
                'grade_day': lw['colour_grade']['by_state']['day'], 'grade_weather': lw['colour_grade']['by_weather'],
                'tone_curve': lw['colour_grade']['tone_curve']['points_in_out'],
                'ambient_day': ek['ambient_rgb_linear']['keys'][0][1], 'fog_day': ek['fog_rgb_linear']['keys'][0][1],
                'fog_density_day': ek['fog_density']['keys'][0][1], 'fog_max_opacity_day': ek['fog_max_opacity']['keys'][0][1],
                'exposure_pin_day': ek['exposure_pin']['keys'][0][1], 'damp_floor': w['wet_road']['damp_floor'],
                'wet_street': [{k: t[k] for k in ('weather', 'wetness', 'roughness', 'albedo_share_of_dry', 'puddle_level')} for t in w['wet_street_table']],
                'location': {k: lw['location'][k] for k in ('lat_deg_n', 'lon_deg_e')}, 'calendar_start': lw['calendar']['starts']}
out['rooms'] = [{'id': q['id'], 'plot': q['plot'], 'o': q.get('outline'), 'h': q.get('height_m'),
                 'objs': [{'id': o.get('id'), 'k': o.get('kind'), 'x': o.get('x'), 'y': o.get('y'), 'w': o.get('w'), 'd': o.get('d')} for o in q.get('objects', [])]}
                for q in rooms['rooms'] if q.get('plot') in ('qs_mickeys', 'qs_mickeys_yard') and q.get('floor', 0) == 0 and q['id'] in ('mickeys_office', 'mickeys_yard', 'mickeys_wc')]
out['stands'] = [{k: s[k] for k in ('id', 'note', 'eye', 'look')} for s in stands['stands']]
out['car_colours'] = [c['hex'] for c in veh['colours']]
out['car_models'] = [{k: c.get(k) for k in ('id', 'class', 'length_m', 'width_m')} for c in veh['models'][:8]]
out['roof_sign'] = veh['firm_fleet']['roof_sign']['text']
nums = {n['place']: n['number'] for n in places['phone_numbers']['numbers']}
out['mickeys_phone'] = nums.get('mickeys')
src = '// The street as the game has it. Made by work/extract_data.py from the repository at branch stage-1-build:\n' \
      '// data/map.json, tune.json (kit rows), look.json, light-weather.json, places.json, rooms.json, vehicles.json and\n' \
      '// test/oracles/A4a/s01-places.json (the stands). Map frame: x east, y north, z up, metres.\n' \
      'const DATA = ' + json.dumps(out, separators=(',', ':')) + ';\n'
open('src/20-data.js', 'w').write(src)
print(len(src), 'bytes;', len(out['plots']), 'plots;', len(out['props']), 'props;', len(out['doors']), 'doors;', len(out['lamps']), 'lamps;', len(out['bollards']), 'bollards')
print(json.dumps(out['light']['fixed_key_light'])[:300])
print(json.dumps(out['kit']))
print([p['id'] for p in out['plots']])
