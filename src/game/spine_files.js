// Builds: TP-03.1 TP-03.2 TP-03.3 TP-03.4 TP-03.5 9.13.2 (A3, the data spine: every data home the game reads).
// Made by test/builder/a3_spine_index.py from data/ (289 files); run that again when a data file is added or removed,
// never edit by hand. src/game/spine.js is its one reader.
import f0 from '../../data/cast.json' with { type: 'json' };
import f1 from '../../data/content-words.json' with { type: 'json' };
import f2 from '../../data/cover.json' with { type: 'json' };
import f3 from '../../data/crowd.json' with { type: 'json' };
import f4 from '../../data/fares.json' with { type: 'json' };
import f5 from '../../data/happenings.json' with { type: 'json' };
import f6 from '../../data/jobs/board_account.json' with { type: 'json' };
import f7 from '../../data/jobs/bonded_store.json' with { type: 'json' };
import f8 from '../../data/jobs/car_three.json' with { type: 'json' };
import f9 from '../../data/jobs/clear_the_office.json' with { type: 'json' };
import f10 from '../../data/jobs/crisis_cold_store.json' with { type: 'json' };
import f11 from '../../data/jobs/crisis_dock_gate.json' with { type: 'json' };
import f12 from '../../data/jobs/crisis_landing.json' with { type: 'json' };
import f13 from '../../data/jobs/danny_visit.json' with { type: 'json' };
import f14 from '../../data/jobs/debt_darren.json' with { type: 'json' };
import f15 from '../../data/jobs/debt_iveson.json' with { type: 'json' };
import f16 from '../../data/jobs/debt_julie.json' with { type: 'json' };
import f17 from '../../data/jobs/debt_lee.json' with { type: 'json' };
import f18 from '../../data/jobs/debt_wayne.json' with { type: 'json' };
import f19 from '../../data/jobs/envelope_landing.json' with { type: 'json' };
import f20 from '../../data/jobs/ferry_rank.json' with { type: 'json' };
import f21 from '../../data/jobs/five_mornings.json' with { type: 'json' };
import f22 from '../../data/jobs/garbutt_meeting.json' with { type: 'json' };
import f23 from '../../data/jobs/gate_tax_receipt.json' with { type: 'json' };
import f24 from '../../data/jobs/item_car_records.json' with { type: 'json' };
import f25 from '../../data/jobs/item_gate.json' with { type: 'json' };
import f26 from '../../data/jobs/item_invoice.json' with { type: 'json' };
import f27 from '../../data/jobs/item_the_line.json' with { type: 'json' };
import f28 from '../../data/jobs/item_wages.json' with { type: 'json' };
import f29 from '../../data/jobs/lift_medals.json' with { type: 'json' };
import f30 from '../../data/jobs/loads_seen.json' with { type: 'json' };
import f31 from '../../data/jobs/mind_boxing.json' with { type: 'json' };
import f32 from '../../data/jobs/mind_julie.json' with { type: 'json' };
import f33 from '../../data/jobs/night_between.json' with { type: 'json' };
import f34 from '../../data/jobs/officer_trade.json' with { type: 'json' };
import f35 from '../../data/jobs/post_cold_store.json' with { type: 'json' };
import f36 from '../../data/jobs/post_dock_gate.json' with { type: 'json' };
import f37 from '../../data/jobs/post_landing.json' with { type: 'json' };
import f38 from '../../data/jobs/protection_round.json' with { type: 'json' };
import f39 from '../../data/jobs/rita_back_room_front.json' with { type: 'json' };
import f40 from '../../data/jobs/ritas_back_room.json' with { type: 'json' };
import f41 from '../../data/jobs/ron_lessons.json' with { type: 'json' };
import f42 from '../../data/jobs/send_dock_own_man.json' with { type: 'json' };
import f43 from '../../data/jobs/send_frame.json' with { type: 'json' };
import f44 from '../../data/jobs/send_hit_property.json' with { type: 'json' };
import f45 from '../../data/jobs/send_hurt.json' with { type: 'json' };
import f46 from '../../data/jobs/send_lean_on_witness.json' with { type: 'json' };
import f47 from '../../data/jobs/send_move_body.json' with { type: 'json' };
import f48 from '../../data/jobs/send_plan.json' with { type: 'json' };
import f49 from '../../data/jobs/send_vouch.json' with { type: 'json' };
import f50 from '../../data/jobs/sheila_trust.json' with { type: 'json' };
import f51 from '../../data/jobs/shipment_times.json' with { type: 'json' };
import f52 from '../../data/jobs/sit_down_agar.json' with { type: 'json' };
import f53 from '../../data/jobs/sit_down_cammack.json' with { type: 'json' };
import f54 from '../../data/jobs/sit_down_jensen.json' with { type: 'json' };
import f55 from '../../data/jobs/tail_coverdale.json' with { type: 'json' };
import f56 from '../../data/jobs/the_landing.json' with { type: 'json' };
import f57 from '../../data/jobs/the_quay.json' with { type: 'json' };
import f58 from '../../data/jobs/the_yard.json' with { type: 'json' };
import f59 from '../../data/jobs/word_to_portside.json' with { type: 'json' };
import f60 from '../../data/label-table.json' with { type: 'json' };
import f61 from '../../data/ledger-texts.json' with { type: 'json' };
import f62 from '../../data/letters-and-print.json' with { type: 'json' };
import f63 from '../../data/light-weather.json' with { type: 'json' };
import f64 from '../../data/line-situations.json' with { type: 'json' };
import f65 from '../../data/lines/directions.json' with { type: 'json' };
import f66 from '../../data/lines/frank.json' with { type: 'json' };
import f67 from '../../data/lines/own-albert_suggitt.json' with { type: 'json' };
import f68 from '../../data/lines/own-barry_coult.json' with { type: 'json' };
import f69 from '../../data/lines/own-brenda_laverack.json' with { type: 'json' };
import f70 from '../../data/lines/own-brendan_walsh.json' with { type: 'json' };
import f71 from '../../data/lines/own-carol_ellis.json' with { type: 'json' };
import f72 from '../../data/lines/own-christine_pickering.json' with { type: 'json' };
import f73 from '../../data/lines/own-colin_mastin.json' with { type: 'json' };
import f74 from '../../data/lines/own-craig_fewson.json' with { type: 'json' };
import f75 from '../../data/lines/own-darren_milner.json' with { type: 'json' };
import f76 from '../../data/lines/own-dawn_pybus.json' with { type: 'json' };
import f77 from '../../data/lines/own-dennis_iveson.json' with { type: 'json' };
import f78 from '../../data/lines/own-doreen_harland.json' with { type: 'json' };
import f79 from '../../data/lines/own-dougie_saltmarsh.json' with { type: 'json' };
import f80 from '../../data/lines/own-edith_stockill.json' with { type: 'json' };
import f81 from '../../data/lines/own-gary_mawer.json' with { type: 'json' };
import f82 from '../../data/lines/own-gordon_leckenby.json' with { type: 'json' };
import f83 from '../../data/lines/own-grace_rinaldi.json' with { type: 'json' };
import f84 from '../../data/lines/own-hal_metcalfe.json' with { type: 'json' };
import f85 from '../../data/lines/own-ian_megginson.json' with { type: 'json' };
import f86 from '../../data/lines/own-irene_lowther.json' with { type: 'json' };
import f87 from '../../data/lines/own-jason_pinder.json' with { type: 'json' };
import f88 from '../../data/lines/own-julie_kettlewell.json' with { type: 'json' };
import f89 from '../../data/lines/own-june_suddaby.json' with { type: 'json' };
import f90 from '../../data/lines/own-karen_grummitt.json' with { type: 'json' };
import f91 from '../../data/lines/own-kenny_varley.json' with { type: 'json' };
import f92 from '../../data/lines/own-kevin_needham.json' with { type: 'json' };
import f93 from '../../data/lines/own-kieran_rourke.json' with { type: 'json' };
import f94 from '../../data/lines/own-lee_drewery.json' with { type: 'json' };
import f95 from '../../data/lines/own-leslie_cotterill.json' with { type: 'json' };
import f96 from '../../data/lines/own-lily_tang.json' with { type: 'json' };
import f97 from '../../data/lines/own-mandy_calvert.json' with { type: 'json' };
import f98 from '../../data/lines/own-mark_billany.json' with { type: 'json' };
import f99 from '../../data/lines/own-nora_cronin.json' with { type: 'json' };
import f100 from '../../data/lines/own-norman_dent.json' with { type: 'json' };
import f101 from '../../data/lines/own-pat_stainton.json' with { type: 'json' };
import f102 from '../../data/lines/own-pauline_kitching.json' with { type: 'json' };
import f103 from '../../data/lines/own-pc_ibbotson.json' with { type: 'json' };
import f104 from '../../data/lines/own-peter_tang.json' with { type: 'json' };
import f105 from '../../data/lines/own-philip_danby.json' with { type: 'json' };
import f106 from '../../data/lines/own-ray_spink.json' with { type: 'json' };
import f107 from '../../data/lines/own-rita_welburn.json' with { type: 'json' };
import f108 from '../../data/lines/own-ron_kirby.json' with { type: 'json' };
import f109 from '../../data/lines/own-shane_boddy.json' with { type: 'json' };
import f110 from '../../data/lines/own-shaun_hewson.json' with { type: 'json' };
import f111 from '../../data/lines/own-simon_ombler.json' with { type: 'json' };
import f112 from '../../data/lines/own-stanley_hirst.json' with { type: 'json' };
import f113 from '../../data/lines/own-stathers.json' with { type: 'json' };
import f114 from '../../data/lines/own-steve_brannigan.json' with { type: 'json' };
import f115 from '../../data/lines/own-susan_coverdale.json' with { type: 'json' };
import f116 from '../../data/lines/own-sylvia_rennison.json' with { type: 'json' };
import f117 from '../../data/lines/own-terry_hodgson.json' with { type: 'json' };
import f118 from '../../data/lines/own-tracey_scarth.json' with { type: 'json' };
import f119 from '../../data/lines/own-wayne_harrison.json' with { type: 'json' };
import f120 from '../../data/lines/own-wes_akers.json' with { type: 'json' };
import f121 from '../../data/lines/own-winifred_duggleby.json' with { type: 'json' };
import f122 from '../../data/lines/shared-street-2.json' with { type: 'json' };
import f123 from '../../data/lines/shared-street.json' with { type: 'json' };
import f124 from '../../data/lines/story.json' with { type: 'json' };
import f125 from '../../data/map.json' with { type: 'json' };
import f126 from '../../data/obligations.json' with { type: 'json' };
import f127 from '../../data/people/ada_vane.json' with { type: 'json' };
import f128 from '../../data/people/ahmed_rashid.json' with { type: 'json' };
import f129 from '../../data/people/aidan_keogh.json' with { type: 'json' };
import f130 from '../../data/people/alan_sowerby.json' with { type: 'json' };
import f131 from '../../data/people/albert_suggitt.json' with { type: 'json' };
import f132 from '../../data/people/alf_garside.json' with { type: 'json' };
import f133 from '../../data/people/alison_sedman.json' with { type: 'json' };
import f134 from '../../data/people/anthony_raine.json' with { type: 'json' };
import f135 from '../../data/people/arthur_brigham.json' with { type: 'json' };
import f136 from '../../data/people/arvids_ozols.json' with { type: 'json' };
import f137 from '../../data/people/barry_coult.json' with { type: 'json' };
import f138 from '../../data/people/bernard_gill.json' with { type: 'json' };
import f139 from '../../data/people/beryl_wood.json' with { type: 'json' };
import f140 from '../../data/people/bill_huxtable.json' with { type: 'json' };
import f141 from '../../data/people/brenda_laverack.json' with { type: 'json' };
import f142 from '../../data/people/brendan_walsh.json' with { type: 'json' };
import f143 from '../../data/people/carol_ellis.json' with { type: 'json' };
import f144 from '../../data/people/christine_pickering.json' with { type: 'json' };
import f145 from '../../data/people/clive_ackroyd.json' with { type: 'json' };
import f146 from '../../data/people/colin_mastin.json' with { type: 'json' };
import f147 from '../../data/people/craig_fewson.json' with { type: 'json' };
import f148 from '../../data/people/cyril_pashby.json' with { type: 'json' };
import f149 from '../../data/people/danny_cammack.json' with { type: 'json' };
import f150 from '../../data/people/darren_milner.json' with { type: 'json' };
import f151 from '../../data/people/dawn_pybus.json' with { type: 'json' };
import f152 from '../../data/people/dennis_iveson.json' with { type: 'json' };
import f153 from '../../data/people/derek_hebblewhite.json' with { type: 'json' };
import f154 from '../../data/people/dobson.json' with { type: 'json' };
import f155 from '../../data/people/doreen_harland.json' with { type: 'json' };
import f156 from '../../data/people/dorothy_kirkup.json' with { type: 'json' };
import f157 from '../../data/people/dougie_saltmarsh.json' with { type: 'json' };
import f158 from '../../data/people/douglas_fenwick.json' with { type: 'json' };
import f159 from '../../data/people/eddie_birtwhistle.json' with { type: 'json' };
import f160 from '../../data/people/edith_stockill.json' with { type: 'json' };
import f161 from '../../data/people/edna_coulson.json' with { type: 'json' };
import f162 from '../../data/people/eileen_crabtree.json' with { type: 'json' };
import f163 from '../../data/people/eric_tharratt.json' with { type: 'json' };
import f164 from '../../data/people/ernest_shillito.json' with { type: 'json' };
import f165 from '../../data/people/frank_nowak.json' with { type: 'json' };
import f166 from '../../data/people/gary_mawer.json' with { type: 'json' };
import f167 from '../../data/people/geoffrey_agar.json' with { type: 'json' };
import f168 from '../../data/people/george_cammidge.json' with { type: 'json' };
import f169 from '../../data/people/gerald_thwaite.json' with { type: 'json' };
import f170 from '../../data/people/gordon_leckenby.json' with { type: 'json' };
import f171 from '../../data/people/grace_rinaldi.json' with { type: 'json' };
import f172 from '../../data/people/graham_wardell.json' with { type: 'json' };
import f173 from '../../data/people/hal_metcalfe.json' with { type: 'json' };
import f174 from '../../data/people/harold_stead.json' with { type: 'json' };
import f175 from '../../data/people/harry_holt.json' with { type: 'json' };
import f176 from '../../data/people/ian_megginson.json' with { type: 'json' };
import f177 from '../../data/people/irene_lowther.json' with { type: 'json' };
import f178 from '../../data/people/janet_lumb.json' with { type: 'json' };
import f179 from '../../data/people/jason_pinder.json' with { type: 'json' };
import f180 from '../../data/people/jimmy_raw.json' with { type: 'json' };
import f181 from '../../data/people/joe_cairns.json' with { type: 'json' };
import f182 from '../../data/people/joyce_ellerby.json' with { type: 'json' };
import f183 from '../../data/people/julie_kettlewell.json' with { type: 'json' };
import f184 from '../../data/people/june_suddaby.json' with { type: 'json' };
import f185 from '../../data/people/karen_grummitt.json' with { type: 'json' };
import f186 from '../../data/people/kathleen_moran.json' with { type: 'json' };
import f187 from '../../data/people/keith_garbutt.json' with { type: 'json' };
import f188 from '../../data/people/ken_swales.json' with { type: 'json' };
import f189 from '../../data/people/kenny_varley.json' with { type: 'json' };
import f190 from '../../data/people/kevin_needham.json' with { type: 'json' };
import f191 from '../../data/people/kieran_rourke.json' with { type: 'json' };
import f192 from '../../data/people/lee_drewery.json' with { type: 'json' };
import f193 from '../../data/people/leonard_askew.json' with { type: 'json' };
import f194 from '../../data/people/leslie_cotterill.json' with { type: 'json' };
import f195 from '../../data/people/lily_tang.json' with { type: 'json' };
import f196 from '../../data/people/maggie_firth.json' with { type: 'json' };
import f197 from '../../data/people/malcolm_ruddock.json' with { type: 'json' };
import f198 from '../../data/people/mandy_calvert.json' with { type: 'json' };
import f199 from '../../data/people/margaret_lofthouse.json' with { type: 'json' };
import f200 from '../../data/people/mark_billany.json' with { type: 'json' };
import f201 from '../../data/people/maureen_jensen.json' with { type: 'json' };
import f202 from '../../data/people/neil_screeton.json' with { type: 'json' };
import f203 from '../../data/people/neville_kaye.json' with { type: 'json' };
import f204 from '../../data/people/nora_cronin.json' with { type: 'json' };
import f205 from '../../data/people/norman_dent.json' with { type: 'json' };
import f206 from '../../data/people/old_firm_man.json' with { type: 'json' };
import f207 from '../../data/people/pat_stainton.json' with { type: 'json' };
import f208 from '../../data/people/pauline_kitching.json' with { type: 'json' };
import f209 from '../../data/people/pc_ackrill.json' with { type: 'json' };
import f210 from '../../data/people/pc_haigh.json' with { type: 'json' };
import f211 from '../../data/people/pc_ibbotson.json' with { type: 'json' };
import f212 from '../../data/people/peart.json' with { type: 'json' };
import f213 from '../../data/people/peter_tang.json' with { type: 'json' };
import f214 from '../../data/people/phil_rawling.json' with { type: 'json' };
import f215 from '../../data/people/philip_danby.json' with { type: 'json' };
import f216 from '../../data/people/ray_spink.json' with { type: 'json' };
import f217 from '../../data/people/rita_welburn.json' with { type: 'json' };
import f218 from '../../data/people/rodney_usher.json' with { type: 'json' };
import f219 from '../../data/people/ron_kirby.json' with { type: 'json' };
import f220 from '../../data/people/sandra_newbould.json' with { type: 'json' };
import f221 from '../../data/people/sgt_bellwood.json' with { type: 'json' };
import f222 from '../../data/people/shane_boddy.json' with { type: 'json' };
import f223 from '../../data/people/shaun_hewson.json' with { type: 'json' };
import f224 from '../../data/people/sheila_dunn.json' with { type: 'json' };
import f225 from '../../data/people/sid_bulmer.json' with { type: 'json' };
import f226 from '../../data/people/simon_ombler.json' with { type: 'json' };
import f227 from '../../data/people/stan_pickles.json' with { type: 'json' };
import f228 from '../../data/people/stanley_hirst.json' with { type: 'json' };
import f229 from '../../data/people/stathers.json' with { type: 'json' };
import f230 from '../../data/people/steve_brannigan.json' with { type: 'json' };
import f231 from '../../data/people/susan_coverdale.json' with { type: 'json' };
import f232 from '../../data/people/sylvia_rennison.json' with { type: 'json' };
import f233 from '../../data/people/tadeusz_wrona.json' with { type: 'json' };
import f234 from '../../data/people/ted_tindall.json' with { type: 'json' };
import f235 from '../../data/people/terence_bould.json' with { type: 'json' };
import f236 from '../../data/people/terry_hodgson.json' with { type: 'json' };
import f237 from '../../data/people/tony_marsden.json' with { type: 'json' };
import f238 from '../../data/people/tracey_scarth.json' with { type: 'json' };
import f239 from '../../data/people/trevor_garton.json' with { type: 'json' };
import f240 from '../../data/people/victor_tasker.json' with { type: 'json' };
import f241 from '../../data/people/vince_lazenby.json' with { type: 'json' };
import f242 from '../../data/people/wayne_harrison.json' with { type: 'json' };
import f243 from '../../data/people/wes_akers.json' with { type: 'json' };
import f244 from '../../data/people/wilf_hardcastle.json' with { type: 'json' };
import f245 from '../../data/people/winifred_duggleby.json' with { type: 'json' };
import f246 from '../../data/places.json' with { type: 'json' };
import f247 from '../../data/police.json' with { type: 'json' };
import f248 from '../../data/rooms.json' with { type: 'json' };
import f249 from '../../data/routines.json' with { type: 'json' };
import f250 from '../../data/side-stories/all_on_forms.json' with { type: 'json' };
import f251 from '../../data/side-stories/back_of_lorry.json' with { type: 'json' };
import f252 from '../../data/side-stories/closing_at_tangs.json' with { type: 'json' };
import f253 from '../../data/side-stories/coat_back_room.json' with { type: 'json' };
import f254 from '../../data/side-stories/ferry_parcel.json' with { type: 'json' };
import f255 from '../../data/side-stories/friday_means_friday.json' with { type: 'json' };
import f256 from '../../data/side-stories/haddocks_dear.json' with { type: 'json' };
import f257 from '../../data/side-stories/half_berths_empty.json' with { type: 'json' };
import f258 from '../../data/side-stories/lamp_outside_adas.json' with { type: 'json' };
import f259 from '../../data/side-stories/laundry_hampers.json' with { type: 'json' };
import f260 from '../../data/side-stories/lead_off_roof.json' with { type: 'json' };
import f261 from '../../data/side-stories/lilies.json' with { type: 'json' };
import f262 from '../../data/side-stories/long_way_round.json' with { type: 'json' };
import f263 from '../../data/side-stories/looking_costs_nothing.json' with { type: 'json' };
import f264 from '../../data/side-stories/mickeys_friday.json' with { type: 'json' };
import f265 from '../../data/side-stories/mickeys_mooring.json' with { type: 'json' };
import f266 from '../../data/side-stories/monday_at_hals.json' with { type: 'json' };
import f267 from '../../data/side-stories/name_board_boat.json' with { type: 'json' };
import f268 from '../../data/side-stories/name_on_board.json' with { type: 'json' };
import f269 from '../../data/side-stories/night_lodger.json' with { type: 'json' };
import f270 from '../../data/side-stories/nothing_moves_but_me.json' with { type: 'json' };
import f271 from '../../data/side-stories/one_way.json' with { type: 'json' };
import f272 from '../../data/side-stories/posters_on_glass.json' with { type: 'json' };
import f273 from '../../data/side-stories/quiet_quay.json' with { type: 'json' };
import f274 from '../../data/side-stories/rent_on_adas_window.json' with { type: 'json' };
import f275 from '../../data/side-stories/ride_for_sergeant.json' with { type: 'json' };
import f276 from '../../data/side-stories/sign_there.json' with { type: 'json' };
import f277 from '../../data/side-stories/the_camcorder.json' with { type: 'json' };
import f278 from '../../data/side-stories/twelve_weeks.json' with { type: 'json' };
import f279 from '../../data/side-stories/two_real_minutes.json' with { type: 'json' };
import f280 from '../../data/side-stories/walsh_rounds.json' with { type: 'json' };
import f281 from '../../data/side-stories/window_at_caff.json' with { type: 'json' };
import f282 from '../../data/sounds.json' with { type: 'json' };
import f283 from '../../data/ties.json' with { type: 'json' };
import f284 from '../../data/timetables.json' with { type: 'json' };
import f285 from '../../data/tune.json' with { type: 'json' };
import f286 from '../../data/ui-text.json' with { type: 'json' };
import f287 from '../../data/vehicles.json' with { type: 'json' };
import f288 from '../../data/verbs.json' with { type: 'json' };
export const FILES = {
  'cast.json': f0,
  'content-words.json': f1,
  'cover.json': f2,
  'crowd.json': f3,
  'fares.json': f4,
  'happenings.json': f5,
  'jobs/board_account.json': f6,
  'jobs/bonded_store.json': f7,
  'jobs/car_three.json': f8,
  'jobs/clear_the_office.json': f9,
  'jobs/crisis_cold_store.json': f10,
  'jobs/crisis_dock_gate.json': f11,
  'jobs/crisis_landing.json': f12,
  'jobs/danny_visit.json': f13,
  'jobs/debt_darren.json': f14,
  'jobs/debt_iveson.json': f15,
  'jobs/debt_julie.json': f16,
  'jobs/debt_lee.json': f17,
  'jobs/debt_wayne.json': f18,
  'jobs/envelope_landing.json': f19,
  'jobs/ferry_rank.json': f20,
  'jobs/five_mornings.json': f21,
  'jobs/garbutt_meeting.json': f22,
  'jobs/gate_tax_receipt.json': f23,
  'jobs/item_car_records.json': f24,
  'jobs/item_gate.json': f25,
  'jobs/item_invoice.json': f26,
  'jobs/item_the_line.json': f27,
  'jobs/item_wages.json': f28,
  'jobs/lift_medals.json': f29,
  'jobs/loads_seen.json': f30,
  'jobs/mind_boxing.json': f31,
  'jobs/mind_julie.json': f32,
  'jobs/night_between.json': f33,
  'jobs/officer_trade.json': f34,
  'jobs/post_cold_store.json': f35,
  'jobs/post_dock_gate.json': f36,
  'jobs/post_landing.json': f37,
  'jobs/protection_round.json': f38,
  'jobs/rita_back_room_front.json': f39,
  'jobs/ritas_back_room.json': f40,
  'jobs/ron_lessons.json': f41,
  'jobs/send_dock_own_man.json': f42,
  'jobs/send_frame.json': f43,
  'jobs/send_hit_property.json': f44,
  'jobs/send_hurt.json': f45,
  'jobs/send_lean_on_witness.json': f46,
  'jobs/send_move_body.json': f47,
  'jobs/send_plan.json': f48,
  'jobs/send_vouch.json': f49,
  'jobs/sheila_trust.json': f50,
  'jobs/shipment_times.json': f51,
  'jobs/sit_down_agar.json': f52,
  'jobs/sit_down_cammack.json': f53,
  'jobs/sit_down_jensen.json': f54,
  'jobs/tail_coverdale.json': f55,
  'jobs/the_landing.json': f56,
  'jobs/the_quay.json': f57,
  'jobs/the_yard.json': f58,
  'jobs/word_to_portside.json': f59,
  'label-table.json': f60,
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
  'map.json': f125,
  'obligations.json': f126,
  'people/ada_vane.json': f127,
  'people/ahmed_rashid.json': f128,
  'people/aidan_keogh.json': f129,
  'people/alan_sowerby.json': f130,
  'people/albert_suggitt.json': f131,
  'people/alf_garside.json': f132,
  'people/alison_sedman.json': f133,
  'people/anthony_raine.json': f134,
  'people/arthur_brigham.json': f135,
  'people/arvids_ozols.json': f136,
  'people/barry_coult.json': f137,
  'people/bernard_gill.json': f138,
  'people/beryl_wood.json': f139,
  'people/bill_huxtable.json': f140,
  'people/brenda_laverack.json': f141,
  'people/brendan_walsh.json': f142,
  'people/carol_ellis.json': f143,
  'people/christine_pickering.json': f144,
  'people/clive_ackroyd.json': f145,
  'people/colin_mastin.json': f146,
  'people/craig_fewson.json': f147,
  'people/cyril_pashby.json': f148,
  'people/danny_cammack.json': f149,
  'people/darren_milner.json': f150,
  'people/dawn_pybus.json': f151,
  'people/dennis_iveson.json': f152,
  'people/derek_hebblewhite.json': f153,
  'people/dobson.json': f154,
  'people/doreen_harland.json': f155,
  'people/dorothy_kirkup.json': f156,
  'people/dougie_saltmarsh.json': f157,
  'people/douglas_fenwick.json': f158,
  'people/eddie_birtwhistle.json': f159,
  'people/edith_stockill.json': f160,
  'people/edna_coulson.json': f161,
  'people/eileen_crabtree.json': f162,
  'people/eric_tharratt.json': f163,
  'people/ernest_shillito.json': f164,
  'people/frank_nowak.json': f165,
  'people/gary_mawer.json': f166,
  'people/geoffrey_agar.json': f167,
  'people/george_cammidge.json': f168,
  'people/gerald_thwaite.json': f169,
  'people/gordon_leckenby.json': f170,
  'people/grace_rinaldi.json': f171,
  'people/graham_wardell.json': f172,
  'people/hal_metcalfe.json': f173,
  'people/harold_stead.json': f174,
  'people/harry_holt.json': f175,
  'people/ian_megginson.json': f176,
  'people/irene_lowther.json': f177,
  'people/janet_lumb.json': f178,
  'people/jason_pinder.json': f179,
  'people/jimmy_raw.json': f180,
  'people/joe_cairns.json': f181,
  'people/joyce_ellerby.json': f182,
  'people/julie_kettlewell.json': f183,
  'people/june_suddaby.json': f184,
  'people/karen_grummitt.json': f185,
  'people/kathleen_moran.json': f186,
  'people/keith_garbutt.json': f187,
  'people/ken_swales.json': f188,
  'people/kenny_varley.json': f189,
  'people/kevin_needham.json': f190,
  'people/kieran_rourke.json': f191,
  'people/lee_drewery.json': f192,
  'people/leonard_askew.json': f193,
  'people/leslie_cotterill.json': f194,
  'people/lily_tang.json': f195,
  'people/maggie_firth.json': f196,
  'people/malcolm_ruddock.json': f197,
  'people/mandy_calvert.json': f198,
  'people/margaret_lofthouse.json': f199,
  'people/mark_billany.json': f200,
  'people/maureen_jensen.json': f201,
  'people/neil_screeton.json': f202,
  'people/neville_kaye.json': f203,
  'people/nora_cronin.json': f204,
  'people/norman_dent.json': f205,
  'people/old_firm_man.json': f206,
  'people/pat_stainton.json': f207,
  'people/pauline_kitching.json': f208,
  'people/pc_ackrill.json': f209,
  'people/pc_haigh.json': f210,
  'people/pc_ibbotson.json': f211,
  'people/peart.json': f212,
  'people/peter_tang.json': f213,
  'people/phil_rawling.json': f214,
  'people/philip_danby.json': f215,
  'people/ray_spink.json': f216,
  'people/rita_welburn.json': f217,
  'people/rodney_usher.json': f218,
  'people/ron_kirby.json': f219,
  'people/sandra_newbould.json': f220,
  'people/sgt_bellwood.json': f221,
  'people/shane_boddy.json': f222,
  'people/shaun_hewson.json': f223,
  'people/sheila_dunn.json': f224,
  'people/sid_bulmer.json': f225,
  'people/simon_ombler.json': f226,
  'people/stan_pickles.json': f227,
  'people/stanley_hirst.json': f228,
  'people/stathers.json': f229,
  'people/steve_brannigan.json': f230,
  'people/susan_coverdale.json': f231,
  'people/sylvia_rennison.json': f232,
  'people/tadeusz_wrona.json': f233,
  'people/ted_tindall.json': f234,
  'people/terence_bould.json': f235,
  'people/terry_hodgson.json': f236,
  'people/tony_marsden.json': f237,
  'people/tracey_scarth.json': f238,
  'people/trevor_garton.json': f239,
  'people/victor_tasker.json': f240,
  'people/vince_lazenby.json': f241,
  'people/wayne_harrison.json': f242,
  'people/wes_akers.json': f243,
  'people/wilf_hardcastle.json': f244,
  'people/winifred_duggleby.json': f245,
  'places.json': f246,
  'police.json': f247,
  'rooms.json': f248,
  'routines.json': f249,
  'side-stories/all_on_forms.json': f250,
  'side-stories/back_of_lorry.json': f251,
  'side-stories/closing_at_tangs.json': f252,
  'side-stories/coat_back_room.json': f253,
  'side-stories/ferry_parcel.json': f254,
  'side-stories/friday_means_friday.json': f255,
  'side-stories/haddocks_dear.json': f256,
  'side-stories/half_berths_empty.json': f257,
  'side-stories/lamp_outside_adas.json': f258,
  'side-stories/laundry_hampers.json': f259,
  'side-stories/lead_off_roof.json': f260,
  'side-stories/lilies.json': f261,
  'side-stories/long_way_round.json': f262,
  'side-stories/looking_costs_nothing.json': f263,
  'side-stories/mickeys_friday.json': f264,
  'side-stories/mickeys_mooring.json': f265,
  'side-stories/monday_at_hals.json': f266,
  'side-stories/name_board_boat.json': f267,
  'side-stories/name_on_board.json': f268,
  'side-stories/night_lodger.json': f269,
  'side-stories/nothing_moves_but_me.json': f270,
  'side-stories/one_way.json': f271,
  'side-stories/posters_on_glass.json': f272,
  'side-stories/quiet_quay.json': f273,
  'side-stories/rent_on_adas_window.json': f274,
  'side-stories/ride_for_sergeant.json': f275,
  'side-stories/sign_there.json': f276,
  'side-stories/the_camcorder.json': f277,
  'side-stories/twelve_weeks.json': f278,
  'side-stories/two_real_minutes.json': f279,
  'side-stories/walsh_rounds.json': f280,
  'side-stories/window_at_caff.json': f281,
  'sounds.json': f282,
  'ties.json': f283,
  'timetables.json': f284,
  'tune.json': f285,
  'ui-text.json': f286,
  'vehicles.json': f287,
  'verbs.json': f288,
};
