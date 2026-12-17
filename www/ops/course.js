/* Program 2 – Agrigate Feed Mill Operating Training (Thika plant, aligned with AGN-FM-SOP-002…012) */
const p=(d,h)=>({ty:"p",d,h}),ol=(d,h)=>({ty:"ol",d,h}),ul=(d,h)=>({ty:"ul",d,h}),tb=(d,head,h)=>({ty:"tbl",d,head,h}),wn=(d,h)=>({ty:"warn",d,h}),FG={fig:1};
const S=(vb,body)=>`<svg viewBox="${vb}" role="img" xmlns="http://www.w3.org/2000/svg">${body}</svg>`;
const B=(x,y,w,h,t,c="fm")=>`<rect class="${c}" x="${x}" y="${y}" width="${w}" height="${h}" rx="6"/>`+t.split("|").map((s,i,a)=>`<text class="ft" x="${x+w/2}" y="${y+h/2+(i-(a.length-1)/2)*16+5}" text-anchor="middle">${s}</text>`).join("");
const A=(x1,y1,x2,y2)=>`<line class="ar" x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" marker-end="url(#ar)"/>`;
const T=(x,y,s,a="start",c="ft")=>`<text class="${c}" x="${x}" y="${y}" text-anchor="${a}">${s}</text>`;
const CH=[];
CH.push(
{id:"overview",t:"The feed mill and toll milling",sub:"How material moves through the Thika plant, and why every step exists.",
fig:S("0 0 960 330",
T(10,24,"MASH LINE (layer mash)","start","fh")+
B(10,40,92,52,"Weigh &|dump")+A(102,66,118,66)+B(118,40,80,52,"101|screw")+A(198,66,214,66)+B(214,40,92,52,"102 hammer|mill")+A(306,66,322,66)+B(322,40,84,52,"103|elevator")+A(406,66,422,66)+B(422,40,100,52,"Mixing bin|+104 premix","fp")+A(522,66,538,66)+B(538,40,84,52,"105|mixer")+A(622,66,638,66)+B(638,40,100,52,"107 screw|108 elevator")+A(738,66,754,66)+B(754,40,84,52,"Finished|bin")+A(838,66,854,66)+B(854,40,96,52,"Packing|scale","fp")+
T(10,150,"PELLET LINE (broiler pellets / starter crumbs)","start","fh")+
B(10,166,92,52,"Mixed|mash bin")+A(102,192,118,192)+B(118,166,80,52,"201|feeder")+A(198,192,214,192)+B(214,166,92,52,"202|conditioner","fs2")+A(306,192,322,192)+B(322,166,84,52,"203 pellet|mill","fk2")+A(406,192,422,192)+B(422,166,100,52,"204 elevator")+A(522,192,538,192)+B(538,166,84,52,"206|cooler","fa2")+A(622,192,638,192)+B(638,166,100,52,"Crumbler|(starter)")+A(738,192,754,192)+B(754,166,84,52,"211/212|elevator")+A(838,192,854,192)+B(854,166,96,52,"Sifter →|packing","fp")+
B(214,262,92,44,"Biomass|boiler","fs2")+`<path class="as" d="M260 262 V222" marker-end="url(#ar)"/>`+T(272,248,"steam","start","ft")+
`<path class="aa" d="M580 262 V222" marker-end="url(#ar)"/>`+T(592,248,"ambient air","start","ft")+
`<path class="ap" d="M896 222 V250 H760" marker-end="url(#ar)"/>`+T(770,270,"fines back to 201","start","ft")),
cap:"Plant flow at Agrigate Network Thika. Machine numbers follow the XL-21 panel labels.",
basic:[
"A feed mill turns raw ingredients (maize, soybean meal, wheat bran, limestone, premix) into a balanced feed that animals can eat and digest. Every bag must carry the same nutrients as the formula, be safe (no mould, no metal, no contamination) and have the right physical form: <b>mash</b> (powder), <b>pellets</b> or <b>crumbs</b>.",
"Thika is a <b>toll milling</b> plant. The client owns the raw material and the formula; we provide the process. This means two extra duties: every kilogram must be accounted for, and one client's material must never mix with another's.",
"The plant has two lines. The <b>mash line</b> (layer mash) grinds and mixes in 1,000 kg batches and packs directly. The <b>pellet line</b> takes mixed mash, conditions it with steam, presses it through a 3 mm die, cools it and, for starter feed, crumbles it before sifting and packing."],
sci:[
"<b>Mass balance.</b> Nothing disappears: what goes in must come out as product, dust or loss. <div class='eq'>Input = Output + Dust + Loss &nbsp;→&nbsp; Loss % = (Input − Output − Dust) ÷ Input × 100</div> Dust captured by cyclones is recovered product, not loss.",
"<b>Where 'loss' really comes from.</b> Most process loss is <i>water</i>. Steam adds 3–5% moisture in the conditioner; the cooler then evaporates it again, often taking a little of the grain's own moisture too. If maize enters at 13% and pellets leave at 12%, about 1% of the weight has left as water vapour — invisible but real. The rest is spillage, leaks in aspiration and weighing error.",
"<b>Energy.</b> Pelleting and grinding use most of the electricity (typically 10–20 kWh/t for pelleting, 5–15 kWh/t for grinding, depending on product and screen). The boiler uses the most fuel energy. That is why small improvements at the hammer mill and pellet mill matter most to cost.",
"<b>Why the order of steps matters.</b> Grinding before mixing gives many small particles that spread evenly. Mixing before conditioning makes every pellet the same formula. Cooling after pelleting removes heat and moisture that would otherwise cause condensation and mould in the bag."],
op:{s:["Check the D-1 production plan: client, product, quantity, bag size.","Confirm the client's material is received, recorded and enough for the order.","Walk both lines: guards fitted, magnets clean, nobody inside a machine.","Confirm steam is ready before starting the pellet line."],
r:["Run the line in planned order: same-species and non-medicated products first.","Record batches, bags and stops as they happen, not at the end.","Keep each client's leftovers labelled and separate."],
e:["Empty the line at the end of each client job.","Hand over the shift face to face with the shift log.","Report input, output, dust and loss for each job."]},
adv:[
"<b>Capacity planning:</b> nameplate is not today's output. The pellet mill nameplate is 3–5 t/h, but we actually make 2.8–3 t/h on 3 mm pellets and about 2 t/h on starter crumbs. Plan daily work with the actual rate (25–30 MT/day pellets, up to 40 MT/day mash) – and treat the gap to nameplate as a loss to investigate and close (see the Pelleting chapter: motor power, die, conditioning, wear and downstream limits).",
"<b>Bottleneck thinking:</b> the line runs at the speed of its slowest machine. On the pellet line it is the pellet mill; on the mash line it is often conveying after the hammer mill. Improving any other machine does not raise output.",
"<b>Sequencing:</b> plan starter crumbs and pellets of the same die size together to avoid die changes; put flushing batches between medicated and non-medicated feeds."],
maint:[["Every shift","Clean magnets; walk-round check of guards, leaks, noise","Most damage starts with metal or a missed leak"],["Daily","Clean spillage; check bins empty at job change","Prevents pests and cross-contamination"],["Weekly","Review downtime log by machine","Finds repeat failures"],["Monthly","Review process loss trend per client","Detects leaks, scale errors, over-drying"]],
ts:[["High process loss on one job","Over-drying in cooler, leaking aspiration, scale error","Check pellet moisture, inspect cyclone and ducts, test scales"],["Line keeps stopping","Bottleneck overloaded, chokes","Find the slowest machine; reduce feed to its capacity"],["Client complains of wrong product","Mix-up at changeover","Label bins and stacks; empty line between clients"]],
key:[["Pellet mill (SZLH350, 55 kW)","Nameplate 3–5 t/h · actual 2.8–3 t/h"],["Starter crumbs","≈ 2 t/h"],["Mash line batch","1,000 kg · mix 3–5 min (SOP-005)"],["Daily capacity","Pellet 25–30 MT · Mash 40 MT"],["Main die","3 mm"]],
mcq:[["In toll milling, who owns the raw material?",["The plant","The client","The supplier","The transporter"],1,"The client owns it; the plant must account for every kg."],
["Dust collected by the cyclone is counted as…",["Loss","Recovered output","Waste","Moisture"],1,"Loss = Input − (Output + Dust)."],
["Input 20,000 kg, output 19,600 kg, dust 150 kg. Loss %?",["1.25%","2.0%","0.75%","2.75%"],0,"(20,000 − 19,600 − 150) ÷ 20,000 × 100 = 1.25%."],
["Most invisible process loss is…",["Stolen bags","Water evaporated in the cooler","Premix","Bag weight"],1,"Steam adds water; the cooler removes it again."],
["The bottleneck on the pellet line is usually…",["The cooler","The pellet mill","The sifter","The elevator"],1,"The pellet mill sets the line speed."],
["Real output on 3 mm pellets at Thika?",["6 t/h","2.8–3 t/h","8 t/h","1 t/h"],1,"Nameplate 3–5 t/h; actual today 2.8–3 t/h – the gap is being investigated."],
["Why grind before mixing?",["To save steam","Small particles spread evenly","To cool the feed","To colour the feed"],1,"More, smaller particles = better uniformity."],
["Actual output on starter crumbs at Thika?",["≈ 2 t/h","≈ 5 t/h","≈ 8 t/h","≈ 0.5 t/h"],0,"Crumbs run at about 2 t/h; pellets 2.8–3 t/h."]]},

{id:"intake",t:"Raw material receiving and inspection",sub:"Stop bad material at the gate — it is impossible to fix it later.",
fig:S("0 0 640 330",
T(20,26,"Truck bed – top view: probe pattern","start","fh")+
`<rect class="fm" x="40" y="44" width="300" height="150" rx="6"/>`+
[[80,74],[300,74],[190,119],[80,164],[300,164],[135,96],[245,142],[190,74]].map((p,i)=>`<circle cx="${p[0]}" cy="${p[1]}" r="11" class="fp"/><text class="ft" x="${p[0]}" y="${p[1]+5}" text-anchor="middle">${i+1}</text>`).join("")+
T(40,218,"Probe full depth at 5–8 points","start","ft")+T(40,238,"Mix → split → test (moisture) → keep","start","ft")+
T(380,26,"Bag lot sampling","start","fh")+
[0,1,2,3].map(r=>[0,1,2,3,4].map(c=>`<rect x="${380+c*48}" y="${44+r*34}" width="44" height="30" rx="4" class="${(r+c)%3===0?'fp':'fm'}"/>`).join("")).join("")+
T(380,200,"Sample ≥ 10% of bags","start","ft")+T(380,220,"from top, middle and bottom layers","start","ft")+
B(380,250,240,56,"Moisture meter: maize ≤ 13.5%|Visual: mould, insects, wet bags","fs3")+
B(40,260,300,46,"Accept · Accept with note · Reject","fk2")),
cap:"Sampling is the foundation of quality: a test is only as good as the sample.",
basic:[
"Receiving is the first quality gate. Once a wet or mouldy lot is ground and mixed, it contaminates the whole batch and cannot be separated again.",
"Every delivery is checked for: correct documents, correct material, weight, moisture, visible condition (mould, insects, wet patches, foreign matter, smell) and bag count. In toll milling the check is done together with the client's driver, and the result is written down and signed.",
"The plant's lab tools are a <b>moisture meter</b> and <b>sieves</b>. Other tests (protein, aflatoxin) are sent out when the client requires them."],
sci:[
"<b>Why moisture matters — water activity.</b> Moulds do not grow on 'moisture %' but on <i>available water</i>, called water activity (a<sub>w</sub>). Most storage moulds need a<sub>w</sub> above about 0.70. Maize at about 13–13.5% moisture at normal temperature sits below that line; at 15–16% it crosses it and mould can grow within days, especially in warm stores.",
"<b>Mycotoxins.</b> Some moulds (e.g. <i>Aspergillus flavus</i>) produce aflatoxin, which is toxic to poultry and passes into eggs and meat. Heat in the pellet mill does <b>not</b> destroy aflatoxin, so prevention at intake is the only control.",
"<b>Sampling statistics.</b> Mould and aflatoxin are not evenly spread — they occur in 'hot spots'. One grab from the top of a truck can miss them completely. Probing at several points and full depth, then mixing and splitting the sample, gives a result that represents the whole lot.",
"<b>Moisture meters</b> measure electrical properties of the grain that change with water content. They need the correct grain setting, a clean cell and grain at room temperature; very cold or hot grain gives false readings."],
op:{s:["Prepare the moisture meter (zero / check sample) and sampling probe.","Have the record book ready: date, client, material, vehicle, driver."],
r:["Check delivery note against the order.","Weigh or count bags; record gross/tare or bag count.","Inspect with the driver: photograph wet, torn or mouldy bags before unloading.","Probe 5–8 points (bulk) or ≥ 10% of bags (bagged).","Mix, split and test moisture; keep a labelled retained sample.","Decide: accept / accept with note / reject. Both sign."],
e:["Assign a lot number and stack location.","Enter the receipt in the stock book / Lark the same day."]},
adv:[
"<b>Conditional acceptance:</b> if maize is 14–14.5%, accept only with the client's written agreement and process it first; never store it long.",
"<b>Temperature probes</b> in incoming bulk show if a lot is already heating (biological activity).",
"<b>Retained samples</b> (labelled, 3 months) are the plant's evidence if a client later disputes quality.",
"<b>Trend the data:</b> keep moisture per supplier/client — repeat high readings show where to push for better drying."],
maint:[["Daily","Clean moisture meter cell; check with reference sample","Dust causes drift"],["Daily","Clean and dry sampling probe","Prevents cross-contamination"],["Monthly","Compare meter with an oven test (outside lab)","Confirms accuracy"],["Yearly","Weighbridge / scale certification","Legal and commercial accuracy"]],
ts:[["Meter readings jump","Wrong grain setting, cold grain, dirty cell","Correct setting, let sample warm, clean cell"],["Client disputes received weight","No joint check recorded","Always count/weigh with driver and sign"],["Mould found after storage","Accepted wet lot or leaking store","Tighten acceptance limit; inspect roof and stacks"]],
key:[["Maize moisture (accept)","≤ 13.5%"],["Soybean meal moisture","≤ 12%"],["Bag sampling","≥ 10% of bags"],["Bulk probing","5–8 points, full depth"],["Retained sample","3 months"]],
mcq:[["Moulds grow mainly according to…",["Grain colour","Water activity (available water)","Bag size","Protein"],1,"Water activity above ~0.70 allows storage moulds to grow."],
["Does pelleting heat destroy aflatoxin?",["Yes, completely","No","Only at 85 °C","Only in crumbs"],1,"Aflatoxin is heat-stable; prevent it at intake."],
["Why probe several points?",["It is faster","Mould occurs in hot spots","To weigh the truck","To cool the grain"],1,"One grab can miss contaminated areas."],
["Maize moisture acceptance limit?",["≤ 13.5%","≤ 18%","≤ 25%","No limit"],0,"Higher moisture risks mould."],
["Wet bags found on a delivery. First action?",["Unload and hide","Photograph and record with the driver","Mix with dry maize","Ignore"],1,"Joint records protect the plant."],
["Moisture meter on very cold grain will…",["Read correctly","Give false readings","Break","Read zero"],1,"Let the sample reach room temperature."],
["How long are retained samples kept?",["1 day","1 week","3 months","Forever"],2,"Evidence for disputes."],
["Who signs the receiving record?",["Only the store keeper","Store keeper and driver","Only the client","Nobody"],1,"Both confirm the condition and quantity."]]},

{id:"handling",t:"Storage and material handling",sub:"Stacks, screw conveyors, bucket elevators and magnets.",
fig:S("0 0 640 340",
T(20,24,"Bucket elevator","start","fh")+
`<rect class="fm" x="90" y="40" width="90" height="270" rx="8"/><circle class="fk2" cx="135" cy="68" r="24"/><circle class="fk2" cx="135" cy="282" r="24"/>`+
`<line class="fo" x1="111" y1="68" x2="111" y2="282"/><line class="fo" x1="159" y1="68" x2="159" y2="282"/>`+
[90,120,150,180,210,240].map(y=>`<path class="fp" d="M159 ${y} h14 v10 h-14z"/>`).join("")+
`<path class="ap" d="M40 290 H88" marker-end="url(#ar)"/><path class="ap" d="M182 60 H236 V90" marker-end="url(#ar)"/>`+
T(20,284,"Inlet","start","ft")+T(196,52,"Discharge","start","ft")+T(190,72,"Head pulley","start","ft")+T(190,286,"Boot","start","ft")+T(190,180,"Belt + buckets","start","ft")+
T(340,24,"Screw conveyor (side)","start","fh")+
`<rect class="fm" x="340" y="50" width="270" height="44" rx="6"/><path class="fo" d="M350 72 `+Array.from({length:12},(_,i)=>`q${10} ${i%2?18:-18} 20 0`).join(" ")+`"/>`+
`<path class="ap" d="M360 36 V50" marker-end="url(#ar)"/><path class="ap" d="M600 94 V114" marker-end="url(#ar)"/>`+T(344,128,"Fill ≈ 30–45% of trough – never packed full","start","ft")+
T(340,170,"Stack layout in store","start","fh")+
`<rect class="fo" x="340" y="182" width="270" height="140"/>`+[0,1,2].map(i=>`<rect class="fp" x="${372+i*78}" y="210" width="62" height="84"/>`).join("")+
T(345,316,"≥ 45 cm from walls · on pallets · lanes between","start","ft")),
cap:"Most chokes and most spillage happen in conveying, not in the main machines.",
basic:[
"Material spends most of its time not being processed but waiting and moving. Good storage keeps it dry, cool, pest-free and traceable; good handling moves it without chokes, spillage, damage or mixing.",
"<b>Screw conveyors</b> push material along a trough with a rotating helix. <b>Bucket elevators</b> lift material vertically in buckets on a belt. <b>Magnets</b> on the flow catch tramp metal before it reaches the hammer mill or pellet die.",
"In the store, bags stand on pallets, away from walls, with walking lanes, clearly labelled per client and lot, and used first-in first-out."],
sci:[
"<b>Screw conveyor capacity</b> depends on diameter, pitch, speed and fill. Overfilling a screw does not move more material — it raises torque and friction and leads to chokes. Designers use a fill of roughly 30–45% of the trough for free-flowing feed.",
"<b>Bucket elevator discharge</b> works by centrifugal force at the head pulley. If the belt slips (low tension) or buckets are overfilled, material falls back down the 'down leg' and builds up in the boot until the elevator chokes. Rising motor current is the early warning.",
"<b>Why stacks heat:</b> grain is alive; respiration of grain, insects and moulds produces heat and water. In a large stack the heat cannot escape, so temperature and moisture rise together — a self-accelerating spiral. Air gaps, pallets and ventilation break it.",
"<b>Magnet physics:</b> a permanent magnet's pull falls quickly with distance. Material must flow close to the magnet face in a thin layer, and collected metal must be cleaned off, otherwise the build-up pushes new metal away from the field."],
op:{s:["Check conveyor guards and covers are closed.","Clean magnets and record what was found.","Start conveyors from the delivery end backwards."],
r:["Feed elevators and screws evenly — never surge-dump.","Watch elevator and screw amps; a rising trend means a choke is forming.","Keep store doors closed against birds and rain."],
e:["Run conveyors empty before stopping.","Sweep spillage; check stacks for heating, insects and leaks weekly."]},
adv:[
"<b>Planned addition at Thika:</b> a bucket elevator after the hammer mill is planned to raise grinding output — conveying away ground material quickly keeps the screen clear.",
"<b>Elevator belt tension:</b> set so the belt does not slip at full load; check tracking so buckets do not hit the casing.",
"<b>Boot clean-out:</b> elevators should have clean-out doors used at product change to avoid carry-over.",
"<b>Pest control:</b> fumigation must be done only by licensed operators, with re-entry times respected."],
maint:[["Shift","Clean magnets","Protect hammer mill and die"],["Weekly","Check elevator belt tension, tracking and buckets","Prevents slip and chokes"],["Weekly","Inspect screw flights and hanger bearings","Wear reduces capacity"],["Monthly","Gearbox oil levels on conveyors","Overheating prevention"],["Monthly","Store roof and gutters","Leaks cause mould"]],
ts:[["Elevator chokes","Overfeeding, belt slip, worn buckets","Reduce feed, tension belt, replace buckets"],["Screw trips on overload","Overfilled, foreign object, worn hanger bearing","Clear with LOTO, steady feed, replace bearing"],["Metal found in die","Magnet dirty or bypassed","Clean every shift; never remove magnets"],["Bags at stack centre warm","Biological heating","Restack with gaps, use that lot first"]],
key:[["Screw fill","≈ 30–45%"],["Stacks from walls","≥ 45 cm"],["Pallet height","10–15 cm"],["Magnet cleaning","Every shift"],["Rotation","FIFO"]],
mcq:[["What happens if a screw conveyor is overfilled?",["More capacity","Higher torque and chokes","Better mixing","Lower amps"],1,"Fill only about 30–45%."],
["Bucket elevators discharge by…",["Gravity only","Centrifugal force at the head","Air pressure","Magnets"],1,"Correct belt speed throws material out."],
["Early warning of an elevator choke?",["Rising motor amps","Lower noise","Cold motor","Dust"],0,"Amps rise as the boot fills."],
["Why do grain stacks heat up?",["Sunlight only","Respiration of grain, insects and moulds","Electric lights","Pallets"],1,"Biological activity produces heat and water."],
["Magnet pull with distance…",["Increases","Falls quickly","Stays the same","Reverses"],1,"Flow must pass close to the magnet face."],
["Stack distance from walls?",["0 cm","≥ 45 cm","5 cm","2 m"],1,"Allows inspection and pest control."],
["Who may fumigate the store?",["Any worker","Licensed operators only","The driver","The client"],1,"Fumigants are highly toxic."],
["Conveyors are started…",["From intake first","From the delivery end backwards","Randomly","All at once"],1,"Downstream first prevents chokes."]]},

{id:"grinding",t:"Grinding – the hammer mill",sub:"Particle size reduction: the first value-adding step.",
fig:S("0 0 640 360",
`<circle class="fm" cx="250" cy="190" r="140"/>`+
`<path class="scr" d="M120 230 A135 135 0 0 0 380 230"/>`+
`<circle class="fk2" cx="250" cy="190" r="34"/>`+
[0,60,120,180,240,300].map(a=>{const r=a*Math.PI/180,x1=250+34*Math.cos(r),y1=190+34*Math.sin(r),x2=250+112*Math.cos(r),y2=190+112*Math.sin(r);return `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="#8a6a10" stroke-width="10" stroke-linecap="round"/>`}).join("")+
`<path class="ap" d="M250 6 V52" marker-end="url(#ar)"/>`+T(262,30,"Inlet (via magnet)","start","ft")+
`<path class="ap" d="M250 332 V356" marker-end="url(#ar)"/>`+T(262,352,"Ground product + air-assist","start","ft")+
`<path class="fo" d="M330 110 A110 110 0 0 1 360 170" marker-end="url(#ar)"/>`+T(370,140,"Rotation ≈ 2,980 rpm","start","ft")+
T(420,215,"Hammers (swing)","start","ft")+`<line class="fo" x1="418" y1="210" x2="350" y2="215"/>`+
T(420,250,"Screen (sets size)","start","ft")+`<line class="fo" x1="418" y1="246" x2="378" y2="246"/>`+
T(420,285,"Hammer–screen gap","start","ft")+`<line class="fo" x1="418" y1="280" x2="352" y2="276"/>`+
T(420,320,"Tip speed v = π·D·n/60","start","fh")),
cap:"SFSP 60×60 (55 kW) for the pellet line; SFSP 56×40 (37 kW) for layer mash.",
basic:[
"The hammer mill breaks grain into small particles by impact. Fast-swinging steel hammers hit the grain and throw it against the casing and screen; particles small enough pass through the screen holes, the rest is hit again.",
"Grinding matters because smaller particles mix more evenly, absorb steam faster, bind into stronger pellets and are digested better. But too fine costs energy, makes dust and can cause gizzard problems in poultry.",
"Thika has two mills: <b>SFSP 60×60</b> (55 kW, 4–12 t/h) and a separate <b>SFSP 56×40</b> (37 kW, 2–8 t/h) for layer mash. Screen size is the main setting the operator controls."],
sci:[
"<b>Impact energy.</b> Kinetic energy of the hammer tip is ½·m·v². Doubling tip speed gives four times the impact energy. Tip speed: <div class='eq'>v = π × D × n ÷ 60 &nbsp;(D in m, n in rpm)</div> Example: 0.60 m rotor at 2,980 rpm → v = 3.1416 × 0.60 × 2,980 ÷ 60 ≈ <b>94 m/s</b>. Typical feed mills run 80–110 m/s. (Check your nameplate for exact rotor diameter and speed.)",
"<b>Particle size and surface area.</b> Halving particle size doubles the surface area per kg. More surface means faster steam penetration in the conditioner and more contact points between particles in the pellet — this is why fine grinding improves pellet durability.",
"<b>Energy rises steeply with fineness.</b> Going from a 4 mm to a 2 mm screen can more than double kWh/t and reduce t/h. Choose the coarsest screen that still gives the pellet quality and uniformity required.",
"<b>Measuring size.</b> Particle size is measured by sieving a sample through a stack of sieves and calculating the geometric mean diameter (d<sub>gw</sub>, in µm). Pellet feeds are often 600–900 µm; layer mash is usually coarser for gizzard function. Uniformity matters as well as the average.",
"<b>Air-assist.</b> Air drawn through the screen pulls fine particles out quickly and cools the mill. Without it, particles stay in the chamber, are over-ground, the screen blinds and output drops."],
op:{s:["Confirm screen size for the product (e.g. 2.5–3 mm pellet feed; 3–4 mm layer mash).","Check screen is not torn and is seated correctly; door locked.","Clean the magnet; check bearings temperature from last shift log.","Start downstream conveying first, then the mill motor; wait for full speed."],
r:["Open the feeder slowly; increase until amps reach 80–90% of rated.","Keep feed steady — amps should be flat, not hunting.","Every hour, rub a handful of ground product: no whole kernels, uniform size.","Listen for knocking (tramp metal / broken hammer) and stop at once if heard."],
e:["Stop the feeder; let the mill run empty for 30–60 s.","Stop the mill, then downstream conveyors.","Record running hours, tonnes and any screen/hammer change."]},
adv:[
"<b>Hammer rotation:</b> hammers have four wearing corners. Turn them when the leading edge is rounded (output drops and amps rise for the same t/h). Replace complete sets so the rotor stays balanced.",
"<b>Reversing rotor</b> (if the mill supports it) uses both edges of the hammers before turning.",
"<b>Screen open area</b>: thin screens with more holes grind faster; worn holes become oval and pass coarse particles — replace screens when holes are enlarged.",
"<b>Output limit:</b> if amps are low but output cannot be raised, the problem is usually removal of ground material (conveyor/air-assist), not the mill — this is why the extra elevator is planned.",
"<b>Specific energy (kWh/t)</b> trend per screen size is the best indicator of hammer and screen wear."],
maint:[["Shift","Clean magnet; check vibration and noise","Early warning of damage"],["Daily","Check screen for tears; clear blinded holes","Torn screen = coarse feed"],["Weekly","Inspect hammers; rotate when edges rounded","Keeps output and efficiency"],["Weekly","Check bearing temperature (IR gun) and grease per manual","Bearings fail from heat"],["Monthly","Check hammer-screen clearance and pins for wear","Uneven wear causes imbalance"],["As needed","Replace hammers in balanced sets (equal weight)","Prevents vibration and bearing failure"]],
ts:[["Low output, normal amps","Screen blinded, poor air-assist, conveying bottleneck","Clean screen, check aspiration, check screw/elevator"],["High amps, low output","Worn hammers, too fine screen","Rotate/replace hammers, check screen size"],["Strong vibration","Broken or unbalanced hammers, bearing failure","Stop, LOTO, inspect, replace in sets"],["Whole kernels in product","Torn screen or gap at screen seat","Replace screen, seat correctly"],["Knocking noise","Tramp metal","Stop at once; check magnet"]],
key:[["SFSP 60×60","55 kW · 4–12 t/h"],["SFSP 56×40 (layer)","37 kW · 2–8 t/h"],["Tip speed (typical)","80–110 m/s"],["Screen – pellet feed","2.5–3 mm"],["Screen – layer mash","3–4 mm"],["Motor load","80–90% rated amps"]],
mcq:[["Rotor 0.60 m at 2,980 rpm. Tip speed ≈ ?",["47 m/s","94 m/s","150 m/s","30 m/s"],1,"π × 0.60 × 2,980 ÷ 60 ≈ 94 m/s."],
["Doubling tip speed multiplies impact energy by…",["2","4","1.5","8"],1,"Energy ∝ v²."],
["Halving particle size does what to surface area?",["Halves it","Doubles it","No change","Quadruples it"],1,"More surface for steam and binding."],
["What sets final grind size?",["Motor size","Screen hole size","Bag size","Steam"],1,"Particles leave through the screen holes."],
["Low output with low amps usually means…",["Hammers too sharp","Ground material not removed fast enough","Too much steam","Die worn"],1,"Fix conveying and air-assist."],
["Hammers are replaced…",["One at a time","In balanced sets","Never","Only the broken one"],1,"Unbalance destroys bearings."],
["Knocking noise in the mill. You…",["Increase feed","Stop at once","Ignore","Add water"],1,"Tramp metal or broken hammer."],
["Finer screen effect on kWh/t?",["Lower","Higher","No change","Zero"],1,"Energy rises steeply with fineness."]]}
);
CH.push(
{id:"batching",t:"Batching and weighing",sub:"The formula is only as good as the scale and the person using it.",
fig:S("0 0 640 330",
T(20,26,"Example 1,000 kg batch – share of weight","start","fh")+
`<rect x="20" y="44" width="420" height="44" class="fp"/><rect x="440" y="44" width="150" height="44" class="fm"/><rect x="590" y="44" width="30" height="44" class="fs2"/>`+
T(30,72,"Majors ≈ 70% (maize, bran…)","start","ft")+T(446,72,"Minors ≈ 25%","start","ft")+
`<line class="fo" x1="605" y1="90" x2="605" y2="120"/>`+T(620,136,"Micros 0.25–5%","end","ft")+T(620,154,"(premix, salt, additives)","end","ft")+
T(20,196,"Weighing order","start","fh")+
B(20,210,120,54,"1. Zero|the scale","fk2")+A(140,237,160,237)+B(160,210,120,54,"2. Majors")+A(280,237,300,237)+B(300,210,120,54,"3. Minors")+A(420,237,440,237)+B(440,210,180,54,"4. Premix at 104|(tick-sheet)","fs2")+
T(20,300,"Error effect: 1 kg premix error in 1,000 kg = 0.1% of batch, but up to 20–40% of the vitamin dose","start","ft")),
cap:"Small ingredients carry the biggest risk: a premix error is invisible but hits bird health directly.",
basic:[
"Batching means weighing each ingredient for one batch exactly as the formula says. On the Thika mash line, ingredients are weighed manually and dumped batch-wise (1,000 kg batch) before the hammer mill; premix is added at the <b>104 dumping point</b>.",
"Ingredients are grouped by amount: <b>majors</b> (maize, wheat bran, soybean meal), <b>minors</b> (limestone, oil, sunflower cake) and <b>micros</b> (vitamin-mineral premix, salt, enzymes, toxin binders, medications).",
"Every batch is recorded: which ingredients, actual weights, who weighed, and a tick on the premix sheet."],
sci:[
"<b>Relative error.</b> A scale's error is not equally important for all ingredients. A 2 kg error on 600 kg maize is 0.3% — harmless. A 2 kg error on 5 kg of premix is 40% of the vitamins, trace minerals and additives for that batch. This is why micros need a smaller, more accurate scale and a double-check.",
"<b>Scale resolution.</b> Use a scale whose division is small compared with the amount weighed — as a rule, the smallest amount weighed should be at least 20–50 divisions. A 100 kg scale with 0.1 kg divisions is fine for 5 kg of premix; a 1,000 kg scale with 0.5 kg divisions is not.",
"<b>Tare and zero drift.</b> Load cells drift with temperature, dust build-up and impacts. Zeroing before each weighing removes drift; a daily test-weight check confirms the scale still reads correctly across its range.",
"<b>Where micros go.</b> Micro-ingredients placed in the middle of the batch spread faster in the mixer than those dropped on top of the pile or against the wall, where they can stick or stay in a corner."],
op:{s:["Collect the client's batch sheet; confirm product, batch size and number of batches.","Zero both scales; check each with a test weight and record.","Bring the right client's materials only; check labels."],
r:["Weigh one ingredient at a time to ± 0.5% (majors, then minors), record each actual weight, and keep each in its own bag until all are weighed (SOP-007).","Weigh premix on the small scale; add at 104; tick the sheet for that batch number.","Add liquids only through the mixer's liquid system, not by hand.","Tell the panel operator 'batch complete' before the next starts.","Count used and empty bags."],
e:["Compare premix bags used with batches made — they must match.","Report remaining stock per client.","Clean the dump area; spillage returns only to the same client's batch."]},
adv:[
"<b>Premix reconciliation</b>: at the end of a job, premix used ÷ batches = inclusion per batch. Any difference shows a missed or doubled addition.",
"<b>Pre-weighed premix packs</b> (one bag per batch, labelled) make checking easy and reduce errors.",
"<b>Batch size vs mixer</b>: never exceed the mixer's rated volume; for light, bulky materials (bran-rich mash) reduce the batch weight.",
"<b>Medicated feed</b>: record lot numbers of medications; plan flushing afterwards."],
maint:[["Daily","Zero and test-weight check on every scale","Detects drift"],["Weekly","Clean under scale platforms; check load cell cables","Debris and damage cause errors"],["Every 6 months","Multi-point calibration","Accuracy across range"],["Yearly","Weights & Measures certification","Legal requirement"]],
ts:[["Batch total wrong","Scale not zeroed, wrong reading","Re-zero; re-weigh"],["Premix bags left over","Batches missed premix","Hold product, investigate, inform Production Manager"],["Scale drifts during day","Dust under platform, temperature","Clean, re-zero; calibrate"],["Two clients' maize mixed","Unlabelled stacks","Label and separate every lot"]],
key:[["Mash batch","1,000 kg"],["Premix point","104 dumping hopper"],["Tolerance (SOP-007)","± 0.5% every ingredient"],["Scale check","Daily, test weight"],["Record","Every batch, every ingredient"]],
mcq:[["A 2 kg error on 5 kg premix is…",["0.2%","4%","40%","2%"],2,"2 ÷ 5 × 100 = 40% of the dose."],
["Where is premix added on the mash line?",["101 screw","104 dumping point","Packing scale","Cooler"],1,"Premix goes in at 104."],
["What is done before each weighing?",["Zero the scale","Wet the bag","Start the boiler","Nothing"],0,"Zero removes drift."],
["Micro-ingredients are best placed…",["On top of the pile","In the middle of the batch","Against the wall","After mixing"],1,"They spread faster from the middle."],
["Which scale for 5 kg premix?",["1,000 kg scale, 0.5 kg steps","100 kg scale, 0.1 kg steps","Truck weighbridge","Guess by volume"],1,"Small divisions for small amounts."],
["Premix bags left over at the end of a job means…",["Good saving","Some batches may have missed premix","Normal","Client error"],1,"Hold and investigate."],
["Batch size for bulky bran-rich mash should be…",["Increased","Reduced to fit mixer volume","Doubled","Unchanged always"],1,"Volume, not only weight, limits the mixer."],
["How often is the scale test-weighed?",["Daily","Yearly only","Never","Monthly"],0,"Daily check."]]},

{id:"mixing",t:"Mixing",sub:"Turning a pile of ingredients into a uniform feed.",
fig:S("0 0 640 300",
`<path class="fm" d="M40 70 H600 V200 Q600 260 540 260 H100 Q40 260 40 200 Z"/>`+
`<line x1="20" y1="165" x2="620" y2="165" stroke="var(--ink)" stroke-width="6"/>`+
`<path class="fo" stroke-width="3" d="M60 165 `+Array.from({length:10},(_,i)=>`a27 70 0 0 ${i%2} 54 0`).join(" ")+`"/>`+
`<path class="fop" d="M60 165 `+Array.from({length:10},(_,i)=>`a27 36 0 0 ${i%2?0:1} 54 0`).join(" ")+`"/>`+
`<path class="ap" d="M120 112 H300" marker-end="url(#ar)"/><path class="ap" d="M520 218 H340" marker-end="url(#ar)"/>`+
T(130,104,"Outer ribbon →","start","ft")+T(512,240,"← Inner ribbon","end","ft")+
`<rect class="fk2" x="290" y="260" width="60" height="20"/>`+T(360,286,"Discharge gate","start","ft")+
[160,320,480].map(x=>`<path class="as" d="M${x} 30 V66" marker-end="url(#ar)"/>`).join("")+T(500,30,"Liquid spray nozzles","start","ft")),
cap:"Ribbon mixer: two opposed ribbons move material back and forth while lifting it — convective mixing.",
basic:[
"The mixer makes every part of the batch carry the same nutrients. Mixing is judged by <b>uniformity</b>: if you take ten samples from one batch, a marker ingredient (e.g. salt) should be nearly the same in all of them.",
"The Thika mash mixer works in batches: the full 1,000 kg batch is collected in the mixing bin, dropped into the 105 mixer, mixed for a timed 3–5 minutes (SOP-005), then the gate opens to packing. The mixer has a liquid addition option.",
"Mixing time is set by testing, not by habit. Too short = non-uniform feed; much too long = wasted capacity and possible separation."],
sci:[
"<b>Three mechanisms.</b> <i>Convection</i>: ribbons move groups of particles from one place to another (fast, large scale). <i>Diffusion</i>: individual particles move between neighbours (slow, small scale). <i>Shear</i>: layers slide against each other. Ribbon and paddle mixers rely mainly on convection.",
"<b>Coefficient of variation (CV).</b> <div class='eq'>CV % = standard deviation ÷ mean × 100</div> Take 10–20 samples across one batch and test the marker. CV ≤ 5% is excellent, 5–8% good, 8–12% acceptable, above 12% the mix is not homogeneous.",
"<b>Segregation.</b> Particles of different size, shape and density separate when material flows, drops or vibrates — fine heavy limestone sinks, light bran rises. That is why uniform grinding helps, why over-long mixing does not help, and why free-falls after the mixer should be short.",
"<b>Liquids.</b> Liquids sprayed as fine droplets coat many particles; poured in a stream they make balls that never break up. Wet mixing time is added after liquid addition ends."],
op:{s:["Check the mixer is empty, gate closes fully, no build-up on ribbons.","Confirm the mix timer is set to 3–5 min (SOP-005) – timed, never estimated."],
r:["Load the complete batch before starting the timer.","Add liquids through nozzles while mixing; continue for wet mix time.","Discharge completely; watch that the gate does not leak during the next batch.","After medicated feed, flush with a clean batch before the next product."],
e:["Inspect and clean ribbon build-up at the end of the day.","Record batch count and any gate fault."]},
adv:[
"<b>Mixer validation (CV test):</b> add a known amount of salt; take 10 samples from different points at discharge; test chloride (e.g. Quantab strips). Repeat at different mix times to find the shortest time with a good CV (≤ 8%). Retest every 6 months and after repairs.",
"<b>Fill level:</b> a ribbon mixer needs at least ~60% fill (the shaft must be covered); under-filled or over-filled mixers both give poor CV.",
"<b>Ribbon-to-trough clearance</b> grows with wear (should be only a few mm). Large clearance leaves a dead layer that does not mix and causes carry-over.",
"<b>Sequencing to limit carry-over:</b> run medicated or high-additive feeds last of the day, then flush."],
maint:[["Daily","Check gate seal; clean liquid nozzles","Leaks spoil the next batch"],["Weekly","Inspect ribbons for build-up and damage","Build-up reduces mixing"],["Monthly","Check ribbon-trough clearance; gearbox oil","Wear creates dead zones"],["6-monthly","CV test","Proves mixing time"]],
ts:[["Lumps of premix in feed","Premix dumped in one spot, short mix","Add mid-batch; validate time"],["Oil balls","Liquid poured, blocked nozzles","Clean nozzles; spray while mixing"],["Gate leaks","Worn seal, gate not closing","Adjust limit switch; replace seal"],["High CV","Short time, worn ribbons, wrong fill","Retest time; repair; correct batch size"]],
key:[["Mash mixer","105 · batch 1,000 kg"],["Mixing time (SOP-005)","3–5 min, timed"],["Mixer rated capacity","8 t/h"],["CV rating","≤ 5 excellent · 5–8 good · 8–12 acceptable"],["CV test","Every 6 months"]],
mcq:[["CV % =",["Mean ÷ SD","SD ÷ mean × 100","Max − min","Sum ÷ 10"],1,"Coefficient of variation."],
["A CV of 4% means the mix is…",["Excellent","Not homogeneous","Poor","Unknown"],0,"≤ 5% excellent, 5–8% good, 8–12% acceptable."],
["Ribbon mixers mix mainly by…",["Diffusion","Convection","Heat","Magnetism"],1,"Ribbons move groups of particles."],
["Why can very long mixing be bad?",["It is never bad","Segregation and wasted time","It heats feed to 90 °C","It adds moisture"],1,"Different particles can separate."],
["Liquids should be…",["Poured in one stream","Sprayed during mixing","Added after packing","Added in the cooler"],1,"Spraying avoids balls."],
["Mixing time per SOP-005?",["30 s","3–5 min, timed","20 min","1 hour"],1,"Use a timer – never estimate."],
["How many samples for a CV test?",["1","10","100","2"],1,"Ten samples from one batch."],
["Large ribbon-trough clearance causes…",["Better mixing","A dead layer and carry-over","Higher capacity","Cooler feed"],1,"Unmixed layer stays behind."]]},

{id:"boiler",t:"Steam generation – the biomass boiler",sub:"Dry, steady steam is the hidden ingredient of every pellet.",
fig:S("0 0 640 340",
`<rect class="fm" x="40" y="80" width="250" height="180" rx="10"/>`+`<rect class="fk2" x="60" y="190" width="110" height="60" rx="6"/>`+
[0,1,2].map(i=>`<rect x="${72+i*32}" y="${218-i*4}" width="26" height="10" class="fp" transform="rotate(-12 ${85+i*32} 223)"/>`).join("")+
`<path d="M80 210 q10 -30 20 0 q10 -30 20 0 q10 -30 20 0" fill="#e0a526" opacity=".8"/>`+T(64,272,"Furnace (firewood)","start","ft")+
[110,130,150,170].map(y=>`<line x1="180" y1="${y}" x2="280" y2="${y}" stroke="var(--ink)" stroke-width="3"/>`).join("")+T(186,100,"Fire tubes","start","ft")+
`<rect x="44" y="84" width="242" height="40" fill="#7aa5c8" opacity=".35"/>`+T(50,118,"water level","start","ft")+
`<path class="as" d="M240 80 V40 H420" marker-end="url(#ar)"/>`+T(250,32,"Main steam valve","start","ft")+
B(420,22,90,40,"Trap +|drain","fa2")+`<path class="as" d="M510 42 H540 V90" marker-end="url(#ar)"/>`+B(500,90,100,44,"Pressure|reducing","fs2")+`<path class="as" d="M550 134 V170" marker-end="url(#ar)"/>`+B(490,170,120,44,"Conditioner","fk2")+
`<circle class="fm" cx="120" cy="56" r="16"/>`+T(140,60,"Gauge","start","ft")+`<rect class="fs2" x="196" y="50" width="16" height="30"/>`+T(160,22,"Safety valve","start","ft")+
`<path class="ar" d="M80 260 V300 H140"/>`+T(146,304,"Blowdown","start","ft")+`<path class="aa" d="M290 130 H340 V300 H300" marker-end="url(#ar)"/>`+T(346,250,"Feedwater","start","ft")+
`<path class="ar" d="M290 200 h40" />`+T(360,200,"Flue gas → chimney","start","ft")),
cap:"500 kg/hr wood-fired vertical boiler with GK380-3.5 controller: firewood heats the water; steam is dried, reduced in pressure and sent to the conditioner.",
basic:[
"The boiler turns water into steam using heat from burning firewood. The steam goes to the conditioner, where it heats and moistens the mash before pelleting.",
"The boiler is a pressure vessel. It is safe only when the water level is right, the safety valve works and the operator follows the routine. Low water is the most dangerous fault.",
"Fuel quality is part of operation: Thika accepts firewood up to 30% moisture and prefers Blue Gum for its higher heat, longer burn and less smoke. Every load is moisture-tested."],
sci:[
"<b>Latent heat.</b> Turning 1 kg of water at 100 °C into steam takes about 2,257 kJ — more than five times the heat needed to warm it from 0 to 100 °C. When steam condenses on cold mash, it gives back this latent heat (about 2,100–2,200 kJ/kg at typical pressures). That is why steam heats mash so quickly.",
"<b>Wet steam vs dry steam.</b> Steam carrying water droplets (wet steam) delivers less heat per kg but more water. The conditioner reaches the temperature with too much moisture, and the die chokes. Steam traps, drain points and a separator remove condensate.",
"<b>Why reduce pressure before the conditioner?</b> Steam is sent at higher pressure (smaller pipes, less condensate) and reduced to about 1.5–2.5 bar near the conditioner. Lower-pressure steam has slightly more latent heat per kg and flows more evenly into the mash.",
"<b>Fuel moisture.</b> Dry wood has about 18–19 MJ/kg. Water in the wood must be evaporated, using part of that energy. Approximate useful heat: <div class='eq'>Net CV (MJ/kg) ≈ 19.2 × (1 − M) − 2.44 × M &nbsp;(M = moisture fraction)</div> At 30% → ≈ 12.7 MJ/kg; at 50% → ≈ 8.4 MJ/kg. Wet wood can cost 50% more fuel for the same steam.",
"<b>Scale.</b> Hard water leaves mineral scale on heating surfaces. Scale conducts heat poorly, so the metal behind it runs hotter and fuel use rises; heavy scale can cause tube failure. Soft feedwater and regular blowdown prevent it."],
op:{s:["Check water level glass (blow it through to confirm a true reading).","Check feed pump, pressure gauge and that the safety valve is free.","Check firewood moisture of the day's stock.","Light the fire gradually; raise pressure slowly."],
r:["Fire in small, regular loads to keep pressure steady.","Watch the water level continuously.","Open the main steam valve slowly to avoid water hammer; drain the line first.","Check the gauge glass and log pressure, water level and fuel at least every hour (SOP-010).","Inform the pellet operator before stopping steam."],
e:["Blow down the boiler and gauge glass as scheduled.","Let the fire burn down; never leave a high fire unattended.","Record fuel used, hours and faults."]},
adv:[
"<b>Steam-to-fuel ratio</b> (kg steam per kg wood) is the boiler's efficiency indicator — track it weekly; a falling ratio means wet wood, scale or dirty tubes.",
"<b>Steam demand</b>: conditioning adds about 3–5% moisture, so 3 t/h of pellets needs roughly 90–150 kg/h of steam plus line losses.",
"<b>Water treatment</b>: measure feedwater hardness and boiler water TDS; set blowdown frequency from TDS, not by guess.",
"<b>Pressure stability</b> is more important than high pressure — fluctuations make conditioning temperature swing."],
maint:[["Shift","Gauge glass and blowdown","Removes sludge, confirms level"],["Daily","Clean ash and grate","Air flow and combustion"],["Weekly","Clean fire tubes / flue","Soot insulates tubes"],["Monthly","Check steam traps and valves","Leaks waste steam"],["Yearly","Statutory inspection; safety valve test","Legal and safety"]],
ts:[["Low pressure","Wet wood, scaled or sooty tubes, low air","Use dry wood, clean tubes, check draught"],["Water level falling fast","Feed pump fault, leak","Check pump; if level not visible STOP firing"],["Wet steam at conditioner","Failed traps, no drain","Repair traps, drain line"],["Heavy smoke","Wet wood, too much fuel at once","Smaller loads, dry wood"]],
key:[["Boiler","500 kg/hr wood-fired vertical · GK380-3.5 controller"],["Firewood moisture","≤ 30% (Blue Gum preferred)"],["Steam at conditioner","≈ 1.5–2.5 bar, dry"],["Latent heat","≈ 2,100–2,260 kJ/kg"],["Log","Every hour"]],
mcq:[["Most dangerous boiler fault?",["High smoke","Low water","Cold feedwater","Dirty floor"],1,"Low water can overheat and rupture the boiler."],
["Water not visible in gauge glass. You…",["Pump water in fast","Stop firing and call supervisor","Increase fire","Open safety valve"],1,"Cold water into an overheated boiler can explode it."],
["Steam heats mash quickly because of…",["Its colour","Latent heat released on condensing","Pressure only","Electricity"],1,"≈ 2,100+ kJ per kg released."],
["Wet steam causes…",["Better pellets","Too much water and die chokes","Less fuel","Faster cooling"],1,"Remove condensate with traps."],
["Wood at 50% moisture vs 30% gives…",["More heat","Much less useful heat","Same heat","No heat"],1,"≈ 8.4 vs 12.7 MJ/kg."],
["Scale on tubes causes…",["Lower fuel use","Higher fuel use and overheating","Drier steam","Nothing"],1,"Scale insulates heating surfaces."],
["Why open the main valve slowly?",["Save fuel","Avoid water hammer","Valve is stiff","Make noise"],1,"Water slugs can break pipes."],
["Max firewood moisture accepted at Thika?",["30%","50%","10%","Any"],0,"Test every load."]]},

{id:"conditioning",t:"Steam conditioning",sub:"Heat + moisture + time: preparing mash to bind.",
fig:S("0 0 640 300",
`<rect class="fm" x="40" y="90" width="520" height="110" rx="55"/>`+`<line x1="30" y1="145" x2="570" y2="145" stroke="var(--ink)" stroke-width="5"/>`+
Array.from({length:14},(_,i)=>`<rect x="${70+i*34}" y="${i%2?150:112}" width="10" height="34" class="fp" transform="rotate(${i%2?30:-30} ${75+i*34} 145)"/>`).join("")+
`<path class="ap" d="M70 30 V86" marker-end="url(#ar)"/>`+T(84,46,"Mash from 201 feeder","start","ft")+
[200,280,360].map(x=>`<path class="as" d="M${x} 40 V86" marker-end="url(#ar)"/>`).join("")+T(380,46,"Steam injection","start","ft")+
`<path class="ap" d="M540 200 V250" marker-end="url(#ar)"/>`+T(554,248,"To die","start","ft")+
`<circle class="fs2" cx="500" cy="80" r="12"/>`+T(470,70,"T probe","end","ft")+
`<path class="ar" d="M90 230 H500" marker-end="url(#ar)"/>`+T(100,256,"Retention ≈ 8–15 s · temperature 25 °C → 75–85 °C · moisture +3–5%","start","ft")),
cap:"202 single conditioner on the SZLH350: paddle angle sets retention time.",
basic:[
"Conditioning adds steam to the mash just before the pellet die. The mash gets hot, slightly wet and soft, so it flows through the die and binds into durable pellets.",
"The three controls are <b>temperature</b> (75–85 °C for poultry), <b>moisture added</b> (3–5%) and <b>retention time</b> (about 8–15 s in our paddle conditioner). Good conditioning is the single biggest factor in pellet quality and die life.",
"Squeeze test: conditioned mash should hold its shape lightly in the hand and then crumble — not wet and sticky, not dry and dusty."],
sci:[
"<b>Heat balance (worked example).</b> Mash specific heat ≈ 1.7 kJ/kg·°C. 1% steam = 10 g steam per kg mash. It releases ≈ 10 g × 2.2 kJ/g = 22 kJ, plus a little sensible heat. Temperature rise ≈ 22 ÷ 1.7 ≈ <b>13 °C per 1% moisture</b>. The feed-technology rule of thumb is similar: <b>+10 °C ≈ +0.6–0.7% moisture</b> with saturated steam. So mash at 25 °C needs about 3.5–4% steam to reach ~77–80 °C. <div class='eq'>ΔT ≈ 13–16 °C per 1% added moisture</div>",
"<b>What heat and water do.</b> Starch partly gelatinises (granules absorb water and swell, becoming sticky); proteins soften and act as glue; fats melt and lubricate. Only part of the starch gelatinises in normal conditioning — enough to help bonding.",
"<b>Binding mechanisms in a pellet.</b> Capillary forces of thin water films, solid bridges formed when gelatinised starch and dissolved sugars dry and harden in the cooler, and mechanical interlocking of particles pressed together.",
"<b>Why retention time matters.</b> Steam condenses on the surface first; heat and water need time to penetrate each particle. Coarse particles need longer. Too short a time leaves a wet surface with a dry core. A paddle conditioner typically gives about 8–15 s (up to ~30 s); hygienising for Salmonella control uses 80–95 °C held for 30 s up to several minutes in a retentioner.",
"<b>Heat-sensitive ingredients.</b> Some enzymes and vitamins lose activity at high temperature for long times — follow the client's/nutritionist's maximum temperature."],
op:{s:["Drain condensate from the steam line; confirm traps are working.","Confirm with the boiler operator that pressure is stable.","Start the conditioner before the feeder."],
r:["Start feed at low rate, then open steam gradually.","Raise feed and steam together to reach the target temperature.","Hold temperature within ± 2 °C; check the squeeze test every 30 min.","If amps surge or wet lumps appear, reduce steam and check traps."],
e:["Close steam before stopping the feeder.","Run the conditioner empty; clean build-up at the outlet."]},
adv:[
"<b>Paddle angle:</b> turning paddles to push forward less (more neutral) increases retention time; set them per manufacturer and record the setting.",
"<b>Temperature from moisture, not the reverse:</b> if you need 85 °C but the die chokes, the steam is probably wet — fix steam quality rather than reducing temperature.",
"<b>Oil level in formula:</b> above ~2–3% in the mixer, pellets lose durability regardless of conditioning.",
"<b>Starter crumbs:</b> good conditioning reduces fines at the crumbler too."],
maint:[["Daily","Clean conditioner outlet and inspection door","Build-up becomes mouldy lumps"],["Weekly","Inspect paddles and steam nozzles","Worn paddles change retention"],["Monthly","Calibrate temperature probe","False readings"],["Monthly","Steam valve and trap check","Steam quality"]],
ts:[["Wet lumps at outlet","Wet steam, too much steam","Drain line, repair traps, reduce steam"],["Can't reach temperature","Low pressure, high feed rate","Check boiler; reduce feed"],["Temperature swings","Unsteady feed or steam pressure","Steady the feeder; stabilise boiler"],["Low PDI despite 80 °C","Short retention, coarse grind","Adjust paddles; finer screen"]],
key:[["Temperature (poultry)","75–85 °C"],["Moisture added","3–5%"],["Retention (paddle conditioner)","≈ 8–15 s (up to ~30 s)"],["Steam pressure","≈ 1.5–2.5 bar"],["Rule of thumb","+10 °C ≈ +0.6–0.7% moisture"]],
mcq:[["Mash at 25 °C with 4% steam reaches about…",["40 °C","77 °C","120 °C","100 °C exactly"],1,"≈ 25 + 4 × 13 ≈ 77 °C."],
["Target conditioning temperature for poultry?",["40–50 °C","75–85 °C","100–110 °C","20 °C"],1,"With dry steam."],
["Starch gelatinisation means…",["Starch burns","Granules absorb water and swell, becoming sticky","Starch freezes","Starch disappears"],1,"Helps binding."],
["Why is retention time needed?",["To cool mash","Heat and water need time to penetrate","To weigh mash","No reason"],1,"Otherwise wet outside, dry core."],
["Wet lumps at the conditioner outlet mean…",["Perfect","Wet steam / too much steam","Too little steam","Die too thin"],1,"Fix traps and steam."],
["Which bonds form in the cooler?",["Solid bridges as starch and sugars dry","Magnetic bonds","Ice","None"],0,"Drying hardens the bridges."],
["Squeeze test of good conditioned mash:",["Drips water","Holds shape then crumbles","Pure dust","Burns hand"],1,"Lightly cohesive."],
["Paddles made more neutral will…",["Shorten retention","Increase retention","Stop steam","Raise pressure"],1,"Slower forward movement."]]}
);
CH.push(
{id:"pelleting",t:"Pelleting – the SZLH350 pellet mill",sub:"Compression through a ring die: where most energy and skill go.",
fig:S("0 0 640 360",
`<circle cx="200" cy="190" r="150" class="fk2"/><circle cx="200" cy="190" r="118" fill="var(--bg)" stroke="var(--ink)" stroke-width="2"/>`+
Array.from({length:36},(_,i)=>{const a=i*10*Math.PI/180;return `<line x1="${200+120*Math.cos(a)}" y1="${190+120*Math.sin(a)}" x2="${200+148*Math.cos(a)}" y2="${190+148*Math.sin(a)}" stroke="#e0a526" stroke-width="3"/>`}).join("")+
`<circle cx="200" cy="120" r="48" class="fm"/><circle cx="200" cy="260" r="48" class="fm"/>`+
`<path d="M150 104 Q150 74 176 72 L200 72 Q236 72 248 100 Z" fill="#e0a526" opacity=".55"/>`+
`<path class="ap" d="M200 190 V178" />`+T(200,198,"Mash in","middle","ft")+
`<path class="fo" d="M120 60 A160 160 0 0 1 290 50" marker-end="url(#ar)"/>`+T(206,24,"Die rotates","middle","ft")+
`<line x1="340" y1="150" x2="356" y2="140" stroke="var(--ink)" stroke-width="4"/>`+T(362,140,"Knife","start","ft")+
T(250,90,"Nip zone","start","ft")+T(200,124,"Roller","middle","ft")+
T(400,26,"One die hole (section)","start","fh")+
`<rect x="420" y="60" width="200" height="120" class="fk2"/><path d="M420 104 H520 L530 96 H620 V148 H530 L520 140 H420 Z" fill="var(--bg)" stroke="var(--ink)" stroke-width="1.5"/>`+
`<path class="ap" d="M400 122 H430" marker-end="url(#ar)"/>`+
`<path class="ar" d="M420 196 H520"/>`+T(470,214,"Effective length L","middle","ft")+`<path class="ar" d="M524 196 H620"/>`+T(572,232,"Relief","middle","ft")+
`<path class="ar" d="M405 104 V140"/>`+T(400,160,"D","end","ft")+
T(420,268,"Compression ratio = L ÷ D","start","fh")+T(420,292,"3 mm broiler die: often 1:10 – 1:12","start","ft")+T(420,316,"Higher L/D: harder pellets,","start","ft")+T(420,338,"lower output","start","ft")),
cap:"SZLH350: ring die (350 mm inner Ø), two rollers, single conditioner, gearbox drive, 55 kW main motor.",
basic:[
"The pellet mill presses conditioned mash through holes in a rotating <b>ring die</b>. Rollers inside the die squeeze mash into the holes; the compressed mash comes out of the outside of the die as strands, and fixed <b>knives</b> cut them to length.",
"Thika's SZLH350 runs mostly on a 3 mm die. Its nameplate is 3–5 t/h, but actual output today is about 2.8–3 t/h on pellets and 2 t/h on starter crumbs – at or below the bottom of the nameplate range, so the gap must be explained and closed. A 75 kW motor upgrade is under discussion with the supplier.",
"The operator controls: roller gap, feed rate, conditioning, knife position and when to stop with an oily mix."],
sci:[
"<b>Friction builds the pressure.</b> Mash in a die hole is pushed by the roller but held back by friction with the hole wall. The longer the hole relative to its diameter (L/D), the more friction, the higher the pressure, the denser and harder the pellet — and the more power per tonne.",
"<b>Nip angle.</b> Mash is drawn into the wedge between roller and die (the nip zone). Too big a gap means a thick layer the roller cannot grip: it slips, output falls and the die can choke. Too small a gap means metal-to-metal contact and fast wear. That is why the gap is 0.1–0.3 mm.",
"<b>Power and output.</b> <div class='eq'>Specific energy (kWh/t) = motor kW used ÷ t/h</div> e.g. 48 kW at 3 t/h = 16 kWh/t. For the same product, rising kWh/t means worn die/rollers or poor conditioning.",
"<b>Heat in the die.</b> Friction raises pellet temperature 3–5 °C (sometimes more) above conditioning temperature. Very hard dies or dry mash make this rise larger and can burn starch or damage additives.",
"<b>Moisture as lubricant.</b> Water from steam lubricates the hole wall. Too little: high friction, high amps, possible choke. Too much: mash slides without compressing, soft pellets, and plugs that block the die."],
op:{s:["Check die holes open, roller shells not worn, knives set.","Grease roller bearings (per manual amount).","Set roller gap 0.1–0.3 mm, equal on every roller – paper test: a sheet is gripped lightly, not torn (SOP-002).","Confirm steam ready and line drained; start main motor, then conditioner, then feeder at minimum."],
r:["Raise feed and steam together; watch amps climb steadily to 80–90% of rated.","Check pellets every 15–30 min (SOP-002): length about 1.5× diameter, smooth, no cracks, low fines.","Keep the conditioner temperature in range; act on any amp surging.","If a choke starts (amps climb fast, output stops): cut feed and steam immediately."],
e:["Stop feeding mash (SOP-002).","Close the steam valve.","Run the press empty 1–2 min to clear the die.","Stop the conditioner paddle, then the main motor.","LOTO; open the door and clean the knife and chamber.","Record run hours, formula, amperage and steam use. If the press will stand idle for days, finish with an oily mix so the die restarts easily."]},
adv:["<b>Why are we below nameplate (3–5 t/h)?</b> Check these in order. <b>1 · Motor power:</b> output ≈ usable kW ÷ kWh/t. 55 kW at 85 % load ≈ 47 kW; at 16 kWh/t on a 3 mm die that is only ≈ 2.9 t/h – exactly our output. Nameplate figures are usually quoted for larger dies and easy formulas; reaching 5 t/h on 3 mm needs ≈ 80 kW or a lower kWh/t (this is why the 75 kW upgrade is discussed). <b>2 · Die:</b> small holes and high L/D raise kWh/t; a thinner-profile or relieved die, or a 3.5–4 mm die where the client accepts it, raises output. <b>3 · Conditioning:</b> mash below 75–85 °C or wet steam raises friction and chokes – good conditioning can lower kWh/t by 10–20 %. <b>4 · Wear and gap:</b> worn rollers/die or a wide gap cost output. <b>5 · Formula and grind:</b> high fibre, low starch or coarse grind lower output. <b>6 · Feeding:</b> surges force the operator to run slowly to avoid chokes. <b>7 · Downstream:</b> elevator, cooler, crumbler or sifter may be the real limit, especially on crumbs. <b>Action:</b> for each product record t/h, amps, kWh/t and conditioning temperature for a week; the numbers show which item is the limit.",
"<b>New die break-in:</b> new holes are rough. Run an abrasive oily mix (e.g. fine sand + bran + oil as the die supplier recommends) until all holes discharge evenly, then normal feed.",
"<b>Roller and die wear match:</b> a badly worn roller on a good die (or the reverse) gives poor output; plan regrinding/replacement together. Rotate the die (if reversible) to use both faces.",
"<b>Choke clearing:</b> with LOTO, open the door, remove plugged mash, clear holes by drilling or boiling the die in oil — never by hammering the die face.",
"<b>Output improvement path:</b> conditioning quality → steady feed → correct gap → die/roller condition → motor power. A bigger motor helps only if the others are already right.",
"<b>Die choice:</b> same 3 mm holes with different L/D give different hardness and output; choose with the client's pellet quality need."],
maint:[["Shift","Grease roller bearings","Bearings run hot under load"],["Daily","Check roller gap and knife","Wear opens the gap"],["Weekly","Inspect die face for blocked holes, roller shells for wear","Output and quality"],["Monthly","Gearbox oil level, coupling, main bearings","Drive reliability"],["As needed","Re-groove/replace roller shells; replace die","Keep grip and capacity"]],
ts:[["Die chokes","Wet steam, feed surge, gap too wide, no oily mix at last stop","Drain steam, steady feed, set gap, oily mix"],["Amps surge","Uneven feed or steam","Check feeder and traps"],["Low output, low amps","Roller slipping, worn shells, gap too wide","Set gap; replace shells"],["Cracked pellets","Coarse grind, knife too far, low moisture","Finer screen, set knife, more steam"],["Long uneven pellets","Knife worn or badly set","Reset knife"]],
key:[["Model","SZLH350, gearbox, 55 kW"],["Main die","3 mm"],["Roller gap","0.1–0.3 mm"],["Motor load","80–90% rated amps"],["Nameplate","3–5 t/h"],["Output today","2.8–3 t/h pellet · 2 t/h crumbs"]],
mcq:[["Motor gives ~47 kW and the 3 mm die needs ~16 kWh/t. Maximum output ≈ ?",["≈ 2.9 t/h","≈ 5 t/h","≈ 8 t/h","≈ 1 t/h"],0,"47 ÷ 16 ≈ 2.9 t/h – motor power limits output on the 3 mm die."],["What mainly creates pressure in a die hole?",["Steam pressure","Friction along the hole","Gravity","The knife"],1,"Longer hole = more friction = higher pressure."],
["Higher L/D ratio gives…",["Softer pellets, more output","Harder pellets, less output","No change","Wetter pellets"],1,"More compression."],
["Correct roller gap?",["0.1–0.3 mm","2–3 mm","Rollers pressed hard","5 mm"],0,"Roller just turns the die by hand."],
["48 kW at 3 t/h equals…",["16 kWh/t","144 kWh/t","1.6 kWh/t","51 kWh/t"],0,"48 ÷ 3 = 16."],
["Gap too wide causes…",["Roller slip and chokes","Faster wear","Burnt pellets","Lower steam"],0,"Roller cannot grip a thick layer."],
["Why oily mix before stopping?",["Clean floor","Keep die holes soft for restart","Cool motor","Polish knives"],1,"Hard plugs make restart difficult."],
["Pellet length should be about…",["1.5 × diameter","10 × diameter","0.5 × diameter","Any"],0,"Set with the knife."],
["Choke starting (amps rise fast). First action?",["Add steam","Cut feed and steam","Open the door","Hammer the die"],1,"Then clear with LOTO."]]},

{id:"cooling",t:"Cooling and drying",sub:"Locking in pellet quality and making feed safe to store.",
fig:S("0 0 640 340",
`<rect class="fm" x="200" y="40" width="200" height="250" rx="6"/>`+
`<rect x="210" y="110" width="180" height="140" fill="#e0a526" opacity=".55"/>`+
Array.from({length:40},(_,i)=>`<circle cx="${220+(i%10)*18}" cy="${122+Math.floor(i/10)*34}" r="5" fill="#8a6a10"/>`).join("")+
`<path class="ap" d="M300 6 V60" marker-end="url(#ar)"/>`+T(312,24,"Hot pellets ≈ 80–90 °C","start","ft")+
[230,300,370].map(x=>`<path class="aa" d="M${x} 300 V100" marker-end="url(#ar)"/>`).join("")+
`<path class="aa" d="M400 60 H500 V30" marker-end="url(#ar)"/>`+B(470,0,120,28,"to cyclone + fan","fa2")+
T(40,300,"Ambient air in","start","ft")+`<path class="aa" d="M150 300 H190" marker-end="url(#ar)"/>`+
`<path class="ap" d="M300 290 V330" marker-end="url(#ar)"/>`+T(312,326,"Cool pellets ~5–8 °C above ambient → crumbler","start","ft")+
T(410,150,"Bed depth = level sensors","start","ft")+T(410,175,"Hot pellets meet warmer air,","start","ft")+T(410,195,"cold pellets meet fresh air","start","ft")+T(410,215,"= counterflow","start","fh")),
cap:"206 counterflow cooler; crumbler sits directly under it.",
basic:[
"Pellets leave the die hot (about 60–90 °C) and moist. The cooler brings them back close to air temperature and removes the extra moisture added as steam, so the pellets harden and the feed stores safely.",
"In a <b>counterflow</b> cooler, pellets move down while air moves up. The coldest air meets the coolest pellets at the bottom, and the warmest air meets the hottest pellets at the top — a gentle, even cooling.",
"Target: pellets leaving the cooler within about 5–8 °C of ambient (SOP-009) and moisture at or below 12–13%."],
sci:[
"<b>Evaporative cooling.</b> Most cooling comes from water evaporating from the hot pellet surface: each kg of water evaporated removes about 2,300–2,400 kJ. This is why pellets lose the steam moisture in the cooler and why cooler air flow matters more than air temperature.",
"<b>Heat moves from the centre outward.</b> The core of a pellet cools last. Thicker pellets and deeper beds need longer retention (counter-flow coolers are typically designed for 12–18 minutes with 20–30 m³/min of air per t/h). Cooling too fast with very dry air can crack the surface (case hardening) while the core stays hot.",
"<b>Why warm pellets mould.</b> Warm feed in a closed bag releases moisture as vapour; when the bag cools, the vapour condenses on the inside surface — local water activity rises above 0.70 and moulds grow within days.",
"<b>Hardening.</b> Starch and sugar bridges formed in conditioning become solid as pellets dry and cool — pellets are softest just out of the die and reach full durability only after cooling."],
op:{s:["Start cyclone fan, airlock and cooler discharge before the pellet mill.","Check level sensors and louvres are clean."],
r:["Let the bed fill to the set level before discharge starts.","Check pellet temperature at the outlet every hour – cool to the touch and dry, within ~5–8 °C of ambient (SOP-009).","Raise bed level / slow discharge if pellets are warm; slow production if needed.","Watch the cyclone discharge – return fines to the process."],
e:["Run the cooler empty after the pellet mill stops.","Clean screens/louvres; record outlet temperatures."]},
adv:[
"<b>Retention calculation:</b> retention (min) ≈ bed volume × bulk density ÷ throughput. If you raise t/h, retention falls unless the bed is raised.",
"<b>Hot humid days:</b> air near saturation removes less moisture; slow down or raise retention.",
"<b>Moisture check vs. intake:</b> pellets leaving drier than the raw materials means 'shrink' loss — a cooler set too aggressively costs money in toll milling weight.",
"<b>Air flow balance:</b> a blocked cyclone or wet duct reduces air flow; measure fan amps as a trend."],
maint:[["Daily","Clean louvres and outlet screen","Air flow"],["Weekly","Cyclone and duct inspection for build-up","Wet fines block ducts"],["Weekly","Level sensors test","Bed control"],["Monthly","Fan bearings, belts; airlock seals","Reliability"]],
ts:[["Warm pellets out","Short retention, low air flow","Raise bed, clean ducts, slow down"],["Too many fines after cooler","Soft pellets, discharge grinding","Improve conditioning; check discharge mechanism"],["Wet build-up in duct","Condensation from cold duct, wet steam","Insulate duct; fix steam quality"],["Cracked surfaces","Cooling too fast","Reduce air or raise bed"]],
key:[["Pellets in","≈ 60–90 °C"],["Pellets out","Within ~5–8 °C of ambient"],["Final moisture","≤ 12–13%"],["Retention (design)","≈ 12–18 min"],["Type","Counterflow"]],
mcq:[["In a counterflow cooler, air moves…",["Same way as pellets","Opposite to pellets (up)","Sideways only","No air"],1,"Pellets down, air up."],
["Most cooling comes from…",["Cold metal","Evaporation of water","Ice","Electricity"],1,"≈ 2,300+ kJ per kg evaporated."],
["Target outlet temperature?",["Within ~5–8 °C of ambient","60 °C","Same as die","Below 0 °C"],0,"Avoids condensation in bags (SOP-009)."],
["Why do warm bagged pellets mould?",["Light","Condensation inside the bag","Sound","Too dry"],1,"Local water activity rises."],
["Raising throughput without raising bed depth…",["Increases retention","Reduces retention","No change","Stops the fan"],1,"Material passes faster."],
["When are pellets hardest?",["Just out of the die","After cooling","Inside the conditioner","Never"],1,"Bridges solidify on cooling."],
["Pellets drier than raw material means…",["Extra profit","Shrink loss for the client","Better pellets always","Nothing"],1,"Over-drying loses weight."],
["Cooling too fast can cause…",["Cracks (case hardening)","Mould","Heavier pellets","More steam"],0,"Surface dries before core."]]},

{id:"crumbling",t:"Crumbling and screening",sub:"Making chick-size feed and sending only good product to bags.",
fig:S("0 0 640 330",
T(20,24,"Crumbler (roll pair)","start","fh")+
`<circle cx="110" cy="150" r="62" class="fk2"/><circle cx="240" cy="150" r="62" class="fk2"/>`+
Array.from({length:24},(_,i)=>{const a=i*15*Math.PI/180;return `<line x1="${110+56*Math.cos(a)}" y1="${150+56*Math.sin(a)}" x2="${110+62*Math.cos(a)}" y2="${150+62*Math.sin(a)}" stroke="var(--bg)" stroke-width="2"/><line x1="${240+56*Math.cos(a)}" y1="${150+56*Math.sin(a)}" x2="${240+62*Math.cos(a)}" y2="${150+62*Math.sin(a)}" stroke="var(--bg)" stroke-width="2"/>`}).join("")+
`<path class="ap" d="M175 40 V84" marker-end="url(#ar)"/>`+T(186,56,"Pellets from cooler","start","ft")+`<path class="ap" d="M175 214 V260" marker-end="url(#ar)"/>`+T(186,250,"Crumbs","start","ft")+
T(110,155,"fast","middle","ft")+T(240,155,"slow","middle","ft")+T(175,290,"Gap sets crumb size","middle","fh")+
T(360,24,"Sifter (multi-deck)","start","fh")+
`<path class="fm" d="M360 70 L620 110 L620 130 L360 90 Z"/><path class="fm" d="M360 150 L620 190 L620 210 L360 170 Z"/>`+
`<path class="ar" stroke-dasharray="6 5" d="M370 80 L610 118"/><path class="ar" stroke-dasharray="3 4" d="M370 160 L610 198"/>`+
`<path class="ap" d="M620 120 H640"/>`+T(360,58,"Top: oversize → crumbler","start","ft")+
T(380,142,"Middle: good product → packing","start","ft")+T(380,232,"Bottom: fines → back to 201","start","ft")+`<path class="ap" d="M620 200 V250" marker-end="url(#ar)"/>`),
cap:"Crumbler directly under the cooler; sifter before the packing hopper separates dust and oversize.",
basic:[
"Chicks cannot eat full pellets, so starter feed is made as pellets and then broken into <b>crumbs</b> between two corrugated rolls. For pellet products the crumbler is bypassed (rolls opened/by-pass gate).",
"The <b>sifter</b> then separates the product into three parts: oversize (back to crumbler), good product (to packing) and fines/dust (back to the pellet line). Only the middle fraction is packed.",
"Crumbling always produces some fines, which is why starter crumbs run slower (about 2 t/h) than pellets."],
sci:[
"<b>Fracture.</b> The rolls apply compression and shear (the two rolls turn at different speeds). A pellet breaks along its weakest planes; durable pellets break into clean crumbs, weak pellets turn into powder. Good conditioning upstream is the best way to reduce crumbler fines.",
"<b>Roll gap vs product.</b> A smaller gap gives smaller crumbs but more fines; a larger gap gives more oversize that recirculates. The right gap balances both — measured by sieving.",
"<b>Screening probability.</b> A particle passes a screen only if it meets a hole in the right orientation. Overloading the sifter makes a thick layer where small particles cannot reach the mesh, so fines go to the bag. Feed rate and clean screens decide efficiency.",
"<b>Fines percentage:</b> <div class='eq'>Fines % = mass through sieve ÷ sample mass × 100</div> Target < 3–5% in the bag."],
op:{s:["Set the crumbler for the product: engaged for starter, bypassed for pellets. Turn both handwheels the same number of turns so the rolls stay parallel (SOP-004).","Check sifter screens: right mesh, no holes, tensioned."],
r:["Fine-tune roll gap while running; check crumb size by sieve every 30 min.","Check that oversize and fines return lines are flowing.","Keep sifter feed even — no surges."],
e:["Empty the crumbler and sifter at product change.","Clean screens; record fines checks."]},
adv:[
"<b>Roll parallelism:</b> rolls must be parallel along their length; uneven gap gives mixed crumb sizes. Check with feeler gauges at both ends.",
"<b>Recirculation load:</b> too much oversize and fines returning reduces net output — fix the cause (gap, pellet quality) instead of running harder.",
"<b>Screen blinding:</b> sticky or oily product blocks mesh; ball-cleaners or brushing restore open area.",
"<b>Dust as product:</b> fines and cyclone dust are returned to the process and counted as recovered, not loss."],
maint:[["Shift","Check screens for holes and blinding","Holes send oversize to bags"],["Weekly","Check roll corrugations and parallel gap","Worn rolls = more fines"],["Monthly","Sifter drive, springs/mounts","Vibration damage"],["As needed","Re-corrugate or replace rolls","Clean fracture"]],
ts:[["Too many fines in crumbs","Gap too small, soft pellets, worn rolls","Open gap, improve conditioning, re-corrugate"],["Whole pellets in crumbs","Gap too big, uneven rolls","Close gap, align rolls"],["Fines in bags","Overloaded or torn sifter screen","Reduce feed, repair screen"],["Low crumb output","High recirculation","Fix gap/pellet quality"]],
key:[["Crumbler position","Directly under cooler"],["Crumb output","≈ 2 t/h"],["Fines in bag","< 3–5%"],["Sifter","3 fractions"],["Fines destination","Back to 201 feeder"]],
mcq:[["Why do the two crumbler rolls run at different speeds?",["Noise","To add shear for clean breaking","To cool","No reason"],1,"Compression + shear."],
["Smaller roll gap gives…",["Bigger crumbs","Smaller crumbs and more fines","No change","Pellets"],1,"Balance size and fines."],
["Best way to reduce crumbler fines?",["Run faster","Make more durable pellets upstream","Remove sifter","Wet the crumbs"],1,"Strong pellets break cleanly."],
["Sifter top deck oversize goes to…",["Bags","Back to the crumbler","Waste","Boiler"],1,"Re-crumbled."],
["Overloading the sifter causes…",["Better separation","Fines going into bags","Less dust","Cooler pellets"],1,"Thick layer blocks small particles."],
["50 g fines in 1,000 g sample =",["5%","0.5%","50%","20%"],0,"50 ÷ 1,000 × 100."],
["For pellet products the crumbler is…",["Bypassed","Closed tight","Removed","Speeded up"],0,"Only starter needs crumbs."],
["Fines and dust are counted as…",["Loss","Recovered product","Waste","Moisture"],1,"Returned to process."]]},

{id:"packing",t:"Packing, labelling and dispatch",sub:"The last step the client sees — accuracy and traceability.",
fig:S("0 0 640 320",
B(60,20,170,54,"Product bin","fm")+`<path class="ap" d="M145 74 V100" marker-end="url(#ar)"/>`+
`<path class="fm" d="M90 100 H200 L180 170 H110 Z"/>`+T(206,130,"Weigh hopper (scale 1-1)","start","ft")+
`<rect x="128" y="170" width="34" height="20" class="fk2"/>`+T(206,184,"Bag clamp + discharge gate","start","ft")+
`<path class="fp" d="M110 192 H180 L186 280 H104 Z"/>`+`<rect x="60" y="282" width="420" height="14" class="fk2"/>`+
`<path class="fp" d="M300 200 H364 L370 280 H294 Z"/>`+`<rect x="320" y="186" width="30" height="16" class="fm"/>`+T(360,180,"Sewing head","start","ft")+
`<path class="ar" d="M200 250 H280" marker-end="url(#ar)"/>`+
B(480,200,140,80,"Weight check|every 30 min|± 0.5 % + label","fs3")+`<path class="ar" d="M400 250 H476" marker-end="url(#ar)"/>`+
T(300,40,"Label: product · client · batch ·","start","ft")+T(300,60,"production date · net weight","start","ft")),
cap:"Weigh, clamp, fill, sew, check-weigh, label, stack by client.",
basic:[
"Packing turns bulk feed into bags of the correct net weight (standard 50 kg, or the client's specification), sealed and labelled. Tolerance is ± 0.5% – 49.75 to 50.25 kg for a 50 kg bag (SOP-003). Bags are then stacked by client and product until dispatch.",
"Every bag must be within weight tolerance, every stack must be traceable to a batch and a client, and the bag count must match the production report.",
"At Thika, packing scale 1-1 handles 70 kg pellets well, but its weigh hopper is too small for 70 kg of starter crumbs (lower bulk density). A larger hopper has been proposed; until then, follow the Production Manager's instruction for crumbs."],
sci:[
"<b>Bulk density.</b> The same 70 kg occupies different volumes: crumbs and mash are less dense than pellets. <div class='eq'>Volume needed (L) = mass (kg) ÷ bulk density (kg/L)</div> e.g. 70 kg ÷ 0.60 kg/L ≈ 117 L, but 70 kg ÷ 0.68 kg/L ≈ 103 L. The hopper must hold the larger volume.",
"<b>Weighing dynamics.</b> A packing scale fills fast (coarse feed), then slowly (fine feed) to stop accurately. Material still falling after the gate closes is the 'in-flight' amount; the scale compensates for it automatically, but changes in flow (lumps, bridging) cause over- or under-weight bags.",
"<b>Why check-weigh?</b> Scales drift. Checking a bag on an independent scale every 30 minutes (SOP-003) and recording it gives early warning before hundreds of bags are wrong; out of tolerance → stop, re-zero and re-check the last 5 bags. Underweight bags break trade law; overweight bags give away the client's feed.",
"<b>Traceability</b> connects a bag back to the batch sheet, raw material lots and QC results — essential for any complaint or recall."],
op:{s:["Test the scale with a known weight; set target weight for the product.","Check bags, labels/printing, sewing thread and needle.","Confirm product and client with the Production Assistant."],
r:["Every 30 min check a bag on an independent scale and record it; check the seam on every 10th bag (SOP-003).","Sew neatly; no open corners; label every bag.","Stack on clean pallets by client and product, within height limits.","Report bag count every hour."],
e:["Give final count and check-weights to the Production Assistant.","Clean the hopper, spout and sewing area.","Return unused bags and labels to store."]},
adv:[
"<b>Statistical check:</b> plot check-weights on a simple chart; a slow trend up or down shows drift before it goes out of tolerance.",
"<b>Dispatch reconciliation:</b> bags packed = bags in stock + bags dispatched — signed with each driver.",
"<b>FIFO in finished goods</b> keeps older feed moving first; never deliver feed held by QC.",
"<b>Hopper upgrade case:</b> record time lost and manual top-ups on crumbs to support the hopper enlargement request."],
maint:[["Daily","Test-weight check; clean hopper and gate","Accuracy"],["Weekly","Sewing machine oil and needle","Bag seal quality"],["Monthly","Load cell and gate pneumatics","Repeatability"],["Yearly","Certification","Legal"]],
ts:[["Bags overweight/underweight","Scale drift, bridging in bin, gate fault","Calibrate, clear flow, repair gate"],["70 kg crumbs won't fit","Hopper volume too small","Follow PM instruction; hopper upgrade"],["Open bag seams","Thread/needle, tension","Re-thread, replace needle"],["Count mismatch","Not counted continuously","Hourly counts, signed"]],
key:[["Bag sizes","50 / 70 kg"],["Weight check","Independent scale every 30 min · ± 0.5%"],["Label","Product, client, batch, date, net wt"],["Scale 1-1","70 kg pellets OK; crumbs limited"],["Dispatch","Delivery note + signed count + gate pass"]],
mcq:[["70 kg of crumbs at 0.60 kg/L needs about…",["70 L","117 L","42 L","200 L"],1,"70 ÷ 0.60 ≈ 117 L."],
["Why does scale 1-1 struggle with 70 kg crumbs?",["Crumbs are heavier","Crumbs have lower bulk density (more volume)","Sewing is slow","Bags are small"],1,"Volume, not weight, is the limit."],
["Independent weight check frequency (SOP-003)?",["Every 30 min","Once a day","Never","Only first bag"],0,"Early warning of drift."],
["Overweight bags mean…",["Client gets free feed — plant loses","Nothing","Better quality","Legal problem only"],0,"Giveaway of feed."],
["What is 'in-flight' material?",["Feed still falling after the gate closes","Dust in air","Feed on trucks","Rejected bags"],0,"Scales compensate for it."],
["Label must include…",["Only weight","Product, client, batch, date, net weight","Nothing","Operator's phone"],1,"Traceability."],
["Finished bags are stacked…",["Mixed together","By client and product","Outside","On the floor"],1,"Avoid wrong deliveries."],
["Feed on QC hold can be dispatched…",["Never until released","If client asks","At night","If urgent"],0,"Only after QC release."]]}
);
CH.push(
{id:"qc",t:"Quality control with the tools we have",sub:"Moisture meter, sieves, thermometer, eyes and nose — used well.",
fig:S("0 0 640 320",
T(20,24,"Fines / PDI sieve check","start","fh")+
`<rect class="fm" x="40" y="50" width="200" height="40" rx="6"/><rect class="fk2" x="40" y="90" width="200" height="14"/>`+
[0,1,2,3,4,5,6,7,8].map(i=>`<circle cx="${60+i*20}" cy="${70}" r="6" fill="#8a6a10"/>`).join("")+
`<rect class="fm" x="40" y="110" width="200" height="30" rx="6"/>`+[0,1,2,3,4,5,6,7,8,9,10,11].map(i=>`<circle cx="${52+i*16}" cy="125" r="2" fill="#8a6a10"/>`).join("")+
T(250,74,"Pellets stay on sieve","start","ft")+T(250,126,"Fines pass through","start","ft")+
B(40,160,200,52,"Fines % = fines ÷ sample × 100","fs3")+
T(340,24,"Tumbler PDI (if available)","start","fh")+
`<rect class="fm" x="360" y="44" width="150" height="150" rx="4" transform="rotate(12 435 119)"/><line x1="380" y1="80" x2="480" y2="130" stroke="var(--ink)" stroke-width="4"/>`+
`<path class="fo" d="M540 70 A80 80 0 0 1 540 170" marker-end="url(#ar)"/>`+T(560,124,"50 rpm","start","ft")+T(560,144,"10 min","start","ft")+
B(340,220,280,64,"PDI % = pellets after ÷ before × 100|(500 g sifted sample)","fs3")+
T(40,250,"Moisture meter: raw materials at intake,","start","ft")+T(40,270,"finished feed every hour","start","ft")),
cap:"Thika lab: moisture meter and sieves only — so sampling discipline and records matter even more.",
basic:[
"Quality control checks that raw materials and finished feed meet the client's needs: right moisture, right physical form, clean, correctly labelled. QC also stops bad product before it leaves the plant (<b>hold</b> until approved).",
"With a moisture meter and sieves we can check: moisture of everything coming in and going out, fines and crumb/pellet size, pellet temperature after the cooler, and appearance and smell. Other tests are sent to an outside lab when required.",
"Records are part of QC: a test not written down did not happen."],
sci:[
"<b>Sampling error is bigger than test error.</b> A perfect moisture meter gives a wrong answer if the sample is not representative. Take small portions at regular intervals across the run (e.g. every 30–60 min) and combine them, rather than one scoop at the end.",
"<b>Pellet durability index (PDI).</b> Standard tumbler method: sift 500 g pellets, tumble 10 min at 50 rpm in a box with a baffle, sift again. <div class='eq'>PDI % = sifted mass after ÷ 500 × 100</div> Without a tumbler, a fines % check at packing still shows trends; a home-made tumbler box can be built to the standard dimensions.",
"<b>Moisture and safe storage.</b> Finished feed at ≤ 12–13% moisture and cooled properly has water activity low enough for safe storage; each 1% above that shortens storage life sharply in warm climates.",
"<b>Bulk density</b> (kg/L) — weigh a known volume — is a quick check of pellet hardness and packing behaviour; a sudden change signals a process change."],
op:{s:["Zero/check the moisture meter; clean sieves; prepare labelled sample bags.","Get the day's plan: clients, products, expected runs."],
r:["Test every incoming lot's moisture.","Every hour: finished feed moisture, fines % by sieve, pellet temperature after the cooler.","Keep a retained sample per batch: client, product, batch, date.","Out of spec? Hold the product and inform the Production Manager immediately."],
e:["Complete the QC log; send daily QC summary.","Store retained samples dry and cool for 3 months."]},
adv:[
"<b>Control limits:</b> plot hourly moisture and fines; values drifting toward the limit are acted on before they go out of spec.",
"<b>Release procedure:</b> finished feed is 'on hold' until QC signs; dispatch checks the signature.",
"<b>Complaint investigation:</b> use retained sample + batch sheet + QC log to find whether the cause was raw material, process or storage.",
"<b>Low-cost upgrades:</b> a tumbler box and a 3-sieve stack give PDI and particle size data at very low cost."],
maint:[["Daily","Clean moisture meter cell and sieves","Accurate readings"],["Weekly","Check thermometer against boiling/ice water","Calibration"],["Monthly","Compare moisture meter with outside oven test","Verification"],["Monthly","Clear old retained samples beyond 3 months","Space and pests"]],
ts:[["Moisture readings inconsistent","Bad sampling, warm sample, dirty cell","Composite sampling; cool sample; clean"],["High fines in bags","Soft pellets, sifter problem","Inform pellet operator; check sifter"],["Mould complaint","Warm bagging, wet storage","Check cooler records and store"],["No record for a batch","Missed test","Hold and test retained sample"]],
key:[["Finished moisture","≤ 12–13%"],["Fines in bag","< 3–5%"],["PDI target (if tested)","≥ 90%"],["Pellet temp after cooler","Within ~5–8 °C of ambient"],["Retained samples","Each batch · 3 months"]],
mcq:[["Which error is usually bigger?",["Meter error","Sampling error","Printer error","None"],1,"A non-representative sample ruins the test."],
["PDI test tumbles 500 g for…",["10 min at 50 rpm","1 min","1 hour","No time"],0,"Standard tumbler method."],
["After tumbling 455 g remain. PDI?",["91%","45.5%","95%","9%"],0,"455 ÷ 500 × 100."],
["Product fails moisture. You…",["Release it","Hold and inform the Production Manager","Mix with good feed","Re-bag it"],1,"Never release out of spec."],
["Retained samples are kept…",["3 months","1 day","Forever","Not needed"],0,"Evidence for complaints."],
["How often is finished feed moisture tested?",["Every hour","Once a week","Never","At month end"],0,"Frequent checks catch drift."],
["Best sampling method during a run?",["One scoop at the end","Small portions at regular intervals combined","From the floor","Only the first bag"],1,"Composite sample."],
["Bulk density suddenly changes. It means…",["Nothing","A process change to investigate","Scale is new","More bags"],1,"Signals hardness/form change."]]},

{id:"maintenance",t:"Maintenance and lubrication",sub:"Planned care is cheaper than breakdowns.",
fig:S("0 0 640 320",
T(20,24,"Failure rate over a machine part's life (bathtub curve)","start","fh")+
`<line class="fo" x1="60" y1="270" x2="610" y2="270"/><line class="fo" x1="60" y1="270" x2="60" y2="50"/>`+
`<path d="M70 70 Q110 220 190 230 L450 230 Q540 228 600 80" fill="none" stroke="#e0a526" stroke-width="4"/>`+
`<rect x="190" y="60" width="260" height="200" fill="#2e7d32" opacity=".08"/>`+
T(78,300,"Early failures","start","ft")+T(240,300,"Useful life (random)","start","ft")+T(500,300,"Wear-out","start","ft")+
T(66,44,"Failure rate","start","ft")+T(608,290,"Time","end","ft")+
T(200,90,"Preventive maintenance keeps","start","ft")+T(200,110,"parts here – replace before wear-out","start","ft")+
`<path class="ar" d="M470 150 V215" marker-end="url(#ar)"/>`+T(478,146,"Replace here","start","ft")),
cap:"Most failures at Thika are preventable: bearings, belts, hammers, die/rollers, steam traps.",
basic:[
"Maintenance keeps machines safe, reliable and efficient. <b>Breakdown</b> maintenance waits for failure; <b>preventive</b> maintenance (PM) does planned tasks on a schedule; <b>predictive</b> maintenance watches signs (temperature, noise, vibration, amps) to act just before failure.",
"A written PM schedule for every machine, a spare-parts register and a breakdown log are the three basic tools. Every job is done with lock-out / tag-out.",
"Critical spares to keep: hammers, screens, roller shells, bearings, belts, knives, sewing needles, steam traps."],
sci:[
"<b>Lubrication.</b> Grease separates metal surfaces with a thin film. Too little: metal contact, heat, wear. Too much: churning heats the bearing and pushes out seals. Use the grease and quantity the manufacturer specifies and the same grease type every time (mixing incompatible greases can break the film).",
"<b>Bearing temperature.</b> Friction energy appears as heat. A bearing much hotter than its neighbours or than last week is failing. As a guide, if you cannot keep your hand on the housing (~60 °C) measure with an IR thermometer and investigate; many bearings run 50–70 °C normally.",
"<b>Belts.</b> V-belts grip by wedging into the groove; a loose belt slips, glazes and heats; an over-tight belt overloads bearings. Replace belts on one drive as a matched set.",
"<b>Motor current.</b> For the same load, rising amps mean more mechanical resistance (worn parts, misalignment, poor lubrication). Amps are the cheapest condition monitor in the plant."],
op:{s:["Read last shift's log for faults and abnormal readings.","Check the day's PM tasks."],
r:["Do PM tasks with LOTO; record each job.","Walk-round: listen, look, feel (temperature), check amps on main drives.","Repair breakdowns: find root cause, not only the symptom."],
e:["Log: machine, fault, cause, action, spares used, downtime.","Update spare-parts register and request re-orders."]},
adv:[
"<b>Root cause:</b> ask 'why' five times. Hammer broke → metal in mill → magnet dirty → not in shift checklist → add it and train.",
"<b>MTBF / MTTR:</b> mean time between failures and mean time to repair per machine show where to invest.",
"<b>Alignment:</b> misaligned couplings cause bearing and seal failures; check after any motor or gearbox work.",
"<b>Gearbox oil:</b> change after the first running-in period and then per manual; check level monthly and look for metal particles."],
maint:[["Daily","Walk-round, lubrication points due, magnets","Early detection"],["Weekly","Belts, chains, hammers, bearings temperature","Wear parts"],["Monthly","Gearbox oil levels, couplings, motors, panels clean","Drive health"],["Quarterly","Alignment checks; electrical terminal tightness","Prevent heat damage"],["Yearly","Boiler and lifting equipment inspections","Statutory"]],
ts:[["Bearing hot","Over/under grease, misalignment, worn","Correct grease, align, replace"],["Belt squeal","Loose or glazed belt","Tension or replace set"],["Motor trips","Overload, phase loss, jammed load","Find cause before reset"],["Same fault repeats","Root cause not fixed","5-whys analysis"]],
key:[["Bearing check","IR thermometer, trend"],["Belt sets","Replace as matched set"],["Breakdown log","Every job"],["Critical spares","Hammers, screens, shells, bearings, belts, knives"],["Rule","LOTO every time"]],
mcq:[["Too much grease in a bearing causes…",["Cooler running","Heat and seal damage","Better life","Nothing"],1,"Churning heats the bearing."],
["Preventive maintenance means…",["Waiting for failure","Planned tasks on a schedule","Buying new machines","Cleaning only"],1,"Before failure."],
["Rising amps at the same load indicate…",["Healthy machine","More mechanical resistance or wear","Low voltage only","New motor"],1,"Cheap condition monitoring."],
["V-belts on one drive are replaced…",["One at a time","As a matched set","Never","With chains"],1,"Uneven belts share load badly."],
["On the bathtub curve, PM aims to replace parts…",["During early failures","Before wear-out","After failure","Never"],1,"End of useful life."],
["A motor trips. First step?",["Reset immediately","Find the cause","Bypass protection","Increase load"],1,"Avoid burning the motor."],
["'5 whys' is used to…",["Count spares","Find root cause","Order parts","Clean machines"],1,"Fix the real cause."],
["Before any maintenance job you must…",["Lock-out / tag-out","Call the client","Run the machine","Remove guards"],0,"Isolate energy."]]},

{id:"safety",t:"Safety in the feed mill",sub:"Everyone goes home the same way they came.",
fig:S("0 0 640 330",
T(20,24,"Dust explosion pentagon","start","fh")+
(()=>{const c=[210,180],r=100,lab=["Fuel (dust)","Oxygen","Ignition","Dispersion","Confinement"];const p=lab.map((_,i)=>{const a=(-90+i*72)*Math.PI/180;return [c[0]+r*Math.cos(a),c[1]+r*Math.sin(a)]});return `<polygon points="${p.map(x=>x.join(",")).join(" ")}" class="fp" opacity=".5"/>`+p.map((x,i)=>`<circle cx="${x[0]}" cy="${x[1]}" r="8" class="fk2"/><text class="ft" x="${x[0]+(i===0?0:i<3?14:-14)}" y="${x[1]+(i===0?-14:i===2||i===3?22:4)}" text-anchor="${i===0?'middle':i<3?'start':'end'}">${lab[i]}</text>`).join("")})()+
T(210,186,"Remove one →","middle","ft")+T(210,204,"no explosion","middle","ft")+
T(390,24,"Lock-out / tag-out (LOTO)","start","fh")+
["1 Prepare & notify","2 Stop the machine","3 Isolate energy","4 Lock + tag","5 Release stored energy","6 Try to start (verify)","7 Work → remove lock"].map((s,i)=>B(390,40+i*40,236,32,s,i===5?"fs2":"fm")).join("")),
cap:"Main hazards: moving machinery, dust, steam/heat, noise, lifting, vehicles, confined spaces.",
basic:[
"Feed mills have powerful machines that start automatically, hot steam, fine flammable dust, heavy bags and moving trucks. Most serious injuries happen during cleaning, unblocking and maintenance — not during normal running.",
"Basic rules: guards always on; LOTO before touching any machine part; no hands in running conveyors, mixers or pellet mills; PPE (dust mask, ear protection, safety boots, gloves); keep walkways clear; no entry into bins or silos without a permit and a standby person.",
"Everyone must know where the emergency stops, fire extinguishers, first aid kit and assembly point are."],
sci:[
"<b>Dust explosion.</b> Fine organic dust (flour, starch, grain dust) burns extremely fast when dispersed in air. Five conditions must all be present: fuel, oxygen, ignition source, dispersion and confinement. A small primary explosion can shake settled dust off ledges, creating a much bigger secondary explosion — that is why housekeeping (no dust layers) is a safety task.",
"<b>Ignition sources:</b> hot bearings, tramp metal sparks in the hammer mill, welding, electrical faults, static electricity. Magnets, bearing checks and hot-work permits directly reduce explosion risk.",
"<b>Steam burns.</b> Steam condensing on skin releases its latent heat (≈ 2,200 kJ/kg) directly into the tissue — far worse than hot water at the same temperature. Always isolate and depressurise before opening steam lines.",
"<b>Noise.</b> Hammer and pellet mills often exceed 85 dB(A); long exposure above this damages hearing permanently. Ear protection prevents it.",
"<b>Manual handling.</b> A 70 kg bag lifted with a bent back puts very high force on the lower spine. Bend the knees, keep the load close, use two people or aids."],
op:{s:["Wear PPE; check guards and emergency stops on your area.","Report any hazard before starting."],
r:["LOTO for every intervention inside a machine — even a 'quick' one.","Keep dust off ledges, lights and motors.","Hot work (welding/grinding) only with a permit and fire watch.","Lift correctly; stack bags within height limits; watch reversing trucks."],
e:["Leave the area clean; remove locks only when the job is complete and people are clear.","Report near-misses — they are free lessons."]},
adv:[
"<b>Near-miss reporting:</b> for every serious accident there are many near-misses; recording them prevents the accident.",
"<b>Confined space permit:</b> test air, ventilate, isolate feeding equipment, harness/lifeline, standby person outside.",
"<b>Safety walk:</b> weekly walk by supervisor with a checklist; fix items with owner and date.",
"<b>Induction:</b> no new worker operates equipment before safety induction and supervised practice."],
maint:[["Daily","Housekeeping of dust and spillage","Explosion and slip risk"],["Weekly","Test emergency stops","Must work when needed"],["Monthly","Fire extinguishers and first aid kit check","Ready for emergencies"],["Monthly","Guards and LOTO kit inspection","Complete and working"]],
ts:[["Guard missing","Removed for maintenance","Refit before restart; report"],["Machine started during cleaning","No LOTO","Stop work; investigate; retrain"],["Dust layers on ledges","Leaks, poor housekeeping","Seal leaks, clean daily"],["Back injuries","Poor lifting","Train, two-person lift, limit stack height"]],
key:[["LOTO","Every intervention"],["Noise","> 85 dB(A) → ear protection"],["Confined space","Permit + standby"],["Hot work","Permit + fire watch"],["Dust explosion","5 conditions"]],
mcq:[["Which is NOT one of the dust explosion five conditions?",["Fuel","Oxygen","Water","Confinement"],2,"Fuel, oxygen, ignition, dispersion, confinement."],
["Why are secondary explosions bigger?",["More oxygen","Settled dust is thrown into the air","Steam","Noise"],1,"Housekeeping prevents them."],
["Step after locking and tagging?",["Start working","Release stored energy and verify","Remove guards","Call client"],1,"Verify zero energy."],
["Steam burns are worse than hot water because…",["Steam is wet","Latent heat is released into skin","Steam is cold","They are not"],1,"≈ 2,200 kJ/kg."],
["Most mill injuries happen during…",["Normal running","Cleaning, unblocking and maintenance","Lunch","Dispatch only"],1,"LOTO every time."],
["Ear protection is needed above about…",["50 dB","85 dB(A)","120 dB only","Never"],1,"Long exposure damages hearing."],
["Entry into a bin requires…",["Nothing","Permit and standby person","Two minutes","Gloves only"],1,"Confined space danger."],
["Correct lifting:",["Bend back","Bend knees, load close","Twist while lifting","Throw the bag"],1,"Protects the spine."]]},

{id:"planning",t:"Production planning, reports and KPIs",sub:"Turning daily work into numbers that drive improvement.",
fig:S("0 0 640 320",
T(20,24,"OEE example – pellet line, one shift","start","fh")+
[["Availability","85%",0.85,"Ran 6.8 h of 8 h planned"],["Performance","93%",0.93,"2.8 t/h vs 3.0 t/h standard"],["Quality","98%",0.98,"Good product vs total"],["OEE","77%",0.775,"0.85 × 0.93 × 0.98"]].map((r,i)=>T(20,72+i*58,r[0],"start","fh")+`<rect x="150" y="${54+i*58}" width="400" height="26" class="fm"/><rect x="150" y="${54+i*58}" width="${400*r[2]}" height="26" class="${i===3?'fk2':'fp'}"/>`+T(560,72+i*58,r[1],"start","fh")+T(150,96+i*58,r[3],"start","ft")).join("")),
cap:"OEE = Availability × Performance × Quality. Example figures for training.",
basic:[
"Planning decides what runs, when, on which line, so that client orders are ready on time with the fewest changeovers. At Thika the plan is made one day in advance (D-1) with Sales and SCM.",
"Reporting records what actually happened: for each client job — product type, bags, input MT, output MT, dust kg and process loss %. Reports go out the same day.",
"KPIs (key performance indicators) are the few numbers that show if the plant is improving: tonnes per hour, kWh per tonne, process loss %, downtime by cause, fines %, and OEE."],
sci:[
"<b>Capacity maths.</b> <div class='eq'>Hours needed = tonnes ÷ actual t/h</div> 25 t of 3 mm pellets at 2.8 t/h ≈ 8.9 running hours, plus start-up, changeovers and cleaning. Plan with actual rates, never rated capacity.",
"<b>Process loss.</b> <div class='eq'>Loss % = (Input − Output − Dust) ÷ Input × 100</div> Dust is recovered product. Track by client and product — a rising trend points to leaks, scale errors or over-drying.",
"<b>OEE</b> (overall equipment effectiveness) multiplies three losses: availability (stops), performance (running slower than standard) and quality (rejects/rework). World-class plants reach about 85%; many feed mills are 50–70%. Its power is in showing which loss is largest.",
"<b>Specific energy.</b> <div class='eq'>kWh/t = energy meter reading ÷ tonnes produced</div> Compare the same product week to week; rising values reveal wear before breakdown."],
op:{s:["Prepare the D-1 plan with Sales: clients, products, tonnes, line, die.","Check raw material availability for each job.","Issue job cards and batch sheets."],
r:["Collect bag counts and batch counts hourly.","Record stops with start/end times and cause.","Update Lark Base with production data."],
e:["Prepare the daily production report (Product type, Bags, Input MT, Output MT, Dust kg, Process loss %).","Close jobs with a signed reconciliation.","Review KPIs weekly with supervisors: one improvement action each week."]},
adv:[
"<b>Downtime Pareto:</b> sort stop causes by total hours; the top 2–3 causes usually make 80% of lost time.",
"<b>Changeover reduction:</b> group products by die size and species; prepare dies, bags and labels before the stop.",
"<b>Labour per tonne</b> and <b>overtime hours</b> per tonne show whether the two-shift roster is working.",
"<b>Visual board:</b> show today's plan vs actual on the floor so every shift sees progress."],
maint:[["Daily","Same-day production report","Client trust"],["Weekly","KPI review and action list","Continuous improvement"],["Monthly","Loss trend per client; OEE by line","Find systemic issues"],["Quarterly","Update standard rates per product","Accurate planning"]],
ts:[["Orders late","Planned on rated capacity","Use actual t/h and changeover time"],["Loss % jumps","Scale error, leak, moisture","Check scales, aspiration, cooler"],["Reports late","Data collected at end of day","Hourly collection"],["Same stop cause weekly","No root-cause action","Pareto + 5 whys"]],
key:[["Plan","D-1 with Sales / SCM"],["Pellet daily capacity","25–30 MT"],["Mash daily capacity","40 MT"],["Report","Same day"]],
mcq:[["25 t at 2.8 t/h needs about…",["8.9 h","25 h","2.8 h","70 h"],0,"25 ÷ 2.8 ≈ 8.9 running hours."],
["OEE = ?",["A + P + Q","Availability × Performance × Quality","Output ÷ input","kWh ÷ t"],1,"Multiplies the three losses."],
["Availability 90%, performance 90%, quality 100%. OEE?",["81%","90%","180%","100%"],0,"0.9 × 0.9 × 1.0."],
["Plan with…",["Rated capacity","Actual output rates","Guess","Client's wish"],1,"Rated capacity overpromises."],
["Rising kWh/t for the same product suggests…",["Wear or poor conditioning","Better pellets","Lower costs","Nothing"],0,"Early warning."],
["A Pareto chart helps to…",["Find the biggest causes of downtime","Weigh bags","Mix feed","Cool pellets"],0,"Focus on the top causes."],
["When is the production plan made?",["D-1","After production","Monthly","Never"],0,"One day ahead."],
["Daily report columns include…",["Product, bags, input, output, dust, loss %","Only bags","Only weather","Staff names only"],0,"Standard format."]]}
);
/* Plant layout chapter – schematic elevations from the Thika layout drawings, with the Production Manager's corrected dimensions */
const dimV=(x,y1,y2,t,side=1)=>`<line x1="${x}" y1="${y1}" x2="${x}" y2="${y2}" stroke="#2f6f9f" stroke-width="1.5" marker-start="url(#ar)" marker-end="url(#ar)"/><text class="ft" x="${x+side*6}" y="${(y1+y2)/2+5}" text-anchor="${side>0?"start":"end"}" style="fill:#1f4f7a">${t}</text>`;
const dimH=(x1,x2,y,t)=>`<line x1="${x1}" y1="${y}" x2="${x2}" y2="${y}" stroke="#2f6f9f" stroke-width="1.5" marker-start="url(#ar)" marker-end="url(#ar)"/><text class="ft" x="${(x1+x2)/2}" y="${y-6}" text-anchor="middle" style="fill:#1f4f7a">${t}</text>`;
const corr=(x,y,t)=>`<rect x="${x-4}" y="${y-15}" width="${t.length*7.2+8}" height="20" rx="4" fill="#e0a526"/><text x="${x}" y="${y}" style="font:700 13px Barlow,sans-serif;fill:#14211a">${t}</text>`;
const GROUND=(x1,x2,y)=>`<line x1="${x1}" y1="${y}" x2="${x2}" y2="${y}" stroke="#14211a" stroke-width="2.5"/>`;
const ELEV=(x,ytop,ybot,w=26)=>`<rect class="fm" x="${x}" y="${ytop}" width="${w}" height="${ybot-ytop}"/><circle class="fk2" cx="${x+w/2}" cy="${ytop+6}" r="12"/>`;
const PIT=(x,y,w,d)=>`<rect x="${x}" y="${y}" width="${w}" height="${d}" fill="#d9e2db" stroke="#14211a" stroke-dasharray="5 4"/>`;

