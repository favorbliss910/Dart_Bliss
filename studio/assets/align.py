import json
beats = [
 ("hook","An engineer drilled a hole through an airplane window on purpose and got laughed out of the room."),
 ("altitude","It all started with a scary problem, jets fly 7 miles up, where the air is too thin to breathe,"),
 ("balloon","so the cabin is pumped full of air, like a giant balloon and that air never stops pushing outward. On every wall, including every window, one cracked window up there and everything goes wrong."),
 ("drill","So the engineer gets the job of designing one and he does what any sane person would do, he grabs a drill."),
 ("layers","A plane window has three layers, a thick outside pane, a middle pane, and a thin inside one you can touch."),
 ("hole","In the middle one, he drills a hole the size of a pencil tip, then he smiles at it like it's his newborn baby."),
 ("breathe","When they ask why, he says it needs to breathe. Strangely, even in the freezer test room, his window never fogs. Nobody notices."),
 ("boss","The boss walks in, looks at it, and goes, is that a window or a salt shaker? The whole room cracks up, the engineer just nods."),
 ("joke","He keeps glancing at the thick outside pane, the one nobody ever talks about. By the end of the week, it's the joke of the factory, a mechanic draws a little face around the hole."),
 ("pilots","Test pilots refuse to sit near it. Other teams are building fat, solid windows and calling them the real ones. Then the test report lands and it's worse, air is leaking through the hole, slowly, but it's leaking."),
 ("wait","Wait, what? Who builds a leak into a plane on purpose? But that's not the strange part, the air isn't escaping outside, it only slips into the thin gap behind the middle pane, and he's smiling like that's the plan."),
 ("praise","By the end of the month, they've had enough, meanwhile, the fat windows are getting all the praise. Maybe next he'll cut a door in the floor, says the boss, and everyone laughs harder than ever."),
 ("cupholders","The engineer gets moved to cupholders, his window ends up in a corner, still wearing its silly little hole."),
 ("test","Then one night, the crew tests every window at double, the pressure of a real flight, the pressure climbs higher, higher, still, a white crack races across the outer pane. Nobody breathes."),
 ("holds","The needle holds, the air stays in, the middle pane doesn't even flinch. Nobody's laughing anymore?"),
 ("equal","You see, that tiny hole lets cabin air flow into the gap, so the middle pane gets pushed equally from both sides. Equal push, no strain."),
 ("spare","That leaves the thick outer pane carrying the whole load, while the middle pane sits there like a brand new spare."),
 ("fog","The hole also lets moisture escape, which is why your window doesn't fog."),
 ("kids","Think of two kids pushing on a door with the same strength. The door doesn't move in real life,"),
 ("bleed","it's called a bleed hole, and it's about two feet from your face on your next flight."),
 ("end","Everyone said he'd weaken the window, he'd actually built its backup. Turns out, the safest window on the plane is the one with the hole."),
]
sil=[(4.30,4.76),(15.49,15.77),(20.49,20.97),(26.15,26.44),(34.65,34.92),(44.28,44.81),(55.06,55.59),(65.63,66.18),(76.78,77.04),(81.40,81.90),(86.22,86.47),(90.54,90.81),(95.82,96.31),(102.82,103.09),(105.07,105.60),(106.46,106.78),(110.62,111.10),(112.43,112.96),(120.10,120.35),(137.12,137.62),(140.97,141.44)]
mids=[(a+b)/2 for a,b in sil]
T=144.74; speech0=0.0
tot=sum(len(t) for _,t in beats); cum=0; cuts=[0.0]
for _,t in beats[:-1]:
    cum+=len(t); est=cum/tot*T
    best=min(mids,key=lambda m:abs(m-est))
    cuts.append(best if abs(best-est)<3.0 and best>cuts[-1]+1.5 else est)
cuts.append(T)
out=[{"id":n,"text":t,"start":round(cuts[i],2),"end":round(cuts[i+1],2)} for i,(n,t) in enumerate(beats)]
json.dump(out,open("assets/scenes.json","w"),indent=1)
for o in out: print(f'{o["id"]:11s} {o["start"]:7.2f} {o["end"]:7.2f} {o["end"]-o["start"]:5.1f}s')
