// Builds: TP-03.1 TP-03.2 TP-03.3 TP-03.4 TP-03.5 9.13.2 (A3, the data spine: every data home the game reads).
// Made by test/builder/a3_spine_index.py from data/ (289 files); run that again when a data file is added or removed,
// never edit by hand. Each file comes as its text; src/game/spine.js, its one reader, parses it on first use.
import f0 from '../../data/cast.json' with { type: 'text' };
import f1 from '../../data/content-words.json' with { type: 'text' };
import f2 from '../../data/cover.json' with { type: 'text' };
import f3 from '../../data/crowd.json' with { type: 'text' };
import f4 from '../../data/happenings.json' with { type: 'text' };
import f5 from '../../data/jobs/board_account.json' with { type: 'text' };
import f6 from '../../data/jobs/bonded_store.json' with { type: 'text' };
import f7 from '../../data/jobs/car_three.json' with { type: 'text' };
import f8 from '../../data/jobs/clear_the_office.json' with { type: 'text' };
import f9 from '../../data/jobs/crisis_cold_store.json' with { type: 'text' };
import f10 from '../../data/jobs/crisis_dock_gate.json' with { type: 'text' };
import f11 from '../../data/jobs/crisis_landing.json' with { type: 'text' };
import f12 from '../../data/jobs/danny_visit.json' with { type: 'text' };
import f13 from '../../data/jobs/debt_darren.json' with { type: 'text' };
import f14 from '../../data/jobs/debt_iveson.json' with { type: 'text' };
import f15 from '../../data/jobs/debt_julie.json' with { type: 'text' };
import f16 from '../../data/jobs/debt_lee.json' with { type: 'text' };
import f17 from '../../data/jobs/debt_wayne.json' with { type: 'text' };
import f18 from '../../data/jobs/envelope_landing.json' with { type: 'text' };
import f19 from '../../data/jobs/ferry_rank.json' with { type: 'text' };
import f20 from '../../data/jobs/five_mornings.json' with { type: 'text' };
import f21 from '../../data/jobs/garbutt_meeting.json' with { type: 'text' };
import f22 from '../../data/jobs/gate_tax_receipt.json' with { type: 'text' };
import f23 from '../../data/jobs/item_car_records.json' with { type: 'text' };
import f24 from '../../data/jobs/item_gate.json' with { type: 'text' };
import f25 from '../../data/jobs/item_invoice.json' with { type: 'text' };
import f26 from '../../data/jobs/item_the_line.json' with { type: 'text' };
import f27 from '../../data/jobs/item_wages.json' with { type: 'text' };
import f28 from '../../data/jobs/lift_medals.json' with { type: 'text' };
import f29 from '../../data/jobs/loads_seen.json' with { type: 'text' };
import f30 from '../../data/jobs/mind_boxing.json' with { type: 'text' };
import f31 from '../../data/jobs/mind_julie.json' with { type: 'text' };
import f32 from '../../data/jobs/night_between.json' with { type: 'text' };
import f33 from '../../data/jobs/officer_trade.json' with { type: 'text' };
import f34 from '../../data/jobs/post_cold_store.json' with { type: 'text' };
import f35 from '../../data/jobs/post_dock_gate.json' with { type: 'text' };
import f36 from '../../data/jobs/post_landing.json' with { type: 'text' };
import f37 from '../../data/jobs/protection_round.json' with { type: 'text' };
import f38 from '../../data/jobs/rita_back_room_front.json' with { type: 'text' };
import f39 from '../../data/jobs/ritas_back_room.json' with { type: 'text' };
import f40 from '../../data/jobs/ron_lessons.json' with { type: 'text' };
import f41 from '../../data/jobs/send_dock_own_man.json' with { type: 'text' };
import f42 from '../../data/jobs/send_frame.json' with { type: 'text' };
import f43 from '../../data/jobs/send_hit_property.json' with { type: 'text' };
import f44 from '../../data/jobs/send_hurt.json' with { type: 'text' };
import f45 from '../../data/jobs/send_lean_on_witness.json' with { type: 'text' };
import f46 from '../../data/jobs/send_move_body.json' with { type: 'text' };
import f47 from '../../data/jobs/send_plan.json' with { type: 'text' };
import f48 from '../../data/jobs/send_vouch.json' with { type: 'text' };
import f49 from '../../data/jobs/sheila_trust.json' with { type: 'text' };
import f50 from '../../data/jobs/shipment_times.json' with { type: 'text' };
import f51 from '../../data/jobs/sit_down_agar.json' with { type: 'text' };
import f52 from '../../data/jobs/sit_down_cammack.json' with { type: 'text' };
import f53 from '../../data/jobs/sit_down_jensen.json' with { type: 'text' };
import f54 from '../../data/jobs/tail_coverdale.json' with { type: 'text' };
import f55 from '../../data/jobs/the_landing.json' with { type: 'text' };
import f56 from '../../data/jobs/the_quay.json' with { type: 'text' };
import f57 from '../../data/jobs/the_yard.json' with { type: 'text' };
import f58 from '../../data/jobs/word_to_portside.json' with { type: 'text' };
import f59 from '../../data/label-table.json' with { type: 'text' };
import f60 from '../../data/labs.json' with { type: 'text' };
import f61 from '../../data/ledger-texts.json' with { type: 'text' };
import f62 from '../../data/letters-and-print.json' with { type: 'text' };
import f63 from '../../data/light-weather.json' with { type: 'text' };
import f64 from '../../data/line-situations.json' with { type: 'text' };
import f65 from '../../data/lines/directions.json' with { type: 'text' };
import f66 from '../../data/lines/frank.json' with { type: 'text' };
import f67 from '../../data/lines/own-albert_suggitt.json' with { type: 'text' };
import f68 from '../../data/lines/own-barry_coult.json' with { type: 'text' };
import f69 from '../../data/lines/own-brenda_laverack.json' with { type: 'text' };
import f70 from '../../data/lines/own-brendan_walsh.json' with { type: 'text' };
import f71 from '../../data/lines/own-carol_ellis.json' with { type: 'text' };
import f72 from '../../data/lines/own-christine_pickering.json' with { type: 'text' };
import f73 from '../../data/lines/own-colin_mastin.json' with { type: 'text' };
import f74 from '../../data/lines/own-craig_fewson.json' with { type: 'text' };
import f75 from '../../data/lines/own-darren_milner.json' with { type: 'text' };
import f76 from '../../data/lines/own-dawn_pybus.json' with { type: 'text' };
import f77 from '../../data/lines/own-dennis_iveson.json' with { type: 'text' };
import f78 from '../../data/lines/own-doreen_harland.json' with { type: 'text' };
import f79 from '../../data/lines/own-dougie_saltmarsh.json' with { type: 'text' };
import f80 from '../../data/lines/own-edith_stockill.json' with { type: 'text' };
import f81 from '../../data/lines/own-gary_mawer.json' with { type: 'text' };
import f82 from '../../data/lines/own-gordon_leckenby.json' with { type: 'text' };
import f83 from '../../data/lines/own-grace_rinaldi.json' with { type: 'text' };
import f84 from '../../data/lines/own-hal_metcalfe.json' with { type: 'text' };
import f85 from '../../data/lines/own-ian_megginson.json' with { type: 'text' };
import f86 from '../../data/lines/own-irene_lowther.json' with { type: 'text' };
import f87 from '../../data/lines/own-jason_pinder.json' with { type: 'text' };
import f88 from '../../data/lines/own-julie_kettlewell.json' with { type: 'text' };
import f89 from '../../data/lines/own-june_suddaby.json' with { type: 'text' };
import f90 from '../../data/lines/own-karen_grummitt.json' with { type: 'text' };
import f91 from '../../data/lines/own-kenny_varley.json' with { type: 'text' };
import f92 from '../../data/lines/own-kevin_needham.json' with { type: 'text' };
import f93 from '../../data/lines/own-kieran_rourke.json' with { type: 'text' };
import f94 from '../../data/lines/own-lee_drewery.json' with { type: 'text' };
import f95 from '../../data/lines/own-leslie_cotterill.json' with { type: 'text' };
import f96 from '../../data/lines/own-lily_tang.json' with { type: 'text' };
import f97 from '../../data/lines/own-mandy_calvert.json' with { type: 'text' };
import f98 from '../../data/lines/own-mark_billany.json' with { type: 'text' };
import f99 from '../../data/lines/own-nora_cronin.json' with { type: 'text' };
import f100 from '../../data/lines/own-norman_dent.json' with { type: 'text' };
import f101 from '../../data/lines/own-pat_stainton.json' with { type: 'text' };
import f102 from '../../data/lines/own-pauline_kitching.json' with { type: 'text' };
import f103 from '../../data/lines/own-pc_ibbotson.json' with { type: 'text' };
import f104 from '../../data/lines/own-peter_tang.json' with { type: 'text' };
import f105 from '../../data/lines/own-philip_danby.json' with { type: 'text' };
import f106 from '../../data/lines/own-ray_spink.json' with { type: 'text' };
import f107 from '../../data/lines/own-rita_welburn.json' with { type: 'text' };
import f108 from '../../data/lines/own-ron_kirby.json' with { type: 'text' };
import f109 from '../../data/lines/own-shane_boddy.json' with { type: 'text' };
import f110 from '../../data/lines/own-shaun_hewson.json' with { type: 'text' };
import f111 from '../../data/lines/own-simon_ombler.json' with { type: 'text' };
import f112 from '../../data/lines/own-stanley_hirst.json' with { type: 'text' };
import f113 from '../../data/lines/own-stathers.json' with { type: 'text' };
import f114 from '../../data/lines/own-steve_brannigan.json' with { type: 'text' };
import f115 from '../../data/lines/own-susan_coverdale.json' with { type: 'text' };
import f116 from '../../data/lines/own-sylvia_rennison.json' with { type: 'text' };
import f117 from '../../data/lines/own-terry_hodgson.json' with { type: 'text' };
import f118 from '../../data/lines/own-tracey_scarth.json' with { type: 'text' };
import f119 from '../../data/lines/own-wayne_harrison.json' with { type: 'text' };
import f120 from '../../data/lines/own-wes_akers.json' with { type: 'text' };
import f121 from '../../data/lines/own-winifred_duggleby.json' with { type: 'text' };
import f122 from '../../data/lines/shared-street-2.json' with { type: 'text' };
import f123 from '../../data/lines/shared-street.json' with { type: 'text' };
import f124 from '../../data/lines/story.json' with { type: 'text' };
import f125 from '../../data/look.json' with { type: 'text' };
import f126 from '../../data/map.json' with { type: 'text' };
import f127 from '../../data/obligations.json' with { type: 'text' };
import f128 from '../../data/people/ada_vane.json' with { type: 'text' };
import f129 from '../../data/people/ahmed_rashid.json' with { type: 'text' };
import f130 from '../../data/people/aidan_keogh.json' with { type: 'text' };
import f131 from '../../data/people/alan_sowerby.json' with { type: 'text' };
import f132 from '../../data/people/albert_suggitt.json' with { type: 'text' };
import f133 from '../../data/people/alf_garside.json' with { type: 'text' };
import f134 from '../../data/people/alison_sedman.json' with { type: 'text' };
import f135 from '../../data/people/anthony_raine.json' with { type: 'text' };
import f136 from '../../data/people/arthur_brigham.json' with { type: 'text' };
import f137 from '../../data/people/arvids_ozols.json' with { type: 'text' };
import f138 from '../../data/people/barry_coult.json' with { type: 'text' };
import f139 from '../../data/people/bernard_gill.json' with { type: 'text' };
import f140 from '../../data/people/beryl_wood.json' with { type: 'text' };
import f141 from '../../data/people/bill_huxtable.json' with { type: 'text' };
import f142 from '../../data/people/brenda_laverack.json' with { type: 'text' };
import f143 from '../../data/people/brendan_walsh.json' with { type: 'text' };
import f144 from '../../data/people/carol_ellis.json' with { type: 'text' };
import f145 from '../../data/people/christine_pickering.json' with { type: 'text' };
import f146 from '../../data/people/clive_ackroyd.json' with { type: 'text' };
import f147 from '../../data/people/colin_mastin.json' with { type: 'text' };
import f148 from '../../data/people/craig_fewson.json' with { type: 'text' };
import f149 from '../../data/people/cyril_pashby.json' with { type: 'text' };
import f150 from '../../data/people/danny_cammack.json' with { type: 'text' };
import f151 from '../../data/people/darren_milner.json' with { type: 'text' };
import f152 from '../../data/people/dawn_pybus.json' with { type: 'text' };
import f153 from '../../data/people/dennis_iveson.json' with { type: 'text' };
import f154 from '../../data/people/derek_hebblewhite.json' with { type: 'text' };
import f155 from '../../data/people/dobson.json' with { type: 'text' };
import f156 from '../../data/people/doreen_harland.json' with { type: 'text' };
import f157 from '../../data/people/dorothy_kirkup.json' with { type: 'text' };
import f158 from '../../data/people/dougie_saltmarsh.json' with { type: 'text' };
import f159 from '../../data/people/douglas_fenwick.json' with { type: 'text' };
import f160 from '../../data/people/eddie_birtwhistle.json' with { type: 'text' };
import f161 from '../../data/people/edith_stockill.json' with { type: 'text' };
import f162 from '../../data/people/edna_coulson.json' with { type: 'text' };
import f163 from '../../data/people/eileen_crabtree.json' with { type: 'text' };
import f164 from '../../data/people/eric_tharratt.json' with { type: 'text' };
import f165 from '../../data/people/ernest_shillito.json' with { type: 'text' };
import f166 from '../../data/people/frank_nowak.json' with { type: 'text' };
import f167 from '../../data/people/gary_mawer.json' with { type: 'text' };
import f168 from '../../data/people/geoffrey_agar.json' with { type: 'text' };
import f169 from '../../data/people/george_cammidge.json' with { type: 'text' };
import f170 from '../../data/people/gerald_thwaite.json' with { type: 'text' };
import f171 from '../../data/people/gordon_leckenby.json' with { type: 'text' };
import f172 from '../../data/people/grace_rinaldi.json' with { type: 'text' };
import f173 from '../../data/people/graham_wardell.json' with { type: 'text' };
import f174 from '../../data/people/hal_metcalfe.json' with { type: 'text' };
import f175 from '../../data/people/harold_stead.json' with { type: 'text' };
import f176 from '../../data/people/harry_holt.json' with { type: 'text' };
import f177 from '../../data/people/ian_megginson.json' with { type: 'text' };
import f178 from '../../data/people/irene_lowther.json' with { type: 'text' };
import f179 from '../../data/people/janet_lumb.json' with { type: 'text' };
import f180 from '../../data/people/jason_pinder.json' with { type: 'text' };
import f181 from '../../data/people/jimmy_raw.json' with { type: 'text' };
import f182 from '../../data/people/joe_cairns.json' with { type: 'text' };
import f183 from '../../data/people/joyce_ellerby.json' with { type: 'text' };
import f184 from '../../data/people/julie_kettlewell.json' with { type: 'text' };
import f185 from '../../data/people/june_suddaby.json' with { type: 'text' };
import f186 from '../../data/people/karen_grummitt.json' with { type: 'text' };
import f187 from '../../data/people/kathleen_moran.json' with { type: 'text' };
import f188 from '../../data/people/keith_garbutt.json' with { type: 'text' };
import f189 from '../../data/people/ken_swales.json' with { type: 'text' };
import f190 from '../../data/people/kenny_varley.json' with { type: 'text' };
import f191 from '../../data/people/kevin_needham.json' with { type: 'text' };
import f192 from '../../data/people/kieran_rourke.json' with { type: 'text' };
import f193 from '../../data/people/lee_drewery.json' with { type: 'text' };
import f194 from '../../data/people/leonard_askew.json' with { type: 'text' };
import f195 from '../../data/people/leslie_cotterill.json' with { type: 'text' };
import f196 from '../../data/people/lily_tang.json' with { type: 'text' };
import f197 from '../../data/people/maggie_firth.json' with { type: 'text' };
import f198 from '../../data/people/malcolm_ruddock.json' with { type: 'text' };
import f199 from '../../data/people/mandy_calvert.json' with { type: 'text' };
import f200 from '../../data/people/margaret_lofthouse.json' with { type: 'text' };
import f201 from '../../data/people/mark_billany.json' with { type: 'text' };
import f202 from '../../data/people/maureen_jensen.json' with { type: 'text' };
import f203 from '../../data/people/neil_screeton.json' with { type: 'text' };
import f204 from '../../data/people/neville_kaye.json' with { type: 'text' };
import f205 from '../../data/people/nora_cronin.json' with { type: 'text' };
import f206 from '../../data/people/norman_dent.json' with { type: 'text' };
import f207 from '../../data/people/old_firm_man.json' with { type: 'text' };
import f208 from '../../data/people/pat_stainton.json' with { type: 'text' };
import f209 from '../../data/people/pauline_kitching.json' with { type: 'text' };
import f210 from '../../data/people/pc_ackrill.json' with { type: 'text' };
import f211 from '../../data/people/pc_haigh.json' with { type: 'text' };
import f212 from '../../data/people/pc_ibbotson.json' with { type: 'text' };
import f213 from '../../data/people/peart.json' with { type: 'text' };
import f214 from '../../data/people/peter_tang.json' with { type: 'text' };
import f215 from '../../data/people/phil_rawling.json' with { type: 'text' };
import f216 from '../../data/people/philip_danby.json' with { type: 'text' };
import f217 from '../../data/people/ray_spink.json' with { type: 'text' };
import f218 from '../../data/people/rita_welburn.json' with { type: 'text' };
import f219 from '../../data/people/rodney_usher.json' with { type: 'text' };
import f220 from '../../data/people/ron_kirby.json' with { type: 'text' };
import f221 from '../../data/people/sandra_newbould.json' with { type: 'text' };
import f222 from '../../data/people/sgt_bellwood.json' with { type: 'text' };
import f223 from '../../data/people/shane_boddy.json' with { type: 'text' };
import f224 from '../../data/people/shaun_hewson.json' with { type: 'text' };
import f225 from '../../data/people/sheila_dunn.json' with { type: 'text' };
import f226 from '../../data/people/sid_bulmer.json' with { type: 'text' };
import f227 from '../../data/people/simon_ombler.json' with { type: 'text' };
import f228 from '../../data/people/stan_pickles.json' with { type: 'text' };
import f229 from '../../data/people/stanley_hirst.json' with { type: 'text' };
import f230 from '../../data/people/stathers.json' with { type: 'text' };
import f231 from '../../data/people/steve_brannigan.json' with { type: 'text' };
import f232 from '../../data/people/susan_coverdale.json' with { type: 'text' };
import f233 from '../../data/people/sylvia_rennison.json' with { type: 'text' };
import f234 from '../../data/people/tadeusz_wrona.json' with { type: 'text' };
import f235 from '../../data/people/ted_tindall.json' with { type: 'text' };
import f236 from '../../data/people/terence_bould.json' with { type: 'text' };
import f237 from '../../data/people/terry_hodgson.json' with { type: 'text' };
import f238 from '../../data/people/tony_marsden.json' with { type: 'text' };
import f239 from '../../data/people/tracey_scarth.json' with { type: 'text' };
import f240 from '../../data/people/trevor_garton.json' with { type: 'text' };
import f241 from '../../data/people/victor_tasker.json' with { type: 'text' };
import f242 from '../../data/people/vince_lazenby.json' with { type: 'text' };
import f243 from '../../data/people/wayne_harrison.json' with { type: 'text' };
import f244 from '../../data/people/wes_akers.json' with { type: 'text' };
import f245 from '../../data/people/wilf_hardcastle.json' with { type: 'text' };
import f246 from '../../data/people/winifred_duggleby.json' with { type: 'text' };
import f247 from '../../data/places.json' with { type: 'text' };
import f248 from '../../data/police.json' with { type: 'text' };
import f249 from '../../data/rooms.json' with { type: 'text' };
import f250 from '../../data/routines.json' with { type: 'text' };
import f251 from '../../data/side-stories/all_on_forms.json' with { type: 'text' };
import f252 from '../../data/side-stories/back_of_lorry.json' with { type: 'text' };
import f253 from '../../data/side-stories/closing_at_tangs.json' with { type: 'text' };
import f254 from '../../data/side-stories/coat_back_room.json' with { type: 'text' };
import f255 from '../../data/side-stories/ferry_parcel.json' with { type: 'text' };
import f256 from '../../data/side-stories/friday_means_friday.json' with { type: 'text' };
import f257 from '../../data/side-stories/haddocks_dear.json' with { type: 'text' };
import f258 from '../../data/side-stories/half_berths_empty.json' with { type: 'text' };
import f259 from '../../data/side-stories/lamp_outside_adas.json' with { type: 'text' };
import f260 from '../../data/side-stories/laundry_hampers.json' with { type: 'text' };
import f261 from '../../data/side-stories/lead_off_roof.json' with { type: 'text' };
import f262 from '../../data/side-stories/lilies.json' with { type: 'text' };
import f263 from '../../data/side-stories/long_way_round.json' with { type: 'text' };
import f264 from '../../data/side-stories/looking_costs_nothing.json' with { type: 'text' };
import f265 from '../../data/side-stories/mickeys_friday.json' with { type: 'text' };
import f266 from '../../data/side-stories/mickeys_mooring.json' with { type: 'text' };
import f267 from '../../data/side-stories/monday_at_hals.json' with { type: 'text' };
import f268 from '../../data/side-stories/name_board_boat.json' with { type: 'text' };
import f269 from '../../data/side-stories/name_on_board.json' with { type: 'text' };
import f270 from '../../data/side-stories/night_lodger.json' with { type: 'text' };
import f271 from '../../data/side-stories/nothing_moves_but_me.json' with { type: 'text' };
import f272 from '../../data/side-stories/one_way.json' with { type: 'text' };
import f273 from '../../data/side-stories/posters_on_glass.json' with { type: 'text' };
import f274 from '../../data/side-stories/quiet_quay.json' with { type: 'text' };
import f275 from '../../data/side-stories/rent_on_adas_window.json' with { type: 'text' };
import f276 from '../../data/side-stories/ride_for_sergeant.json' with { type: 'text' };
import f277 from '../../data/side-stories/sign_there.json' with { type: 'text' };
import f278 from '../../data/side-stories/the_camcorder.json' with { type: 'text' };
import f279 from '../../data/side-stories/twelve_weeks.json' with { type: 'text' };
import f280 from '../../data/side-stories/two_real_minutes.json' with { type: 'text' };
import f281 from '../../data/side-stories/walsh_rounds.json' with { type: 'text' };
import f282 from '../../data/side-stories/window_at_caff.json' with { type: 'text' };
import f283 from '../../data/sounds.json' with { type: 'text' };
import f284 from '../../data/ties.json' with { type: 'text' };
import f285 from '../../data/timetables.json' with { type: 'text' };
import f286 from '../../data/ui-text.json' with { type: 'text' };
import f287 from '../../data/vehicles.json' with { type: 'text' };
import f288 from '../../data/verbs.json' with { type: 'text' };
export const TEXTS = {
  'cast.json': f0,
  'content-words.json': f1,
  'cover.json': f2,
  'crowd.json': f3,
  'happenings.json': f4,
  'jobs/board_account.json': f5,
  'jobs/bonded_store.json': f6,
  'jobs/car_three.json': f7,
  'jobs/clear_the_office.json': f8,
  'jobs/crisis_cold_store.json': f9,
  'jobs/crisis_dock_gate.json': f10,
  'jobs/crisis_landing.json': f11,
  'jobs/danny_visit.json': f12,
  'jobs/debt_darren.json': f13,
  'jobs/debt_iveson.json': f14,
  'jobs/debt_julie.json': f15,
  'jobs/debt_lee.json': f16,
  'jobs/debt_wayne.json': f17,
  'jobs/envelope_landing.json': f18,
  'jobs/ferry_rank.json': f19,
  'jobs/five_mornings.json': f20,
  'jobs/garbutt_meeting.json': f21,
  'jobs/gate_tax_receipt.json': f22,
  'jobs/item_car_records.json': f23,
  'jobs/item_gate.json': f24,
  'jobs/item_invoice.json': f25,
  'jobs/item_the_line.json': f26,
  'jobs/item_wages.json': f27,
  'jobs/lift_medals.json': f28,
  'jobs/loads_seen.json': f29,
  'jobs/mind_boxing.json': f30,
  'jobs/mind_julie.json': f31,
  'jobs/night_between.json': f32,
  'jobs/officer_trade.json': f33,
  'jobs/post_cold_store.json': f34,
  'jobs/post_dock_gate.json': f35,
  'jobs/post_landing.json': f36,
  'jobs/protection_round.json': f37,
  'jobs/rita_back_room_front.json': f38,
  'jobs/ritas_back_room.json': f39,
  'jobs/ron_lessons.json': f40,
  'jobs/send_dock_own_man.json': f41,
  'jobs/send_frame.json': f42,
  'jobs/send_hit_property.json': f43,
  'jobs/send_hurt.json': f44,
  'jobs/send_lean_on_witness.json': f45,
  'jobs/send_move_body.json': f46,
  'jobs/send_plan.json': f47,
  'jobs/send_vouch.json': f48,
  'jobs/sheila_trust.json': f49,
  'jobs/shipment_times.json': f50,
  'jobs/sit_down_agar.json': f51,
  'jobs/sit_down_cammack.json': f52,
  'jobs/sit_down_jensen.json': f53,
  'jobs/tail_coverdale.json': f54,
  'jobs/the_landing.json': f55,
  'jobs/the_quay.json': f56,
  'jobs/the_yard.json': f57,
  'jobs/word_to_portside.json': f58,
  'label-table.json': f59,
  'labs.json': f60,
  'ledger-texts.json': f61,
  'letters-and-print.json': f62,
  'light-weather.json': f63,
  'line-situations.json': f64,
  'lines/directions.json': f65,
  'lines/frank.json': f66,
  'lines/own-albert_suggitt.json': f67,
  'lines/own-barry_coult.json': f68,
  'lines/own-brenda_laverack.json': f69,
  'lines/own-brendan_walsh.json': f70,
  'lines/own-carol_ellis.json': f71,
  'lines/own-christine_pickering.json': f72,
  'lines/own-colin_mastin.json': f73,
  'lines/own-craig_fewson.json': f74,
  'lines/own-darren_milner.json': f75,
  'lines/own-dawn_pybus.json': f76,
  'lines/own-dennis_iveson.json': f77,
  'lines/own-doreen_harland.json': f78,
  'lines/own-dougie_saltmarsh.json': f79,
  'lines/own-edith_stockill.json': f80,
  'lines/own-gary_mawer.json': f81,
  'lines/own-gordon_leckenby.json': f82,
  'lines/own-grace_rinaldi.json': f83,
  'lines/own-hal_metcalfe.json': f84,
  'lines/own-ian_megginson.json': f85,
  'lines/own-irene_lowther.json': f86,
  'lines/own-jason_pinder.json': f87,
  'lines/own-julie_kettlewell.json': f88,
  'lines/own-june_suddaby.json': f89,
  'lines/own-karen_grummitt.json': f90,
  'lines/own-kenny_varley.json': f91,
  'lines/own-kevin_needham.json': f92,
  'lines/own-kieran_rourke.json': f93,
  'lines/own-lee_drewery.json': f94,
  'lines/own-leslie_cotterill.json': f95,
  'lines/own-lily_tang.json': f96,
  'lines/own-mandy_calvert.json': f97,
  'lines/own-mark_billany.json': f98,
  'lines/own-nora_cronin.json': f99,
  'lines/own-norman_dent.json': f100,
  'lines/own-pat_stainton.json': f101,
  'lines/own-pauline_kitching.json': f102,
  'lines/own-pc_ibbotson.json': f103,
  'lines/own-peter_tang.json': f104,
  'lines/own-philip_danby.json': f105,
  'lines/own-ray_spink.json': f106,
  'lines/own-rita_welburn.json': f107,
  'lines/own-ron_kirby.json': f108,
  'lines/own-shane_boddy.json': f109,
  'lines/own-shaun_hewson.json': f110,
  'lines/own-simon_ombler.json': f111,
  'lines/own-stanley_hirst.json': f112,
  'lines/own-stathers.json': f113,
  'lines/own-steve_brannigan.json': f114,
  'lines/own-susan_coverdale.json': f115,
  'lines/own-sylvia_rennison.json': f116,
  'lines/own-terry_hodgson.json': f117,
  'lines/own-tracey_scarth.json': f118,
  'lines/own-wayne_harrison.json': f119,
  'lines/own-wes_akers.json': f120,
  'lines/own-winifred_duggleby.json': f121,
  'lines/shared-street-2.json': f122,
  'lines/shared-street.json': f123,
  'lines/story.json': f124,
  'look.json': f125,
  'map.json': f126,
  'obligations.json': f127,
  'people/ada_vane.json': f128,
  'people/ahmed_rashid.json': f129,
  'people/aidan_keogh.json': f130,
  'people/alan_sowerby.json': f131,
  'people/albert_suggitt.json': f132,
  'people/alf_garside.json': f133,
  'people/alison_sedman.json': f134,
  'people/anthony_raine.json': f135,
  'people/arthur_brigham.json': f136,
  'people/arvids_ozols.json': f137,
  'people/barry_coult.json': f138,
  'people/bernard_gill.json': f139,
  'people/beryl_wood.json': f140,
  'people/bill_huxtable.json': f141,
  'people/brenda_laverack.json': f142,
  'people/brendan_walsh.json': f143,
  'people/carol_ellis.json': f144,
  'people/christine_pickering.json': f145,
  'people/clive_ackroyd.json': f146,
  'people/colin_mastin.json': f147,
  'people/craig_fewson.json': f148,
  'people/cyril_pashby.json': f149,
  'people/danny_cammack.json': f150,
  'people/darren_milner.json': f151,
  'people/dawn_pybus.json': f152,
  'people/dennis_iveson.json': f153,
  'people/derek_hebblewhite.json': f154,
  'people/dobson.json': f155,
  'people/doreen_harland.json': f156,
  'people/dorothy_kirkup.json': f157,
  'people/dougie_saltmarsh.json': f158,
  'people/douglas_fenwick.json': f159,
  'people/eddie_birtwhistle.json': f160,
  'people/edith_stockill.json': f161,
  'people/edna_coulson.json': f162,
  'people/eileen_crabtree.json': f163,
  'people/eric_tharratt.json': f164,
  'people/ernest_shillito.json': f165,
  'people/frank_nowak.json': f166,
  'people/gary_mawer.json': f167,
  'people/geoffrey_agar.json': f168,
  'people/george_cammidge.json': f169,
  'people/gerald_thwaite.json': f170,
  'people/gordon_leckenby.json': f171,
  'people/grace_rinaldi.json': f172,
  'people/graham_wardell.json': f173,
  'people/hal_metcalfe.json': f174,
  'people/harold_stead.json': f175,
  'people/harry_holt.json': f176,
  'people/ian_megginson.json': f177,
  'people/irene_lowther.json': f178,
  'people/janet_lumb.json': f179,
  'people/jason_pinder.json': f180,
  'people/jimmy_raw.json': f181,
  'people/joe_cairns.json': f182,
  'people/joyce_ellerby.json': f183,
  'people/julie_kettlewell.json': f184,
  'people/june_suddaby.json': f185,
  'people/karen_grummitt.json': f186,
  'people/kathleen_moran.json': f187,
  'people/keith_garbutt.json': f188,
  'people/ken_swales.json': f189,
  'people/kenny_varley.json': f190,
  'people/kevin_needham.json': f191,
  'people/kieran_rourke.json': f192,
  'people/lee_drewery.json': f193,
  'people/leonard_askew.json': f194,
  'people/leslie_cotterill.json': f195,
  'people/lily_tang.json': f196,
  'people/maggie_firth.json': f197,
  'people/malcolm_ruddock.json': f198,
  'people/mandy_calvert.json': f199,
  'people/margaret_lofthouse.json': f200,
  'people/mark_billany.json': f201,
  'people/maureen_jensen.json': f202,
  'people/neil_screeton.json': f203,
  'people/neville_kaye.json': f204,
  'people/nora_cronin.json': f205,
  'people/norman_dent.json': f206,
  'people/old_firm_man.json': f207,
  'people/pat_stainton.json': f208,
  'people/pauline_kitching.json': f209,
  'people/pc_ackrill.json': f210,
  'people/pc_haigh.json': f211,
  'people/pc_ibbotson.json': f212,
  'people/peart.json': f213,
  'people/peter_tang.json': f214,
  'people/phil_rawling.json': f215,
  'people/philip_danby.json': f216,
  'people/ray_spink.json': f217,
  'people/rita_welburn.json': f218,
  'people/rodney_usher.json': f219,
  'people/ron_kirby.json': f220,
  'people/sandra_newbould.json': f221,
  'people/sgt_bellwood.json': f222,
  'people/shane_boddy.json': f223,
  'people/shaun_hewson.json': f224,
  'people/sheila_dunn.json': f225,
  'people/sid_bulmer.json': f226,
  'people/simon_ombler.json': f227,
  'people/stan_pickles.json': f228,
  'people/stanley_hirst.json': f229,
  'people/stathers.json': f230,
  'people/steve_brannigan.json': f231,
  'people/susan_coverdale.json': f232,
  'people/sylvia_rennison.json': f233,
  'people/tadeusz_wrona.json': f234,
  'people/ted_tindall.json': f235,
  'people/terence_bould.json': f236,
  'people/terry_hodgson.json': f237,
  'people/tony_marsden.json': f238,
  'people/tracey_scarth.json': f239,
  'people/trevor_garton.json': f240,
  'people/victor_tasker.json': f241,
  'people/vince_lazenby.json': f242,
  'people/wayne_harrison.json': f243,
  'people/wes_akers.json': f244,
  'people/wilf_hardcastle.json': f245,
  'people/winifred_duggleby.json': f246,
  'places.json': f247,
  'police.json': f248,
  'rooms.json': f249,
  'routines.json': f250,
  'side-stories/all_on_forms.json': f251,
  'side-stories/back_of_lorry.json': f252,
  'side-stories/closing_at_tangs.json': f253,
  'side-stories/coat_back_room.json': f254,
  'side-stories/ferry_parcel.json': f255,
  'side-stories/friday_means_friday.json': f256,
  'side-stories/haddocks_dear.json': f257,
  'side-stories/half_berths_empty.json': f258,
  'side-stories/lamp_outside_adas.json': f259,
  'side-stories/laundry_hampers.json': f260,
  'side-stories/lead_off_roof.json': f261,
  'side-stories/lilies.json': f262,
  'side-stories/long_way_round.json': f263,
  'side-stories/looking_costs_nothing.json': f264,
  'side-stories/mickeys_friday.json': f265,
  'side-stories/mickeys_mooring.json': f266,
  'side-stories/monday_at_hals.json': f267,
  'side-stories/name_board_boat.json': f268,
  'side-stories/name_on_board.json': f269,
  'side-stories/night_lodger.json': f270,
  'side-stories/nothing_moves_but_me.json': f271,
  'side-stories/one_way.json': f272,
  'side-stories/posters_on_glass.json': f273,
  'side-stories/quiet_quay.json': f274,
  'side-stories/rent_on_adas_window.json': f275,
  'side-stories/ride_for_sergeant.json': f276,
  'side-stories/sign_there.json': f277,
  'side-stories/the_camcorder.json': f278,
  'side-stories/twelve_weeks.json': f279,
  'side-stories/two_real_minutes.json': f280,
  'side-stories/walsh_rounds.json': f281,
  'side-stories/window_at_caff.json': f282,
  'sounds.json': f283,
  'ties.json': f284,
  'timetables.json': f285,
  'ui-text.json': f286,
  'vehicles.json': f287,
  'verbs.json': f288,
};