const FIG_MASH=S("0 0 760 420",
T(14,22,"MASH LINE – side elevation (schematic, mm)","start","fh")+
GROUND(10,750,320)+
PIT(40,320,70,60)+T(75,400,"intake pit","middle","ft")+dimV(120,320,380,"1500",1)+corr(130,412,"was 2000 → 1500")+
`<line class="fop" x1="70" y1="330" x2="190" y2="230"/>`+T(95,262,"inclined screw 3000","start","ft")+
B(190,240,70,70,"Hammer|mill","fk2")+
ELEV(272,70,320)+dimV(250,70,320,"7500",-1)+corr(150,130,"was 9000 → 7500")+
`<path class="ap" d="M298 76 H360 V110" marker-end="url(#ar)"/>`+
`<path class="fm" d="M330 110 H430 V150 L400 190 H360 L330 150 Z"/>`+T(380,135,"mixing bin","middle","ft")+dimV(440,110,150,"750",1)+dimV(440,150,190,"1000",1)+dimH(330,430,102,"1500")+T(380,208,"+104 premix","middle","ft")+
B(330,218,100,60,"105|mixer","fp")+
PIT(330,320,110,60)+T(385,400,"pit under mixer","middle","ft")+dimV(452,320,380,"1500",1)+corr(462,412,"was 2000 → 1500")+
`<line class="fop" x1="430" y1="290" x2="560" y2="300"/>`+T(455,286,"107 screw","start","ft")+
ELEV(560,150,320)+dimV(550,150,320,"4000",-1)+corr(600,138,"was 5000 → 4000")+
`<path class="ap" d="M586 156 H650 V185" marker-end="url(#ar)"/>`+
`<path class="fm" d="M630 185 H720 V235 L690 260 H660 L630 235 Z"/>`+T(675,215,"finished bin","middle","ft")+
B(640,265,70,50,"Packing|scale","fs3")+
dimV(30,40,320,"8414 overall",1)
);

