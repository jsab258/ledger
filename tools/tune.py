"""tune.py legs|arms [rounds] [-w] : one round of tuning from what stands in HOW; -w writes it back."""
import sys, os, time, json, subprocess; H = os.path.dirname(os.path.abspath(__file__)); sys.path.insert(0, H)
from fit import *
STEP = dict(kneeSwingV=3, swayX=.08, runBetaA=.01, runLandD=2, runRise=.008, runSoft=.15, runMid=.015, runOffPow=.15, runOffD=3, runHip=.015, runLean=1.5, kneeSwingRunD=4, runFoldAt=.02, runThighA=.04, runThighBD=3, armPhRun=.02, fwdRun=.004, fwdRunPh=.1, kneeHoldV=3, kneeHoldP=.015, kneeLoadV=3, arcD=.02, arcC=.02, dorsiMax=1, betaA=.01, betaB=.03, copBack=.008, copFront=.01, flatT=.008, dropPow=.2, kneeHoldD=1.2, kneePreD=1.5, kneeOffD=3, kneeOffP=.02, kneeOffPow=.2, kneeSwingD=2, foldAt=.02, kneeSoftD=.5, openAt=.03, kneeEndD=1.5, kneeEndV=.3, thighA=.04, thighAV=.08, thighBD=1, footIn=.06, kneeLoadD=1.5, kneeLoadT=.012, dorsiD=1.5, dorsiLandD=1.2, dorsiEnd=.05, dorsiV=.15, kneeApexD=1.2, kneeLandD=1.5, apex=.008, apexV=.02, up4=.04, hipAhead=.006, width=.005, copOut=.004,
    armA=2, armV=5, arm0=2, arm0V=4, elbow0=3, elbowV=5, elbowSwing=2.5, elbowSwingV=6, armPh=.015, elbowPh=.02, armOutD=1, whipD=1.5, heelInD=1, toeOut=1)
SETS = dict(run=('runBetaA runLandD runRise runSoft runMid runOffD runOffPow runHip kneeSwingRunD runFoldAt runThighA runThighBD', dict(hip=1.2, kne=1.4, ank=.7, fpi=.8, up=1.)),
    legs=('betaA copBack copFront kneeLoadD kneeLoadV kneeLoadT kneeHoldD kneeHoldV kneeHoldP kneeOffD kneeOffP kneeOffPow kneeSwingD foldAt kneeSoftD openAt kneeEndD thighA thighAV thighBD dorsiD dorsiLandD dorsiEnd dorsiV kneeApexD kneeLandD apex apexV up4 hipAhead width copOut kneeSwingV swayX', dict(hip=1.2, kne=1.4, ank=.8, fpi=.7, hab=.2, up=.8, side=.6, fwdv=.3, anh=.9, toh=.9)),
    arms=('armA armV arm0 arm0V elbow0 elbowV elbowSwing elbowSwingV armPh elbowPh', dict(arm=1.2, elb=1., **{'for': .7}, aab=.3)))
def now(): return json.loads(subprocess.check_output(['node', '--input-type=module', '-e', f"import('{H}/../src/walker.js').then(m=>console.log(JSON.stringify(m.HOW)))"]))
if __name__ == '__main__':
    n, w = SETS[sys.argv[1]]; how = now(); t = time.time(); F = Fit([3.4] if sys.argv[1] == 'run' else [0.95, 1.28, 1.6], w); how, c = F.run({k: (how[k], STEP[k]) for k in n.split()}, rounds=int(sys.argv[2]) if len(sys.argv) > 2 else 6, prior=.1); print({k: round(v, 4) for k, v in how.items()}, round(time.time() - t, 1), 's')
    for v, a, T in zip(F.sp, F.curves(how), F.T):
        print('v', v, round(a['T'], 3))
        for k in F.w: print(f'{k:5s}code', ' '.join(f'{x:6.1f}' for x in a[k][::5])); print('     want', ' '.join(f'{x:6.1f}' for x in T[k][0][::5]))
    json.dump(how, open('/tmp/how.json', 'w'))
    if '-w' in sys.argv: subprocess.run(['python3', H + '/set-how.py', '/tmp/how.json'])
