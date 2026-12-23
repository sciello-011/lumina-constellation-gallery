# Fills empty description, history and mythology. Featured entries keep their hand-written text.
import json
cons=json.load(open('src/data/constellations.json'));stars=json.load(open('src/data/stars.json'))
def group(ids,text): return {i:text for i in ids.split()}
H={**group("And Aqr Aql Ara Ari Aur Boo Cnc CMa CMi Cap Cas Cen Cep Cet CrA CrB Crv Crt Cyg Del Dra Equ Eri Gem Her Hya Leo Lep Lib Lup Lyr Oph Ori Peg Per Psc PsA Sge Sgr Sco Ser Tau Tri UMa UMi Vir","One of the 48 constellations listed by Ptolemy in the 2nd century CE."),
**group("Aps Cha Dor Gru Hyi Ind Mus Pav Phe TrA Tuc Vol","Introduced in the late 1590s from southern observations by Keyser and de Houtman."),
**group("Ant Cae Cir For Hor Men Mic Nor Oct Pic Pyx Ret Scl Tel","Introduced by Nicolas-Louis de Lacaille in the 18th century after observing the southern sky."),
**group("CVn Lac LMi Lyn Sct Sex Vul","Introduced by Johannes Hevelius in the late 17th century."),
**group("Cam Col Mon","Introduced by Petrus Plancius around the turn of the 17th century."),
**group("Car Pup Vel","Once part of Ptolemy's large ship constellation, Argo Navis, which was later divided."),
"Com":"Its stars were known in antiquity; it became a separate constellation in the 16th century."}
M=dict(p.split(":") for p in """And:Andromeda was chained to a rock as a sacrifice and rescued by Perseus.|Aqr:Often identified with Ganymede, cupbearer to the gods.|Aql:The eagle of Zeus, which carried his thunderbolts.|Ari:The ram with the Golden Fleece.|Boo:Often seen as a herdsman driving the bear around the pole.|Cnc:The crab sent by Hera to distract Heracles as he fought the Hydra.|CMa:Often described as one of Orion's hunting dogs.|Cen:A centaur, half human and half horse.|Cep:Cepheus was the king married to Cassiopeia and father of Andromeda.|Cet:The sea monster sent to devour Andromeda.|CrB:The crown of Ariadne.|Crv:The crow sent by Apollo to fetch water, which returned late with excuses.|Del:The dolphin that helped Poseidon win Amphitrite.|Dra:Often identified with the dragon guarding the golden apples of the Hesperides.|Gem:The twins Castor and Pollux.|Her:The hero Heracles, shown kneeling.|Hya:The many-headed serpent fought by Heracles.|Lyr:The lyre of Orpheus.|Oph:Often identified with the healer Asclepius.|Peg:The winged horse born from the blood of Medusa.|Per:The hero who slew Medusa.|Psc:Aphrodite and Eros as two fish escaping the monster Typhon.|Sgr:An archer, usually drawn as a centaur.|Tau:Often linked with Zeus disguised as a bull to carry off Europa.|UMa:Linked with Callisto, who was turned into a bear.""".split("|"))
for c in cons:
    a=c['abbreviation'];s=[x for x in stars if x['constellation_id']==c['id']]
    assert s,a
    if not c['description']:
        b=min(s,key=lambda x:x['magnitude'])
        c['description']=f"{c['name']} is known in English as {c['english_name']}. The brightest star in its figure here is {b['name']}, at apparent magnitude {b['magnitude']}."
    c['history']=c['history'] or H.get(a,'')
    c['mythology']=c['mythology'] or M.get(a,'')
assert all(c['history'] for c in cons if c['id']!='cas' or True)
json.dump(cons,open('src/data/constellations.json','w'),ensure_ascii=False,indent=1)
print(sum(bool(c['description']) for c in cons),sum(bool(c['history']) for c in cons),sum(bool(c['mythology']) for c in cons))