const FIG_PELLET=S("0 0 940 445","<g transform=\"translate(40,0)\">"+
T(14,22,"PELLET LINE – side elevation (schematic, mm)","start","fh")+
GROUND(10,890,330)+
/* right side: intake */
PIT(800,330,50,55)+T(825,400,"pit 910","middle","ft")+
`<line class="fop" x1="825" y1="340" x2="760" y2="200"/>`+T(800,240,"screw 4500","start","ft")+
`<path class="fm" d="M690 200 H760 V260 L735 290 H715 L690 260 Z"/>`+T(725,230,"bin","middle","ft")+dimV(775,200,330,"2100",1)+
`<line class="fop" x1="725" y1="300" x2="640" y2="190"/>`+T(650,252,"screw 3800","start","ft")+
B(540,240,110,80,"Mixer","fp")+
`<line class="fop" x1="545" y1="300" x2="470" y2="140"/>`+T(556,228,"screw 5200","start","ft")+
/* pellet mill block */
`<path class="fm" d="M400 140 H470 V180 L450 205 H420 L400 180 Z"/>`+dimH(400,470,132,"1250")+dimV(482,140,180,"750",1)+dimV(482,180,205,"1000",1)+
B(395,215,80,105,"Feeder|Conditioner|Pellet mill","fk2")+
dimV(875,40,330,"8000",-1)+
/* elevator to cooler with pit */
ELEV(345,100,385)+PIT(330,330,60,55)+dimV(322,330,385,"1500",-1)+corr(190,432,"pit was 2000 → 1500")+dimV(395,100,330,"5500",1)+
`<path class="ap" d="M371 106 H300 V125" marker-end="url(#ar)"/>`+
B(240,128,90,120,"Cooler|+ crumbler","fa2")+
B(258,262,56,40,"conveyor","fm")+
ELEV(205,60,330)+dimV(195,60,330,"7000",-1)+
`<path class="ap" d="M231 66 H150 V90" marker-end="url(#ar)"/>`+
/* sifter platform & packing */
`<rect class="fs3" x="40" y="92" width="150" height="22" rx="4"/>`+T(115,108,"Sifter","middle","fh")+
`<line x1="40" y1="116" x2="190" y2="116" stroke="#14211a" stroke-width="3"/>`+dimV(28,40,116,"2994",-1)+
`<path class="fm" d="M70 120 H160 V185 L130 215 H100 L70 185 Z"/>`+T(115,160,"packing bin","middle","ft")+
B(80,240,70,70,"Packing|scale","fs3")+
dimV(18,116,330,"4900",-1)+corr(36,360,"was 5000 → 4900")+
dimH(240,345,400,"2350")+dimH(400,540,355,"4500")+dimH(540,690,375,"3600")+dimH(690,800,355,"2300")+"</g>"
);

const LAYOUT_CH={id:"layout",t:"Plant layout – Thika lines in elevation",sub:"Where every machine sits, how high, and the corrected dimensions.",
fig:FIG_PELLET,cap:"Schematic elevations based on the plant layout drawings. Yellow tags mark the dimensions corrected by the Production Manager. Not to scale.",
basic:["The Thika plant has two lines built side by side. The <b>mash line</b> lifts ground material with a tall elevator into the mixing bin above the 105 mixer, then a second elevator feeds the finished bin and packing scale. The <b>pellet line</b> runs from the intake pit through two inclined screws and the mixer to the pellet mill, then up to the cooler/crumbler, up again to the sifter on its platform, and down into the packing bin.","Knowing the layout matters for safety (heights, pits, platforms), for clearing chokes (which elevator feeds which machine), and for planning maintenance access."],
sci:["<b>Why elevators and inclined screws?</b> Gravity does most of the work in a feed mill: material is lifted once by an elevator and then flows down through bins and machines. Inclined screws move material sideways and upwards over short distances, but their capacity falls as the angle increases – they must never be overfilled.","<b>Pits.</b> Elevator boots and intake screws sit in pits below the floor (now 1,500 mm deep at the mixer and pellet-line elevator). Pits collect spillage and water – they must be kept clean and covered, and nobody stands on a grating while the screw runs.","<b>Heights.</b> The mash-line main elevator reaches about 7,500 mm and the overall structure about 8,414 mm; the pellet-line structure about 8,000 mm, with the sifter platform at 4,900 mm. Work at height needs a secure ladder or platform and a second person."],
op:{s:["Know where each elevator boot and pit is before starting your line.","Check pit covers and gratings are in place.","Check platform rails and ladders are secure."],r:["Follow the material: if a machine stops receiving, check the elevator or screw feeding it.","Never climb onto equipment while it runs.","Keep walkways under elevators clear."],e:["Clean pits and elevator boots at product change.","Report damaged gratings, rails or ladders."]},
adv:["<b>Choke tracing:</b> on the pellet line, a stopped cooler usually means the elevator after the press has choked; a full packing bin means the sifter is overloaded.","<b>Maintenance access:</b> plan elevator head work (7,000–7,500 mm) with a permit for work at height and LOTO on both the elevator and the machines feeding it.","<b>Planned improvement:</b> the extra bucket elevator after the hammer mill is meant to clear ground material faster and raise grinding output."],
maint:[["Daily","Clean pits and elevator boots","Spillage and pests"],["Weekly","Elevator belts and buckets; inclined screw flights","Chokes and wear"],["Monthly","Platforms, ladders and rails","Work-at-height safety"]],
ts:[["Machine not receiving material","Upstream elevator/screw choked or stopped","Trace back along the layout; clear with LOTO"],["Water or spillage in pit","Leaks, overfeeding","Clean, find the source"],["Unsafe access at height","Damaged ladder/rail","Stop work, report"]],
key:[["Mash line main elevator","7,500 mm (was 9,000)"],["Mash line finished-bin elevator","4,000 mm (was 5,000)"],["Pit depth (mixer / pellet elevator)","1,500 mm (was 2,000)"],["Sifter platform height","4,900 mm (was 5,000)"],["Pellet line overall","≈ 8,000 mm"],["Mash line overall","≈ 8,414 mm"]],
mcq:[["Corrected depth of the pits under the mixer and pellet-line elevator?",["1,500 mm","2,000 mm","500 mm","3,000 mm"],0,"Corrected from 2,000 mm."],
["Height of the mash line main elevator after correction?",["7,500 mm","9,000 mm","5,000 mm","4,000 mm"],0,"Corrected from 9,000 mm."],
["The finished-bin elevator on the mash line is about…",["4,000 mm","5,000 mm","7,500 mm","1,500 mm"],0,"Corrected from 5,000 mm."],
["Sifter platform height on the pellet line?",["4,900 mm","5,000 mm","2,994 mm","8,000 mm"],0,"Corrected from 5,000 mm."],
["Why do feed mills lift material with elevators?",["Then gravity carries it through machines","To cool it","To weigh it","To mix it"],0,"Lift once, flow down."],
["The cooler stops receiving pellets. First check…",["The elevator after the pellet mill","The boiler","The packing scale","The intake pit"],0,"Trace back along the layout."],
["Standing on a pit grating while the screw runs is…",["Never allowed","Allowed if quick","Allowed at night","Required"],0,"Intake pit hazard."],
["Work at elevator heads (7–7.5 m) needs…",["Permit, LOTO and secure access","Nothing special","Only gloves","Running machines"],0,"Work-at-height safety."]]};
const LAYOUT_EXTRA_FIG=FIG_MASH;
const SOPREF={intake:"SOP-007",handling:"SOP-012",grinding:"SOP-006",batching:"SOP-007 · SOP-011",mixing:"SOP-005",boiler:"SOP-010",conditioning:"SOP-002",pelleting:"SOP-002",cooling:"SOP-009",crumbling:"SOP-004 · SOP-008",packing:"SOP-003"};
const ANIM={
overview:[
{t:"title",h:"The feed mill and toll milling",s:"Chapter 1 · How material moves through the Thika plant"},
{t:"fig",k:"PLANT FLOW",h:"Two lines, one plant",say:"Thika has two lines. The mash line weighs, grinds, mixes and packs layer mash in one-tonne batches. The pellet line conditions mixed mash with steam, pellets it, cools it, crumbles starter feed, sifts and packs."},
{t:"big",k:"MASS BALANCE",h:"Every kilogram accounted for",v:"Loss % = (In − Out − Dust) ÷ In",f:"Dust from cyclones is recovered product, not loss",s:"Example: 20,000 kg in, 19,600 out, 150 dust → 1.25 %",say:"Input equals output plus dust plus loss. Dust from the cyclones is recovered product. Twenty tonnes in, nineteen point six out and a hundred and fifty kilos of dust gives one point two five percent loss."},
{t:"list",k:"WHERE LOSS COMES FROM",h:"Mostly invisible",items:["Water evaporated in the cooler","Dust escaping through leaks","Spillage","Weighing errors"],say:"Most process loss is water: steam adds moisture and the cooler removes it again. The rest is dust escaping, spillage and weighing errors."},
{t:"vs",k:"CAPACITY",h:"Nameplate vs actual",gt:"Actual today – plan with this",bt:"Nameplate – our target",good:["Pellets 2.8–3 t/h","Starter crumbs ~2 t/h","25–30 MT/day pellets, 40 MT/day mash"],bad:["Pellet mill 3–5 t/h","Gap = lost output","Find why and close it"],say:"The pellet mill nameplate is three to five tonnes an hour, but today we make about three on pellets and two on starter crumbs. Plan the day with the actual rate – and treat the gap to nameplate as lost output we must explain and close."},
{t:"list",k:"WHY THE GAP?",h:"Where the missing tonnes go",items:["Motor power vs die (3 mm needs ~16 kWh/t)","Conditioning temperature and steam quality","Die/roller wear and gap","Formula, grind and feeding surges","Downstream limits: elevator, cooler, sifter"],say:"Why are we below nameplate? Check motor power against the die, conditioning and steam quality, die and roller wear, the formula and grind, feeding surges, and whether a downstream machine is the real limit. The pelleting chapter explains each one."},
{t:"list",k:"TOLL MILLING RULES",h:"Two extra duties",items:["Account for every kilogram","Never mix clients' materials"],say:"Because the material belongs to the client, we account for every kilogram and never mix one client's material with another's."}],
layout:[
{t:"title",h:"Plant layout",s:"Thika lines in elevation – with corrected dimensions"},
{t:"fig",k:"PELLET LINE",h:"From the intake pit to the packing scale",say:"On the pellet line, material comes from the intake pit through two inclined screws and the mixer, into the bin above the pellet mill, then an elevator lifts pellets to the cooler, a second elevator to the sifter on its platform, and down to packing."},
{t:"list",k:"CORRECTED DIMENSIONS",h:"Updated from the layout drawings",items:["Mash main elevator: 7,500 mm (was 9,000)","Finished-bin elevator: 4,000 mm (was 5,000)","Pits: 1,500 mm deep (was 2,000)","Sifter platform: 4,900 mm (was 5,000)"],say:"The layout drawings were corrected: the mash main elevator is seven and a half metres, the finished-bin elevator four metres, the pits one and a half metres deep, and the sifter platform four point nine metres."},
{t:"flow",k:"WHY ELEVATORS",h:"Lift once, let gravity work",items:["Elevator lifts","Bin stores","Gravity feeds machine","Next elevator"],hl:0,say:"Feed mills lift material once with an elevator, then let gravity carry it through bins and machines below. That is why the plant is tall."},
{t:"list",x:1,k:"SAFETY",h:"Pits and heights",items:["Never stand on a pit grating while the screw runs","Keep pit covers in place","Elevator head work = permit + LOTO","Secure ladders and platform rails"],say:"Pits and heights are the main layout hazards. Keep off gratings while screws run, keep covers on, and use a permit and lock-out for work at elevator heads."}],
intake:[
{t:"title",h:"Raw material receiving",s:"Chapter · Stop bad material at the gate"},
{t:"fig",k:"SAMPLING",h:"Probe the whole lot",say:"Mould and toxins hide in hot spots, so one scoop from the top can miss them. Probe five to eight points at full depth on a truck, or at least ten percent of bags, then mix and split the sample."},
{t:"gauge",k:"MOISTURE",h:"Maize acceptance limit",tl:"Accept ≤ 13.5 %",min:10,max:18,lo:10,hi:13.5,u:"%",ml:"dry",mh:"mould risk",say:"Maize is accepted at thirteen and a half percent moisture or less. Above about fifteen percent, moulds can grow within days in a warm store."},
{t:"big",k:"WATER ACTIVITY",h:"Moulds need available water",v:"aw > 0.70",f:"= mould growth possible",s:"Pelleting heat does NOT destroy aflatoxin – prevention at intake is the only control.",say:"Moulds grow when water activity rises above about point seven. And remember: pelleting heat does not destroy aflatoxin – only good intake control stops it."},
{t:"flow",k:"PROCEDURE",h:"Receiving step by step",items:["Check documents","Weigh / count","Inspect with driver","Probe & test moisture","Accept / note / reject","Both sign"],hl:3,say:"Check the documents, weigh or count, inspect together with the driver, probe and test moisture, decide to accept, accept with a note, or reject, and both sign."},
{t:"list",k:"RECORDS",h:"Protect the plant",items:["Photograph wet or torn bags before unloading","Keep a labelled retained sample – 3 months","Record lot, client, stack location"],say:"Photograph damage before unloading, keep a labelled retained sample for three months, and record the lot and its stack location."}],
handling:[
{t:"title",h:"Storage and material handling",s:"Chapter · Stacks, screws, elevators and magnets"},
{t:"fig",k:"EQUIPMENT",h:"Elevators and screws",say:"Bucket elevators lift material in buckets on a belt and throw it out at the head by centrifugal force. Screw conveyors push material along a trough and must only be filled thirty to forty-five percent."},
{t:"list",k:"EARLY WARNING",h:"Rising amps = choke coming",items:["Overfeeding","Belt slip","Worn buckets or flights","Surge dumping"],say:"Watch the motor current. Rising amps on a screw or elevator means a choke is building – from overfeeding, belt slip, wear or dumping too fast."},
{t:"list",k:"STORE RULES",h:"Stacks that stay safe",items:["Pallets 10–15 cm","≥ 45 cm from walls","Lanes for inspection","Labelled per client and lot","FIFO"],say:"Stack on pallets, at least forty-five centimetres from walls, with lanes for inspection, labelled by client and lot, and use first in first out."},
{t:"photo",src:"../img/sop-012-000.jpg",k:"MOVING PALLETS",h:"Pallet jack – 3,000 kg max",m:[[48,15,"Control lever"],[40,80,"Forks"]],items:["Lift only a few cm","Pull – don't push","Never ride on it"],say:"Pallets are moved with the hand pallet jack: maximum three thousand kilos, lift a few centimetres, pull it, never ride on it."},
{t:"list",x:1,k:"MAGNETS",h:"Clean every shift",items:["Metal destroys hammers, screens and dies","Collected metal pushes new metal away","Never remove or bypass a magnet"],say:"Clean magnets every shift. Metal pieces destroy hammers, screens and dies, and a dirty magnet stops catching new metal."}],
grinding:[
{t:"title",h:"Grinding – the hammer mill",s:"Chapter · SFSP 60×60 (55 kW) and SFSP 56×40 (37 kW)"},
{t:"photo",src:"../img/sop-006-000.jpg",k:"OUR MILL",h:"Hammer mill system",m:[[60,68,"Mill housing"],[30,68,"55 kW motor"],[75,32,"Inlet screw"]],say:"This is our hammer mill: the inlet screw feeds it, the motor drives the rotor, and ground material leaves through the outlet screw while the dust collector pulls air and fines."},
{t:"big",k:"TIP SPEED",h:"Impact energy",v:"≈ 94 m/s",f:"v = π × D × n ÷ 60 = 3.14 × 0.60 × 2,980 ÷ 60",s:"Doubling speed gives four times the impact energy.",say:"Tip speed equals pi times diameter times rpm divided by sixty. A sixty-centimetre rotor at two thousand nine hundred and eighty rpm gives about ninety-four metres per second."},
{t:"big",k:"OUTPUT",h:"Estimate throughput",v:"≈ 7.5 t/h",f:"50 kW × 3 mm × JKW 50 (maize)",s:"If output is lower with low amps → conveying or aspiration is the limit.",say:"Throughput is roughly motor kilowatts times screen millimetres times a grinding factor. For maize on a three-millimetre screen at fifty kilowatts, about seven and a half tonnes an hour."},
{t:"flow",k:"START ORDER",h:"Downstream first",items:["Outlet screw","Dust collector","Mill empty","Inlet screw – slowly"],hl:3,say:"Start the outlet screw, then the dust collector, then the mill empty, and finally the inlet screw slowly."},
{t:"vs",k:"SCREEN",h:"Good grind or torn screen?",gt:"Good",bt:"Torn / wrong screen",good:["Uniform particles","No whole grains","Steady amps"],bad:["Whole kernels","Oversize particles","Stop, LOTO, replace"],say:"A good grind is uniform with no whole grains. Whole kernels mean a torn screen – stop, lock out and replace it."},
{t:"list",x:1,k:"SAFETY",h:"Loud and powerful",items:["Ear protection mandatory","Wait for full stop – high inertia","LOTO before opening","Knocking noise → stop at once"],say:"Wear ear protection, wait for the rotor to stop completely, lock out before opening, and stop at once if you hear knocking."}],
batching:[
{t:"title",h:"Batching and weighing",s:"Chapter · 1,000 kg mash batches, ± 0.5 %"},
{t:"photo",src:"../img/sop-007-000.jpg",k:"OUR SCALE",h:"Floor scale station",m:[[78,26,"Indicator"],[60,82,"Platform"]],say:"Our floor scale weighs each ingredient for the thousand-kilo mash batch. Premix and medication use a precision scale."},
{t:"big",k:"RELATIVE ERROR",h:"Why small ingredients matter most",v:"2 kg on 5 kg = 40 %",f:"2 kg on 600 kg maize = 0.3 %",s:"A premix error hits every bird's vitamins and minerals.",say:"Two kilos wrong on six hundred kilos of maize is point three percent – harmless. Two kilos wrong on five kilos of premix is forty percent of the vitamins."},
{t:"flow",k:"SOP-007",h:"One ingredient at a time",items:["ZERO","Weigh ± 0.5 %","Record","Keep separate","Check card","Dump"],hl:0,say:"Zero, weigh to plus or minus half a percent, record, keep separate, check against the formula card, then dump."},
{t:"list",k:"PREMIX",h:"Premix discipline",items:["Precision scale","Added at 104","Tick-sheet for every batch","Bags used = batches made"],say:"Premix is weighed on the precision scale, added at point 104, ticked for every batch, and at the end the premix bags used must equal the batches made."},
{t:"list",x:1,k:"NEVER",h:"Common batching errors",items:["Mixing clients' materials","Missing or doubled premix","Un-zeroed scale","Dumping before all are weighed"],say:"Never mix clients' materials, never miss or double premix, never weigh on an un-zeroed scale, and never dump before everything is weighed."}],
mixing:[
{t:"title",h:"Mixing",s:"Chapter · The 105 ribbon mixer"},
{t:"photo",src:"../img/sop-005-000.jpg",k:"OUR MIXER",h:"105 ribbon mixer",m:[[38,58,"Mixing drum"],[78,30,"Micro / premix inlet"]],say:"Our ribbon mixer receives the full thousand-kilo batch. Pre-mixed micros enter through the yellow inlet."},
{t:"fig",k:"HOW IT MIXES",h:"Two opposed ribbons",say:"The outer ribbon moves material one way and the inner ribbon the other way, lifting and folding it – convective mixing."},
{t:"big",k:"TIME",h:"Timed – never guessed",v:"3–5 min",f:"SOP-005 standard mixing time",s:"Validate with a CV test.",say:"Mix for three to five minutes with a timer, and confirm the best time with a CV test."},
{t:"big",k:"PROVE IT",h:"Coefficient of variation",v:"CV ≤ 5 %",f:"excellent · 5–8 good · 8–12 acceptable",s:"CV = standard deviation ÷ mean × 100, from 10–20 samples.",say:"The CV test proves the mix. Five percent or less is excellent, five to eight good, eight to twelve acceptable."},
{t:"list",x:1,k:"RULES",h:"Before you press start",items:["Lid closed, gate closed","At least ~60 % fill","Liquids sprayed, never poured","Never open the lid while turning"],say:"Lid and gate closed, at least sixty percent fill, liquids sprayed not poured, and never open the lid while the ribbon turns."}],
boiler:[
{t:"title",h:"Steam generation – the biomass boiler",s:"Chapter · 500 kg/hr wood-fired vertical boiler"},
{t:"photo",src:"../img/sop-010-002.jpg",k:"OUR BOILER",h:"Boiler and controller",m:[[30,15,"Steam outlet & gauges"],[78,47,"GK380-3.5 controller"],[30,70,"Furnace door"]],say:"Our five hundred kilo per hour vertical boiler burns firewood. The GK380 controller sequences the ID fan, feeder, blower and water pump."},
{t:"big",k:"LATENT HEAT",h:"Why steam heats so fast",v:"≈ 2,200 kJ/kg",f:"released when steam condenses on cold mash",s:"Five times more than heating water from 0 to 100 °C.",say:"When steam condenses on mash it releases about two thousand two hundred kilojoules per kilogram – that is why steam heats mash so quickly."},
{t:"vs",k:"FUEL",h:"Dry wood pays",gt:"30 % moisture",bt:"50 % moisture",good:["≈ 12.7 MJ/kg useful heat","Steady pressure","Less smoke"],bad:["≈ 8.4 MJ/kg","Up to 50 % more wood","Black smoke"],say:"Wood at thirty percent moisture gives about twelve point seven megajoules per kilo; at fifty percent only eight point four. Dry wood – Blue Gum preferred – saves fuel."},
{t:"list",k:"STEAM QUALITY",h:"Dry steam to the conditioner",items:["Drain condensate before start","Steam traps working","Reduce pressure near conditioner (~1.5–2.5 bar)","Open main valve slowly – no water hammer"],say:"Send dry steam: drain the line, keep traps working, reduce pressure near the conditioner and open valves slowly."},
{t:"list",x:1,k:"LOW WATER",h:"The most dangerous fault",items:["Water not visible in the glass?","EMERGENCY STOP and stop fuel","NO cold water into a hot dry boiler","Call the supervisor"],say:"If no water is visible in the gauge glass, press the emergency stop and stop the fuel. Never pump cold water into a hot dry boiler."}],
conditioning:[
{t:"title",h:"Steam conditioning",s:"Chapter · Heat + moisture + time"},
{t:"photo",src:"../img/sop-002-000.jpg",k:"OUR CONDITIONER",h:"202 conditioner on the SZLH350",m:[[50,45,"Conditioner"],[52,25,"Feeder"]],say:"The 202 conditioner sits between the feeder and the pellet mill. Steam is injected while paddles move the mash forward."},
{t:"gauge",k:"TEMPERATURE",h:"Poultry mash",min:50,max:100,lo:75,hi:85,u:"°C",ml:"soft pellets",mh:"vitamin loss",say:"Condition poultry mash at seventy-five to eighty-five degrees."},
{t:"big",k:"RULE OF THUMB",h:"Heat and moisture go together",v:"+10 °C ≈ +0.6–0.7 %",f:"moisture added by saturated steam",s:"25 °C → ~80 °C adds about 3.5–4 % moisture.",say:"Every ten degrees of temperature rise from saturated steam adds about point six to point seven percent moisture. Heating from twenty-five to eighty adds three and a half to four percent."},
{t:"list",k:"WHAT STEAM DOES",h:"Binding the pellet",items:["Partly gelatinises starch","Softens protein – natural glue","Lubricates the die","Kills bacteria"],say:"Steam partly gelatinises starch, softens protein as a natural glue, lubricates the die, and reduces bacteria."},
{t:"vs",k:"SQUEEZE TEST",h:"Conditioned mash in your hand",gt:"Good",bt:"Wrong",good:["Holds shape lightly","Then crumbles"],bad:["Wet lumps → wet steam","Dusty → too little steam"],say:"Good conditioned mash holds its shape lightly then crumbles. Wet lumps mean wet steam; dust means too little steam."}],
pelleting:[
{t:"title",h:"Pelleting – the SZLH350",s:"Chapter · Ring die, rollers and friction"},
{t:"photo",src:"../img/sop-002-000.jpg",k:"OUR PRESS",h:"SZLH350 pellet mill",m:[[52,66,"Die & rollers door"],[50,45,"Conditioner"]],say:"Our SZLH350 has a fifty-five kilowatt gear drive, a three-millimetre die for most products and a single conditioner."},
{t:"fig",k:"INSIDE THE DIE",h:"Friction builds the pressure",say:"Rollers push mash into the die holes; friction along the hole holds it back and builds pressure. A longer hole relative to its diameter – a higher L over D – gives harder pellets but lower output."},
{t:"gauge",k:"GAP",h:"Roller–die gap",min:0,max:.5,lo:.1,hi:.3,u:"mm",ml:"wear",mh:"slip, chokes",say:"Keep the roller-die gap at point one to point three millimetres, equal on every roller."},
{t:"big",k:"ENERGY",h:"Specific energy",v:"16 kWh/t",f:"48 kW ÷ 3 t/h",s:"Rising kWh/t on the same product → worn die/rollers or poor conditioning.",say:"Specific energy is kilowatts divided by tonnes per hour – forty-eight kilowatts at three tonnes is sixteen kilowatt-hours per tonne. If it rises for the same product, check wear and conditioning."},
{t:"big",k:"WHY BELOW NAMEPLATE?",h:"Motor power sets the ceiling",v:"≈ 2.9 t/h",f:"47 kW ÷ 16 kWh/t on the 3 mm die",s:"Nameplate 3–5 t/h. More output needs more kW, or fewer kWh/t: good conditioning, sharp die, correct gap, steady feed.",say:"The motor gives about forty-seven kilowatts and the three millimetre die needs about sixteen kilowatt-hours per tonne – about two point nine tonnes an hour, exactly our output. To go higher we need more power or fewer kilowatt-hours per tonne."},
{t:"flow",k:"SHUT-DOWN (SOP-002)",h:"Steam off before the motor",items:["Stop feed","Close steam","Run empty 1–2 min","Paddle off","Motor off","LOTO & clean"],hl:1,say:"Stop the feed, close the steam, run empty one to two minutes, stop the paddle and motor, then lock out and clean."},
{t:"list",x:1,k:"CHOKE",h:"Amps climbing fast?",items:["Cut feed and steam at once","LOTO before opening","Clear holes – never hammer the die face","Find the cause: wet steam, surge, gap"],say:"If amps climb fast, cut feed and steam at once. Lock out before opening, never hammer the die, and find the cause."}],
cooling:[
{t:"title",h:"Cooling and drying",s:"Chapter · The 206 counter-flow cooler"},
{t:"photo",src:"../img/sop-009-000.jpg",k:"OUR COOLER",h:"206 counter-flow cooler",m:[[62,20,"Exhaust duct & fan"],[48,38,"Discharge gate"]],say:"Hot pellets enter at the top of our counter-flow cooler; air is pulled up through the bed and out to the cyclone."},
{t:"fig",k:"COUNTER-FLOW",h:"Pellets down, air up",say:"The coldest air meets the coolest pellets at the bottom; the warmest air meets the hottest pellets at the top – gentle, even cooling."},
{t:"big",k:"EVAPORATION",h:"Most cooling comes from water leaving",v:"≈ 2,300 kJ/kg",f:"removed per kg of water evaporated",s:"That is why air flow matters more than air temperature.",say:"Every kilo of water that evaporates takes about two thousand three hundred kilojoules of heat with it. That is why the airflow matters so much."},
{t:"gauge",k:"TARGET",h:"Discharge temperature",tl:"Within ~5–8 °C of ambient",min:0,max:30,lo:0,hi:8,u:"°C",ml:"= ambient",mh:"warm → mould",say:"Pellets should leave within about five to eight degrees of the air temperature, cool and dry to the touch."},
{t:"vs",k:"BED LEVEL",h:"Balance the discharge",gt:"Warm pellets",bt:"Level wrong",good:["Raise bed / slow discharge","Check fan and ducts"],bad:["Rising → open gate","Falling → close gate"],say:"Warm pellets need more time – raise the bed or slow the discharge. Match the discharge to the press output."}],
crumbling:[
{t:"title",h:"Crumbling and screening",s:"Chapter · Chick-size feed, only good product to bags"},
{t:"photo",src:"../img/sop-004-000.jpg",k:"OUR CRUMBLER",h:"Twin-roller crumbler",m:[[9,52,"Handwheel 1","l"],[90,52,"Handwheel 2","r"]],say:"The crumbler sits under the cooler. Two handwheels set the roll gap – always turned the same number of turns."},
{t:"fig",k:"ROLLS & SIFTER",h:"Break, then separate",say:"Two rolls at different speeds crush and shear the pellets into crumbs. The sifter then separates oversize, good product and fines."},
{t:"vs",k:"GAP",h:"Too tight or too wide?",gt:"Too tight",bt:"Too wide",good:["Excess fines","Widen slightly – equal turns"],bad:["Large uncrushed pieces","Narrow slightly"],say:"Too many fines means the gap is too tight; large pieces mean too wide. Adjust with equal turns on both handwheels."},
{t:"photo",src:"../img/sop-008-000.jpg",k:"OUR SIFTER",h:"Multi-deck shifter",m:[[45,45,"Inspection ports"],[14,25,"Feed inlet","l"]],items:["Overs → back to crumbler","Product → packing","Fines → back to 201"],say:"The sifter sends oversize back to the crumbler, good product to packing and fines back to the pellet mill feeder."},
{t:"big",k:"FINES",h:"How many fines?",v:"Fines % = fines ÷ sample × 100",f:"50 g in 1,000 g = 5 %",s:"Target in the bag: below 3–5 %.",say:"Fines percent is the weight through the sieve divided by the sample weight. Fifty grams in a kilo is five percent – the bag target is below three to five."}],
packing:[
{t:"title",h:"Packing, labelling and dispatch",s:"Chapter · The last step the client sees"},
{t:"photo",src:"../img/sop-003-000.jpg",k:"OUR STATION",h:"Bagging station",m:[[76,45,"HMI panel"],[55,58,"Spout & clamps"]],say:"Our bagging station fills, weighs and sews. The HMI panel holds the target weight."},
{t:"big",k:"TOLERANCE",h:"Every 50 kg bag",v:"49.75 – 50.25 kg",f:"± 0.5 % · independent check every 30 min",s:"Out of tolerance → stop, re-zero, re-check the last 5 bags.",say:"Every fifty-kilo bag must be between forty-nine point seven five and fifty point two five kilos. Check one on an independent scale every thirty minutes."},
{t:"big",k:"BULK DENSITY",h:"Why crumbs overfill the hopper",v:"70 kg ÷ 0.60 kg/L ≈ 117 L",f:"crumbs need more volume than pellets",s:"Scale 1-1 hopper is too small for 70 kg starter crumbs.",say:"Seventy kilos of crumbs at point six kilos per litre needs about a hundred and seventeen litres – more than pellets. That is why scale one-one struggles with seventy-kilo crumb bags."},
{t:"list",k:"TRACEABILITY",h:"Every bag and stack",items:["Batch number","Production date","Formula code / client","Net weight"],say:"Every bag and stack carries the batch number, date, formula code and net weight."},
{t:"flow",k:"DISPATCH",h:"Close the job",items:["QC release","Delivery note","Count with driver","Both sign","Gate pass"],hl:2,say:"Only QC-released feed is dispatched. Count bags out with the driver, both sign, and issue the gate pass."}],
qc:[
{t:"title",h:"Quality control with our tools",s:"Chapter · Moisture meter, sieves, thermometer"},
{t:"fig",k:"TESTS WE CAN DO",h:"Fines and PDI",say:"With a sieve we measure fines. With a tumbler – which can be built cheaply – we measure pellet durability: five hundred grams tumbled ten minutes at fifty rpm."},
{t:"big",k:"PDI",h:"Pellet durability index",v:"455 ÷ 500 = 91 %",f:"pellets left after tumbling ÷ before × 100",s:"Target ≥ 90 %.",say:"If four hundred and fifty-five grams of the five hundred survive tumbling, the PDI is ninety-one percent."},
{t:"list",k:"EVERY HOUR",h:"QC rhythm",items:["Finished feed moisture (≤ 12–13 %)","Fines % by sieve","Pellet temperature after cooler","Retained sample per batch"],say:"Every hour check finished-feed moisture, fines and pellet temperature, and keep a retained sample of every batch."},
{t:"vs",k:"SAMPLING",h:"Sampling error beats meter error",gt:"Good sample",bt:"Bad sample",good:["Small portions through the run","Combined and mixed"],bad:["One scoop at the end","From the floor"],say:"A wrong sample beats a perfect meter. Take small portions during the run and combine them."},
{t:"list",x:1,k:"OUT OF SPEC",h:"Hold – never release",items:["Hold the product","Tell the Production Manager","Test retained sample","Record the action"],say:"If feed is out of specification, hold it and tell the Production Manager. Never release it."}],
maintenance:[
{t:"title",h:"Maintenance and lubrication",s:"Chapter · Planned care beats breakdowns"},
{t:"fig",k:"BATHTUB CURVE",h:"When parts fail",say:"Parts fail early, rarely in the middle of their life, and more and more as they wear out. Preventive maintenance replaces them before the wear-out zone."},
{t:"list",k:"LUBRICATION",h:"Right grease, right amount",items:["Too little → metal contact, heat","Too much → churning heat, seal damage","Same grease type every time","HT grease on die rollers and paddles"],say:"Too little grease causes metal contact; too much causes heat and seal damage. Use the specified grease and amount every time."},
{t:"big",k:"CONDITION",h:"Cheapest condition monitor",v:"Motor amps",f:"same load + rising amps = wear or misalignment",s:"Also: bearing temperature trend (IR gun).",say:"Motor current is the cheapest monitor. Rising amps at the same load mean wear, misalignment or poor lubrication."},
{t:"flow",k:"ROOT CAUSE",h:"Ask why five times",items:["Hammer broke","Metal in mill","Magnet dirty","Not on checklist","Add & train"],hl:4,say:"Ask why five times. The hammer broke because metal got in, because the magnet was dirty, because it was not on the checklist. Fix the checklist and train."},
{t:"list",x:1,k:"ALWAYS",h:"Before any job",items:["Lock-out / tag-out","Release stored energy","Verify it cannot start","Record the job"],say:"Before any job: lock out, tag out, release stored energy, verify it cannot start, and record what you did."}],
safety:[
{t:"title",h:"Safety in the feed mill",s:"Chapter · Everyone goes home safe"},
{t:"fig",k:"DUST EXPLOSION · LOTO",h:"Two life-saving ideas",say:"A dust explosion needs fuel, oxygen, ignition, dispersion and confinement – remove one and there is no explosion. And lock-out tag-out has seven steps, ending with a test that the machine cannot start."},
{t:"list",x:1,k:"WHERE INJURIES HAPPEN",h:"Not during normal running",items:["Cleaning","Unblocking chokes","Maintenance","'Quick' jobs without LOTO"],say:"Most injuries happen during cleaning, unblocking and maintenance – especially quick jobs done without lock-out."},
{t:"big",k:"STEAM BURNS",h:"Worse than hot water",v:"≈ 2,200 kJ/kg",f:"latent heat released into the skin",s:"Isolate and depressurise before opening steam lines.",say:"Steam releases its latent heat straight into the skin, which makes steam burns far worse than hot water. Isolate and depressurise first."},
{t:"list",k:"PPE",h:"Wear it every time",items:["Dust mask","Ear protection near mills (> 85 dB)","Safety boots","Gloves; heat gloves at the boiler"],say:"Wear a dust mask, ear protection near the mills, safety boots and gloves – heat-resistant gloves at the boiler."},
{t:"list",x:1,k:"PERMITS",h:"Special work",items:["Confined space (bins) – permit + standby","Hot work – permit + fire watch","Work at height – secure access"],say:"Entering a bin needs a permit and a standby person; welding needs a hot-work permit and fire watch; work at height needs secure access."}],
planning:[
{t:"title",h:"Planning, reports and KPIs",s:"Chapter · Numbers that drive improvement"},
{t:"big",k:"CAPACITY MATHS",h:"Hours needed",v:"25 t ÷ 2.8 t/h ≈ 8.9 h",f:"plus start-up, changeovers and cleaning",s:"Plan with actual rates; close the gap to nameplate (3–5 t/h) step by step.",say:"Twenty-five tonnes at two point eight tonnes an hour needs almost nine running hours, plus start-up and changeovers."},
{t:"fig",k:"OEE",h:"Availability × Performance × Quality",say:"OEE multiplies availability, performance and quality. Eighty-five percent times ninety-three times ninety-eight gives about seventy-seven percent – and shows which loss is biggest."},
{t:"flow",k:"DAILY RHYTHM",h:"D-1 to report",items:["D-1 plan with Sales/SCM","Job cards","Hourly counts","Stops logged","Same-day report"],hl:0,say:"Plan one day ahead with Sales and SCM, issue job cards, collect counts hourly, log every stop, and send the report the same day."},
{t:"list",k:"DAILY REPORT",h:"Standard columns",items:["Product type","Bags","Input MT","Output MT","Dust kg","Process loss %"],say:"The daily report shows product type, bags, input and output tonnes, dust in kilos and process loss percent."},
{t:"list",k:"IMPROVE",h:"Weekly KPI review",items:["Pareto of downtime causes","kWh/t trend per product","Loss % per client","One action per week"],say:"Review KPIs weekly: the top downtime causes, energy per tonne, loss per client – and agree one improvement action."}]
};
const PHOTO={layout:null,handling:"../img/sop-012-000.jpg",grinding:"../img/sop-006-000.jpg",batching:"../img/sop-007-000.jpg",mixing:"../img/sop-005-000.jpg",boiler:"../img/sop-010-002.jpg",conditioning:"../img/sop-002-000.jpg",pelleting:"../img/sop-002-000.jpg",cooling:"../img/sop-009-000.jpg",crumbling:"../img/sop-004-000.jpg",packing:"../img/sop-003-000.jpg",intake:"../img/sop-011-000.jpg"};
CH.splice(1,0,LAYOUT_CH);
const conv=o=>{const tabs=[];
 const b=["Basics",FG,p(o.basic)];
 if(o.id==="layout")b.push(p(["<b>Mash line elevation (schematic, not to scale, mm)</b>"]),p(["<span class=\"fig\" style=\"display:block\">"+LAYOUT_EXTRA_FIG+"</span>"]));
 if(PHOTO[o.id])b.push({fig:"photo",src:PHOTO[o.id],cap:"Our machine at Thika"+(SOPREF[o.id]?" – see "+SOPREF[o.id]:"")});
 if(o.key&&o.key.length)b.push(tb(o.key,["Key point","Value"],"Key numbers"));
 tabs.push(b);
 tabs.push(["The science",p(o.sci)]);
 tabs.push(["Operation",ol(o.op.s,"Before start"),ol(o.op.r,"While running"),ol(o.op.e,"Stop & end of shift")]);
 tabs.push(["Advanced",p(o.adv)]);
 tabs.push(["Maintenance",tb(o.maint,["When","Task","Why"])]);
 tabs.push(["Troubleshooting",tb(o.ts,["Problem","Likely causes","What to do"])]);
 return {id:o.id,ref:SOPREF[o.id],t:o.t,sub:o.sub,fig:o.fig,cap:o.cap,photo:PHOTO[o.id]||undefined,anim:ANIM[o.id],tabs,mcq:o.mcq};};
window.COURSE={programs:[{id:"hub",name:"⌂ All trainings",url:"../index.html"},{id:"basics",name:"1 · Feed Mill Basics",url:"../basics/index.html"},{id:"ops",name:"2 · Agrigate Operating Training",url:"../ops/index.html"},{id:"sop",name:"3 · Feed Operation SOP",url:"../sop/index.html"},{id:"qa",name:"4 · Feed Quality Standards",url:"../qa/index.html"},{id:"safety",name:"5 · Safety, HACCP & Housekeeping",url:"../safety/index.html"}],id:"ops",title:"Agrigate Feed Mill Operating Training",sub:"How the Thika plant runs – machine by machine, with our real settings, SOP limits and the science behind them.",
intro:"Seventeen chapters follow the material through our plant: receiving, storage, grinding, batching, mixing, steam, conditioning, pelleting, cooling, crumbling, packing, then QC, maintenance, safety and planning. Every chapter starts with an animated lesson, followed by six reading tabs and an 8-question test.",
note:"Settings follow AGN-FM-SOP-002…012 and the corrected plant layout drawings. Where an SOP and this training differ, the SOP rules until the Production Manager approves a change.",
unit:"Chapter",accent:"#e0a526",examN:30,chapters:CH.map(conv)};
