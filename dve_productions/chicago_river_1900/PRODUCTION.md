# Chicago river reversal | 1900

**Dynamic Visual Engine production package** · style `DVE-INK-01` · story prefix `CHI` · 27 scenes · 39 assets · narration ≈ 450 words (voiceover: 131.0 s, Chatterbox expressive; `05_ANIMATION/voiceover/`).

> Generated from `source.yaml` by `../build.py`. Edit the YAML, then rebuild; do not hand-edit this file.

## 1. Script analysis and uncertainties

**Narrative purpose.** Explain how engineers fixed a deadly drinking-water problem by cutting through a very low continental divide so the Chicago River drains away from Lake Michigan. The story should feel like an underdog joke with a twist ending.

**Genre / tone.** Comic historical explainer. The ridicule and the cartoons are played for laughs. The disease beat is serious and shown without graphic imagery. The gravity explanation is calm and clear, and the carp ending lands as irony.

**Era and setting.** Chicago, Illinois and St. Louis, Missouri, c. 1892-1900 (canal construction to opening); final beat present day.

**Story beats.**

1. Hook: a river that runs backwards, called insane.
2. Problem: sewage in the river, river into the lake, lake into the taps, epidemics.
3. The plan: a 28-mile canal; the council laughs; the engineer smiles.
4. Obstacle: Chicago is flat and the river is sluggish (stick callback planted).
5. Eight years of digging; national ridicule in cartoons.
6. Conflict downstream: St. Louis and Missouri go to court.
7. Climax: the last gate opens on a cold January morning; the twig turns around.
8. Payoff: deaths fall.
9. Explanation: the divide is a speed bump; dig below lake level; bathtub drain.
10. Twist: invasive carp swim the other way; the electric barrier.

**Fact check.** These notes come from general historical knowledge and have not been checked against sources. Verify every row before you publish.

| Script claim | Status | Note |
|---|---|---|
| The river was reversed in 1900 by a 28-mile canal dug over about eight years. | Likely correct | Chicago Sanitary and Ship Canal: digging began in 1892 and water was let in in January 1900. The 28-mile length is the usual figure. Verify the exact opening date (2 January vs. the official opening later that month). |
| Sewage flowed into Lake Michigan, the source of drinking water. | Correct in outline | Intake cribs sat offshore in the lake. Show the intake as a small offshore structure, not a pipe straight from the river mouth. |
| Every few summers typhoid and cholera killed thousands. | NEEDS RESEARCH | Typhoid deaths were high. The popular claim that 90,000 people died in 1885 is a myth, so do not put any death figure on screen. Keep this beat to mood imagery. |
| The chief engineer presents the plan; an alderman jokes about teaching the lake to dance. | Dramatised | Treat it as an illustrative reenactment. The real chief engineer (Isham Randolph) is a historical person. CHAR-201 is a fictional stand-in, not his likeness. Do not caption him with that name unless you approve a likeness separately. |
| National newspapers ran cartoons of a man pushing a river uphill with a broom; a faucet cartoon with a tiny St. Louis man. | Unverified | Period editorial cartoons about the canal did exist. These two specific images have not been confirmed. Our in-world cartoons are original artwork, so present them as illustrative. |
| Missouri sued; the gate was opened with a court order on the way. | Partly correct | Missouri v. Illinois was filed in the US Supreme Court in January 1900. Chicago opened the canal early to get ahead of an injunction. 'Court order on the way' is a fair dramatic shorthand, but check the wording. |
| Deaths dropped fast after the reversal. | Simplified | Typhoid mortality fell after 1900, but water chlorination and filtration in later years also drove the decline. Show it as a downward trend with no numbers. |
| The canal is deeper than the lake, so gravity does the rest; the divide is very low. | Correct in outline | The canal cut through the low Chicago Portage divide, and its bed sat below lake level. Keep the diagram qualitative and leave out elevations. |
| Chicago built an electric fence in the water against invasive carp. | Partly correct | Electric dispersal barriers in the canal near Romeoville are run by the US Army Corps of Engineers (first one 2002). 'Chicago built' is loose phrasing. The carp are bighead and silver carp. |

**Labelled creative assumptions.**

- Delivery is a 9:16 vertical short (1080x1920), matching the engine guide. If you need 16:9 for a long-form master, generate plates wider instead.
- The stick (S11) and the twig (S20) are the same prop, PROP-206, so the reversal pays off the earlier joke. It gets two tiny dot eyes, used only in close-ups.
- The council scene happens in an invented generic chamber in the 1890s, not a specific documented room.
- Casting follows the owner's preference for fictional Caucasian and Asian characters. The present-day biologist (CHAR-209) is East Asian American. Period extras are mainly Caucasian, which fits 1890s Chicago labour crews and civic bodies.
- On-screen words in the cartoons ('Chicago' on the faucet) are added in editing, not generated.

## 2. Art direction and era palette

Historical engineering palette. Brick red, warm cream and brown carry the 1890s city. Blue water is the hero colour: it starts murky olive-brown in the polluted beats and turns clean river blue after the reversal. That colour change is the visual thesis. Engineers and diagrams get a cool steel-teal accent; ridicule and cartoon beats use newsprint cream with ink.

| Swatch | Hex | Use |
|---|---|---|
| Ink | `#16151D` | All contours and text overlays |
| Brick red | `#A8432F` | Warehouses, city blocks, St. Louis brick |
| Warm cream | `#FFF2D6` | Shirts, newsprint, diagram paper |
| Brown | `#7A4E2D` | Wood docks, mud, leather, coats |
| Muted green | `#7C9A5B` | Prairie grass, trees, canal banks |
| Murky river | `#6E7A3A` | Polluted river before 1900 only |
| River blue | `#2F7FBF` | Reversed river, diagrams, lake |
| Engineer teal | `#1E6F73` | Chief engineer waistcoat, plan accents |
| Winter steel | `#9FB4C7` | January gate scene sky and ice |
| Accent yellow | `#FFCF18` | Sparing highlights, flow arrows in edit |

- **Light.** Default key light from the upper left with warm highlights and cool shadows. The disease beat uses overcast, desaturated light. The gate opening is a pale cold dawn with long blue shadows. The modern ending is bright, clean daylight.
- **Wardrobe.** 1890s working and civic dress: flat caps, slouch hats, suspenders, rolled sleeves, waistcoats, frock coats, bowler hats, shirtwaists with long skirts. No zips, sneakers, plastics or hi-vis vests before the present-day ending.
- **World.** Brick and timber riverfront, swing bridges, horse carts, steam shovels and derricks, rock cuts with layered limestone. St. Louis riverfront with steamboats. Present day: concrete canal walls and simple barrier equipment sheds with no readable signs.
- **Tone rules.** No forced smiles in the epidemic beat. The engineer's smile is quiet and confident, not smug. The St. Louis outrage is comic, never hateful.

**Canonical style block (DVE-INK-01)**, pasted in full into every prompt below:

> Original hand-drawn premium 2D editorial cartoon illustration for an animated documentary/SaaS explainer. Bold variable-weight near-black ink contours, smooth organic rounded shapes, clear silhouettes, expressive simplified forms, rich saturated colour blocks, controlled cel-painted shadow shapes, small purposeful glossy highlights, subtle surface detail, convincing perspective and graphic depth. Clean commercial illustration finish, readable at thumbnail size, with a playful but story-appropriate tone. Render as stylized illustration, never photography or plastic 3D.

## 3. Asset manifest

Status for every asset: **PROPOSED / v01**. Generate it, review it against section 8, then mark it APPROVED and lock it. References follow `[STORY]_[ASSETID]_[VIEW]_[VERSION].png`.

| ID | Category | Role | Identity lock | Wardrobe / material lock | Reference file | Used in |
|---|---|---|---|---|---|---|
| CAST-200 | cast sheet | Chicago cast sheet (generate FIRST; attach it to every character below) | Two rows, same scale, feet visible, no labels: engineer, alderman, young digger, old digger, St. Louis citizen / lawyer, gate operator, mother, biologist. | - | `CHI_CAST200_FRONT_v01.png` | - |
| CHAR-201 | human | Chief engineer (fictional stand-in) | Tall lean silhouette; elongated rounded head; fair skin; neat chestnut side-part; prominent curled moustache; E02 round-open eyes, alert and dark. | Dark teal waistcoat over rolled-sleeve cream shirt, brown trousers, leather shoes, brass pocket-watch chain; signature prop: rolled engineering plan. | `CHI_CHAR201_FRONT_v02.png` | CHI-S05, CHI-S06, CHI-S07, CHI-S09, CHI-S23 |
| CHAR-202 | human | Sarcastic alderman | Stocky round body, short legs; pear-shaped head; ruddy fair skin; bushy grey mutton-chop sideburns, bald crown; E03 narrow half-lidded eyes; one eyebrow permanently cocked. | Brown bowler hat, mustard-and-brown checked waistcoat, dark frock coat, gold watch fob, black boots. | `CHI_CHAR202_FRONT_v02.png` | CHI-S05, CHI-S07, CHI-S08 |
| CHAR-203 | human | Canal digger, young labourer | Young adult, broad shoulders, square jaw; soft-square head; fair freckled skin; short red-brown hair under cap; E02 eyes; gap-toothed grin when happy. | Grey flat cap, collarless off-white work shirt with rolled sleeves, brown suspenders, patched dark trousers, scuffed work boots; shovel. | `CHI_CHAR203_FRONT_v02.png` | CHI-S12, CHI-S18 |
| CHAR-204 | human | Canal digger, veteran labourer | Older adult, short wiry body, slight stoop; long oval head; weathered fair skin with wrinkles; full grey beard; E04 soft almond eyes; bushy brows. | Battered brown slouch hat, faded blue work shirt, leather vest, canvas trousers, heavy boots; pickaxe. | `CHI_CHAR204_FRONT_v02.png` | CHI-S12 |
| CHAR-205 | human | St. Louis citizen (outraged, and the tiny man with the cup) | Short round body; round head; fair skin; bald with a ring of dark hair; E06 small round wire spectacles; thick dark moustache; very expressive brows. | Brown three-piece suit slightly too small, white collar, red bow tie, straw boater hat; signature prop: tin drinking cup. | `CHI_CHAR205_FRONT_v02.png` | CHI-S15, CHI-S17 |
| CHAR-206 | human | Missouri lawyer | Tall very thin body; long narrow head; pale fair skin; slick black centre-parted hair; E03 narrow eyes; pointed nose; pince-nez on a ribbon. | Black frock coat, grey striped trousers, high white collar, black cravat; leather document case and a sheaf of papers. | `CHI_CHAR206_FRONT_v02.png` | CHI-S16, CHI-S18 |
| CHAR-207 | human | Gate operator | Young adult, compact sturdy body; round head; fair skin with rosy cold cheeks; curly blond hair poking from knit cap; E02 eyes; visible breath in cold scenes. | Dark navy wool knit cap, thick brown wool coat buttoned up, red wool scarf, grey mittens, heavy boots. | `CHI_CHAR207_FRONT_v02.png` | CHI-S19 |
| CHAR-208 | human | Worried citizen (mother at the tap) | Young adult woman, slender; oval head; fair skin; dark brown hair in a high bun; E04 soft almond eyes; worried raised inner brows. | High-collared cream shirtwaist, long dark green skirt, grey apron; signature prop: glass of murky water (PROP-204). | `CHI_CHAR208_FRONT_v02.png` | CHI-S03, CHI-S04, CHI-S21 |
| CHAR-209 | human | Present-day fisheries biologist | Adult woman in her thirties, East Asian American; athletic build; soft-square head; short black bob; E06 rectangular dark glasses; calm wry smile. | Olive field jacket, orange chest waders, grey knit beanie; holds a tablet-free clipboard. Present-day only. | `CHI_CHAR209_FRONT_v02.png` | CHI-S26 |
| CRT-201 | creature | Invasive carp (bighead/silver carp) | Silver-grey deep-bodied carp; low-set eyes below the mouth line (silver carp trait); large upturned mouth; small scales in selected clusters; determined brow line. | - | `CHI_CRT201_FRONT_v02.png` | CHI-S26, CHI-S27 |
| CHAR-210 | human | Laughing council members (crowd, 4 distinct men) | Four different 1890s councilmen side by side: thin with spectacles, tall with a beard, short round with a top hat, young with a moustache; all laughing. | - | `CHI_CHAR210_FRONT_v01.png` | CHI-S08 |
| CHAR-211 | human | Judge (courtroom, c. 1900) | Elderly judge; long white beard; bushy white brows; black robe; wooden gavel; weary sceptical look. | - | `CHI_CHAR211_FRONT_v01.png` | CHI-S16, CHI-S18 |
| CHAR-212 | human | Rider carrying the court order (January 1900) | Young messenger on a galloping brown horse; long dark overcoat; flat cap; red scarf flying; bundle of papers tied with red ribbon raised in one hand. | - | `CHI_CHAR212_FRONT_v01.png` | CHI-S19 |
| CHAR-213 | human | Newsboy (1890s) | Boy about twelve; oversized newsboy cap; freckles; gap-toothed shout; canvas paper satchel; waving a folded blank newspaper. | - | `CHI_CHAR213_FRONT_v01.png` | CHI-S13 |
| CHAR-214 | human | St. Louis onlookers (crowd, 3 distinct people) | Three different 1890s St. Louis residents reacting in shock: a woman with a parasol, an elderly man with a cane, a dock worker with rolled sleeves. | - | `CHI_CHAR214_FRONT_v01.png` | CHI-S15 |
| CHAR-215 | human | Chief engineer, winter variant (S19 gate scene) | Same identity as CHAR-201 (head, moustache, hair, eyes) in a long dark overcoat over the teal waistcoat; brown scarf; checking a brass pocket watch. | - | `CHI_CHAR215_FRONT_v01.png` | CHI-S19 |
| LOC-201 | location | Polluted Chicago riverfront, 1890s | Narrow murky olive-brown river bending left; brick warehouses both banks; one iron swing bridge midground; wooden docks; a sewer outfall in the right foreground. | - | `CHI_LOC201_PLATE_v01.png` | CHI-S01, CHI-S02, CHI-S04, CHI-S11, CHI-S21 |
| LOC-202 | location | Lake Michigan shoreline with water intake crib | Wide blue lake to horizon; small round offshore intake crib on the horizon line; river mouth at left with a brown plume spreading into blue. | - | `CHI_LOC202_PLATE_v01.png` | CHI-S03 |
| LOC-203 | location | Canal construction cut, 1890s | Deep straight trench receding to a vanishing point; layered grey limestone walls; mud floor with a narrow blue channel; steam shovel and derrick in the distance; brick city silhouette on horizon. | - | `CHI_LOC203_PLATE_v01.png` | CHI-S12, CHI-S18 |
| LOC-204 | location | City council chamber, 1890s | Wood-panelled chamber; curved rows of desks facing a raised dais; tall arched windows on the left; brass gas chandeliers; a large blank easel at front centre. | - | `CHI_LOC204_PLATE_v01.png` | CHI-S05, CHI-S06, CHI-S07, CHI-S08, CHI-S09 |
| LOC-205 | location | St. Louis riverfront on the Mississippi, 1890s | Wide brown Mississippi; cobblestone levee sloping to the water; two white paddle steamboats with tall twin stacks; brick warehouse row; long arched steel bridge in the far distance. | - | `CHI_LOC205_PLATE_v01.png` | CHI-S15 |
| LOC-206 | location | Courtroom, c. 1900 | Marble columns; tall bench in dark wood; red drapes; a long counsel table at front; high windows with dusty light shafts. | - | `CHI_LOC206_PLATE_v01.png` | CHI-S16 |
| LOC-207 | location | Canal control gate at dawn, January 1900 | Massive timber-and-iron sluice gate across the channel; a large iron hand-wheel on a walkway at left; snow on banks; thin ice at edges; pale pink-blue dawn sky. | - | `CHI_LOC207_PLATE_v01.png` | CHI-S19, CHI-S20 |
| LOC-208 | location | Present-day canal with electric barrier | Straight concrete-walled modern canal; small grey equipment buildings on one bank; a line of low steel posts and cables across the channel; clean blue water; green trees; bright daylight. | - | `CHI_LOC208_PLATE_v01.png` | CHI-S25, CHI-S26, CHI-S27 |
| PROP-208 | prop | Pancake-flat city (visual gag for S10) | Miniature 1890s Chicago (brick blocks, grain elevators, river, tiny bridges) sitting dead level on a giant golden pancake on a white plate, butter pat, low side view. | - | `CHI_PROP208_PLATE_v01.png` | CHI-S10 |
| DIAG-203 | diagram | Route map - Chicago to St. Louis (S14) | Parchment map of Illinois; Lake Michigan top right; one river line from Chicago southwest to the Mississippi on the western border; brick-city icons at Chicago and St. Louis; no labels. | - | `CHI_DIAG203_DIAG_v01.png` | CHI-S14 |
| PROP-201 | prop | Engineering plan (rolled and unrolled) | Cream paper with blue-ink map lines: a lake on the right, a long straight canal line heading left; paper curls at the ends; no words. | - | `CHI_PROP201_FRONT_v01.png` | CHI-S05, CHI-S06 |
| PROP-203 | prop | 1890s newspaper (blank) | Folded broadsheet; masthead area and columns left blank grey bars; one large blank framed panel for a cartoon. | - | `CHI_PROP203_FRONT_v01.png` | CHI-S13, CHI-S17 |
| PROP-204 | prop | Glass of murky water / glass of clean water | Simple cylindrical period glass tumbler; two variants: cloudy olive-brown water with floating specks, and clear blue-tinted water with a highlight. | - | `CHI_PROP204_FRONT_v01.png` | CHI-S03, CHI-S21 |
| PROP-205 | prop | Court order papers | A short stack of cream legal papers tied with red ribbon; a blank red wax seal; no text. | - | `CHI_PROP205_FRONT_v01.png` | CHI-S16, CHI-S18, CHI-S19 |
| PROP-206 | prop | The stick / twig (recurring) | Short forked brown twig with one small green leaf; optional two tiny dot eyes for close-ups; floats flat. | - | `CHI_PROP206_FRONT_v01.png` | CHI-S01, CHI-S11, CHI-S20 |
| PROP-207 | prop | Shovels, picks and wheelbarrow set | Period steel shovel, pickaxe, wooden wheelbarrow with iron wheel; worn wood handles. | - | `CHI_PROP207_FRONT_v01.png` | CHI-S12, CHI-S18 |
| CART-201 | in-world cartoon | Newspaper cartoon - man pushing a river uphill with a broom | Cream newsprint panel; a tiny man in a bowler hat sweeping a wavy ribbon of river up a steep hill; exaggerated effort lines. | - | `CHI_CART201_FRONT_v01.png` | CHI-S13 |
| CART-202 | in-world cartoon | Newspaper cartoon - giant faucet over tiny St. Louis man | Huge brass faucet at top left pouring a murky stream; tiny CHAR-205 at bottom right holding up his tin cup; blank plate on the faucet for an edited-in label. | - | `CHI_CART202_FRONT_v01.png` | CHI-S17 |
| DIAG-201 | diagram | Gravity cross-section - lake, divide, canal, Mississippi | Side cross-section; lake at right; a tiny bump of land (the divide); a canal cut through the bump lower than the lake surface; long gentle slope down to the left toward a river; blue water layers; brown earth. | - | `CHI_DIAG201_DIAG_v01.png` | CHI-S22, CHI-S23 |
| DIAG-202 | diagram | Bathtub drain analogy | Clawfoot bathtub cutaway; blue water swirling into a plug hole; a pulled chain plug lying beside. | - | `CHI_DIAG202_DIAG_v01.png` | CHI-S24 |
| FX-201 | effect | Water flow streaks and ripples | Graphic white-and-light-blue flow streaks and concentric ripples, isolated. | - | `CHI_FX201_FRONT_v01.png` | CHI-S01, CHI-S02, CHI-S20, CHI-S21, CHI-S23, CHI-S25, CHI-S27 |
| FX-202 | effect | Electric pulse in water | Soft cyan-white zig-zag pulses with small bubbles, contained low in the water; friendly not violent. | - | `CHI_FX202_FRONT_v01.png` | CHI-S26 |

## 4. Gemini-ready asset prompts

Generate these first, in this order: characters, then locations, then props, diagrams and effects. Each prompt is complete by itself. For characters, approve the full-body front plate first, then ask for turnarounds and expressions while attaching that approved image.

#### CAST-200 · Chicago cast sheet (generate FIRST; attach it to every character below)

```text
Create an original character line-up sheet of nine distinct cartoon characters standing in two neat rows at the same scale, full bodies with feet visible, plain pale cream background, no name labels or text. Top row: (1) a tall lean 1890s civil engineer with a big curled handlebar moustache, chestnut side-part, dark teal waistcoat, rolled cream shirt sleeves and a rolled plan; (2) a very stocky bald alderman with grey mutton-chops, brown bowler hat, mustard checked waistcoat over a big belly and brown frock coat; (3) a young broad-shouldered red-haired canal labourer with freckles, grey flat cap, suspenders and a shovel; (4) a wiry old labourer with a bushy grey beard, slouch hat, leather vest and a pickaxe on his shoulder; (5) a short round bald St. Louis man with round spectacles, a bushy moustache, red bow tie, straw boater and a tin cup, shouting. Bottom row: (6) a very tall thin lawyer with slick black hair, pince-nez, black frock coat and a leather case; (7) a young curly-blond gate operator with rosy cheeks, navy knit cap, brown wool coat, red scarf and grey mittens; (8) a slender young mother with a dark brown bun, cream shirtwaist, long green skirt and grey apron holding a glass of murky water; (9) a present-day East Asian American biologist with a black bob, rectangular glasses, grey beanie, olive jacket and orange waders. Every character clearly different in height, build, head shape and colours. Wide 16:9 sheet. Character design language of the studio cast sheet: thick bold black marker-like outer contour with thinner interior lines, bright saturated flat colours with one crisp cel-shadow tone, clean white glossy highlight streaks on hair, hat brims, eyes and shoes, small rosy blush marks on the cheeks, a slightly oversized expressive head (about one quarter of body height), large readable eyes and bold eyebrows, chunky hands and oversized footwear, a strong recognisable silhouette and playful exaggerated proportions, personality readable from pose and expression alone. If a cast sheet image is attached, match that character's design, outline weight and colouring exactly. Original hand-drawn premium 2D editorial cartoon illustration for an animated documentary/SaaS explainer. Bold variable-weight near-black ink contours, smooth organic rounded shapes, clear silhouettes, expressive simplified forms, rich saturated colour blocks, controlled cel-painted shadow shapes, small purposeful glossy highlights, subtle surface detail, convincing perspective and graphic depth. Clean commercial illustration finish, readable at thumbnail size, with a playful but story-appropriate tone. Render as stylized illustration, never photography or plastic 3D. No text, lettering, numbers, logos or watermark; no modern anachronisms; no cropped limbs, duplicated anatomy, extra fingers, incoherent perspective or excessive texture.
```

#### CHAR-201 · Chief engineer (fictional stand-in)

*Calm, optimistic problem-solver; the story's quiet hero.*

```text
Create a single full-body original cartoon character: a civil engineer in Chicago around 1895, adult in his forties, tall lean figure about five heads tall with a long torso and long legs, elongated rounded head, fair skin, neat glossy chestnut side-parted hair, a big curled handlebar moustache, round open eyes with white sclera and small dark pupils, confident arched eyebrows, a quietly confident closed-mouth smile. He wears a dark teal waistcoat over a rolled-sleeve cream shirt, brown wool trousers, oversized polished brown leather shoes and a brass pocket-watch chain. A rolled cream engineering plan tucked under one arm, the other hand on his hip. Key colour background: solid cobalt blue. Single character only, full body from head to both feet, relaxed natural standing pose, front three-quarter view, generous empty margin on all sides, flat even solid background in the stated key colour with no floor, shadow-free background, so it can be keyed out. Character design language of the studio cast sheet: thick bold black marker-like outer contour with thinner interior lines, bright saturated flat colours with one crisp cel-shadow tone, clean white glossy highlight streaks on hair, hat brims, eyes and shoes, small rosy blush marks on the cheeks, a slightly oversized expressive head (about one quarter of body height), large readable eyes and bold eyebrows, chunky hands and oversized footwear, a strong recognisable silhouette and playful exaggerated proportions, personality readable from pose and expression alone. If a cast sheet image is attached, match that character's design, outline weight and colouring exactly. Original hand-drawn premium 2D editorial cartoon illustration for an animated documentary/SaaS explainer. Bold variable-weight near-black ink contours, smooth organic rounded shapes, clear silhouettes, expressive simplified forms, rich saturated colour blocks, controlled cel-painted shadow shapes, small purposeful glossy highlights, subtle surface detail, convincing perspective and graphic depth. Clean commercial illustration finish, readable at thumbnail size, with a playful but story-appropriate tone. Render as stylized illustration, never photography or plastic 3D. No text, lettering, numbers, logos or watermark; no modern anachronisms; no cropped limbs, duplicated anatomy, extra fingers, incoherent perspective or excessive texture.
```

#### CHAR-202 · Sarcastic alderman

*Comic sceptic who delivers the 'teach the lake to dance' line.*

```text
Create a single full-body original cartoon character: a Chicago city alderman around 1895, older adult in his late fifties, very stocky round body about three and a half heads tall with short legs and a big round belly, pear-shaped head, ruddy fair skin with a red nose, bushy grey mutton-chop sideburns and a bald crown, narrow half-lidded sceptical eyes with readable pupils, one bushy eyebrow cocked high, a lopsided smirk. He wears a brown bowler hat with a glossy highlight, a mustard-and-brown checked waistcoat straining over his belly, a dark brown frock coat, a gold watch chain and chunky black boots. Thumbs hooked in his waistcoat pockets, leaning back smugly. Key colour background: solid leaf green. Single character only, full body from head to both feet, relaxed natural standing pose, front three-quarter view, generous empty margin on all sides, flat even solid background in the stated key colour with no floor, shadow-free background, so it can be keyed out. Character design language of the studio cast sheet: thick bold black marker-like outer contour with thinner interior lines, bright saturated flat colours with one crisp cel-shadow tone, clean white glossy highlight streaks on hair, hat brims, eyes and shoes, small rosy blush marks on the cheeks, a slightly oversized expressive head (about one quarter of body height), large readable eyes and bold eyebrows, chunky hands and oversized footwear, a strong recognisable silhouette and playful exaggerated proportions, personality readable from pose and expression alone. If a cast sheet image is attached, match that character's design, outline weight and colouring exactly. Original hand-drawn premium 2D editorial cartoon illustration for an animated documentary/SaaS explainer. Bold variable-weight near-black ink contours, smooth organic rounded shapes, clear silhouettes, expressive simplified forms, rich saturated colour blocks, controlled cel-painted shadow shapes, small purposeful glossy highlights, subtle surface detail, convincing perspective and graphic depth. Clean commercial illustration finish, readable at thumbnail size, with a playful but story-appropriate tone. Render as stylized illustration, never photography or plastic 3D. No text, lettering, numbers, logos or watermark; no modern anachronisms; no cropped limbs, duplicated anatomy, extra fingers, incoherent perspective or excessive texture.
```

#### CHAR-203 · Canal digger, young labourer

*Energetic foreground worker for the digging montage.*

```text
Create a single full-body original cartoon character: a young canal labourer near Chicago in the 1890s, early twenties, broad V-shaped shoulders and a narrow waist, about four and a half heads tall, soft-square head with a square jaw, fair freckled skin, short red-brown hair under a grey flat cap, round open eyes, a big determined grin with a small tooth gap. He wears a collarless off-white work shirt with rolled sleeves, brown suspenders, patched dark trousers with muddy knees and big scuffed work boots. He holds ONE long-handled steel shovel with both hands and nothing else. Key colour background: solid hot pink. Single character only, full body from head to both feet, relaxed natural standing pose, front three-quarter view, generous empty margin on all sides, flat even solid background in the stated key colour with no floor, shadow-free background, so it can be keyed out. Character design language of the studio cast sheet: thick bold black marker-like outer contour with thinner interior lines, bright saturated flat colours with one crisp cel-shadow tone, clean white glossy highlight streaks on hair, hat brims, eyes and shoes, small rosy blush marks on the cheeks, a slightly oversized expressive head (about one quarter of body height), large readable eyes and bold eyebrows, chunky hands and oversized footwear, a strong recognisable silhouette and playful exaggerated proportions, personality readable from pose and expression alone. If a cast sheet image is attached, match that character's design, outline weight and colouring exactly. Original hand-drawn premium 2D editorial cartoon illustration for an animated documentary/SaaS explainer. Bold variable-weight near-black ink contours, smooth organic rounded shapes, clear silhouettes, expressive simplified forms, rich saturated colour blocks, controlled cel-painted shadow shapes, small purposeful glossy highlights, subtle surface detail, convincing perspective and graphic depth. Clean commercial illustration finish, readable at thumbnail size, with a playful but story-appropriate tone. Render as stylized illustration, never photography or plastic 3D. No text, lettering, numbers, logos or watermark; no modern anachronisms; no cropped limbs, duplicated anatomy, extra fingers, incoherent perspective or excessive texture.
```

#### CHAR-204 · Canal digger, veteran labourer

*Wiry older worker; contrast silhouette to CHAR-203.*

```text
Create a single full-body original cartoon character: a veteran canal labourer near Chicago in the 1890s, older adult around sixty, short wiry body about four heads tall with a slight stoop, long oval head, weathered fair skin with crow's-feet, a full bushy grey beard, gentle almond-shaped eyes under thick grey brows, a dry knowing half-smile. He wears a battered brown slouch hat, a faded blue work shirt with rolled sleeves, a worn leather vest, canvas trousers and heavy oversized boots. A pickaxe rests on one shoulder. Key colour background: solid violet. Single character only, full body from head to both feet, relaxed natural standing pose, front three-quarter view, generous empty margin on all sides, flat even solid background in the stated key colour with no floor, shadow-free background, so it can be keyed out. Character design language of the studio cast sheet: thick bold black marker-like outer contour with thinner interior lines, bright saturated flat colours with one crisp cel-shadow tone, clean white glossy highlight streaks on hair, hat brims, eyes and shoes, small rosy blush marks on the cheeks, a slightly oversized expressive head (about one quarter of body height), large readable eyes and bold eyebrows, chunky hands and oversized footwear, a strong recognisable silhouette and playful exaggerated proportions, personality readable from pose and expression alone. If a cast sheet image is attached, match that character's design, outline weight and colouring exactly. Original hand-drawn premium 2D editorial cartoon illustration for an animated documentary/SaaS explainer. Bold variable-weight near-black ink contours, smooth organic rounded shapes, clear silhouettes, expressive simplified forms, rich saturated colour blocks, controlled cel-painted shadow shapes, small purposeful glossy highlights, subtle surface detail, convincing perspective and graphic depth. Clean commercial illustration finish, readable at thumbnail size, with a playful but story-appropriate tone. Render as stylized illustration, never photography or plastic 3D. No text, lettering, numbers, logos or watermark; no modern anachronisms; no cropped limbs, duplicated anatomy, extra fingers, incoherent perspective or excessive texture.
```

#### CHAR-205 · St. Louis citizen (outraged, and the tiny man with the cup)

*Comic everyman of St. Louis; appears in person and inside the faucet cartoon.*

```text
Create a single full-body original cartoon character: an ordinary St. Louis citizen in the 1890s, middle-aged, short and very round, about three heads tall, round head, fair skin with flushed red cheeks, bald with a small ring of dark hair, small round wire spectacles with the eyes clearly visible, a thick bushy dark moustache, furious slanted eyebrows and a wide open-mouthed shout. He wears a slightly too-small brown three-piece suit, a white collar, a red bow tie, a straw boater hat with a dark band and oversized brown shoes. He holds a small plain tin drinking cup with no face on it. Key colour background: solid cyan. Single character only, full body from head to both feet, relaxed natural standing pose, front three-quarter view, generous empty margin on all sides, flat even solid background in the stated key colour with no floor, shadow-free background, so it can be keyed out. Character design language of the studio cast sheet: thick bold black marker-like outer contour with thinner interior lines, bright saturated flat colours with one crisp cel-shadow tone, clean white glossy highlight streaks on hair, hat brims, eyes and shoes, small rosy blush marks on the cheeks, a slightly oversized expressive head (about one quarter of body height), large readable eyes and bold eyebrows, chunky hands and oversized footwear, a strong recognisable silhouette and playful exaggerated proportions, personality readable from pose and expression alone. If a cast sheet image is attached, match that character's design, outline weight and colouring exactly. Original hand-drawn premium 2D editorial cartoon illustration for an animated documentary/SaaS explainer. Bold variable-weight near-black ink contours, smooth organic rounded shapes, clear silhouettes, expressive simplified forms, rich saturated colour blocks, controlled cel-painted shadow shapes, small purposeful glossy highlights, subtle surface detail, convincing perspective and graphic depth. Clean commercial illustration finish, readable at thumbnail size, with a playful but story-appropriate tone. Render as stylized illustration, never photography or plastic 3D. No text, lettering, numbers, logos or watermark; no modern anachronisms; no cropped limbs, duplicated anatomy, extra fingers, incoherent perspective or excessive texture.
```

#### CHAR-206 · Missouri lawyer

*Rushes to court; brisk, theatrical.*

```text
Create a single full-body original cartoon character: a Missouri lawyer around 1899, adult in his forties, very tall and thin, about six heads tall with long spindly legs, long narrow head, pale fair skin, slick glossy black centre-parted hair, narrow determined eyes, a sharp pointed nose, pince-nez glasses on a black ribbon, a tight serious mouth. He wears a black frock coat, grey pinstripe trousers, a high white collar and a black cravat, and long pointed black shoes. He clutches a brown leather document case under one arm and a sheaf of blank papers in the other hand, mid-stride as if hurrying. Key colour background: solid sun yellow. Single character only, full body from head to both feet, relaxed natural standing pose, front three-quarter view, generous empty margin on all sides, flat even solid background in the stated key colour with no floor, shadow-free background, so it can be keyed out. Character design language of the studio cast sheet: thick bold black marker-like outer contour with thinner interior lines, bright saturated flat colours with one crisp cel-shadow tone, clean white glossy highlight streaks on hair, hat brims, eyes and shoes, small rosy blush marks on the cheeks, a slightly oversized expressive head (about one quarter of body height), large readable eyes and bold eyebrows, chunky hands and oversized footwear, a strong recognisable silhouette and playful exaggerated proportions, personality readable from pose and expression alone. If a cast sheet image is attached, match that character's design, outline weight and colouring exactly. Original hand-drawn premium 2D editorial cartoon illustration for an animated documentary/SaaS explainer. Bold variable-weight near-black ink contours, smooth organic rounded shapes, clear silhouettes, expressive simplified forms, rich saturated colour blocks, controlled cel-painted shadow shapes, small purposeful glossy highlights, subtle surface detail, convincing perspective and graphic depth. Clean commercial illustration finish, readable at thumbnail size, with a playful but story-appropriate tone. Render as stylized illustration, never photography or plastic 3D. No text, lettering, numbers, logos or watermark; no modern anachronisms; no cropped limbs, duplicated anatomy, extra fingers, incoherent perspective or excessive texture.
```

#### CHAR-207 · Gate operator

*Lifts the last gate on a cold January morning.*

```text
Create a single full-body original cartoon character: a young canal gate operator in Illinois in January 1900, early twenties, compact sturdy body about four heads tall, round head, fair skin with very rosy cold cheeks and a red nose, curly blond hair poking from under a dark navy wool knit cap, round open eyes, a focused bitten-lip expression. He wears a thick buttoned-up brown wool coat, a long red wool scarf, chunky grey mittens and heavy boots. Both hands raised in front of him as if gripping a big iron wheel. Key colour background: solid hot pink. Single character only, full body from head to both feet, relaxed natural standing pose, front three-quarter view, generous empty margin on all sides, flat even solid background in the stated key colour with no floor, shadow-free background, so it can be keyed out. Character design language of the studio cast sheet: thick bold black marker-like outer contour with thinner interior lines, bright saturated flat colours with one crisp cel-shadow tone, clean white glossy highlight streaks on hair, hat brims, eyes and shoes, small rosy blush marks on the cheeks, a slightly oversized expressive head (about one quarter of body height), large readable eyes and bold eyebrows, chunky hands and oversized footwear, a strong recognisable silhouette and playful exaggerated proportions, personality readable from pose and expression alone. If a cast sheet image is attached, match that character's design, outline weight and colouring exactly. Original hand-drawn premium 2D editorial cartoon illustration for an animated documentary/SaaS explainer. Bold variable-weight near-black ink contours, smooth organic rounded shapes, clear silhouettes, expressive simplified forms, rich saturated colour blocks, controlled cel-painted shadow shapes, small purposeful glossy highlights, subtle surface detail, convincing perspective and graphic depth. Clean commercial illustration finish, readable at thumbnail size, with a playful but story-appropriate tone. Render as stylized illustration, never photography or plastic 3D. No text, lettering, numbers, logos or watermark; no modern anachronisms; no cropped limbs, duplicated anatomy, extra fingers, incoherent perspective or excessive texture.
```

#### CHAR-208 · Worried citizen (mother at the tap)

*Grounds the epidemic beat in one human face; never shown ill.*

```text
Create a single full-body original cartoon character: a young working-class mother in Chicago in the 1890s, late twenties, slender, about five heads tall, oval head, fair skin with soft rosy cheeks, glossy dark brown hair in a high bun, soft almond-shaped eyes with worried raised inner brows, a small uncertain mouth. She wears a high-collared cream shirtwaist with puffed sleeves, a long dark green skirt to the ankles, a grey apron and small black boots. She holds up a drinking glass of cloudy brownish water, inspecting it. Serious, non-comic mood. Key colour background: solid cobalt blue. Single character only, full body from head to both feet, relaxed natural standing pose, front three-quarter view, generous empty margin on all sides, flat even solid background in the stated key colour with no floor, shadow-free background, so it can be keyed out. Character design language of the studio cast sheet: thick bold black marker-like outer contour with thinner interior lines, bright saturated flat colours with one crisp cel-shadow tone, clean white glossy highlight streaks on hair, hat brims, eyes and shoes, small rosy blush marks on the cheeks, a slightly oversized expressive head (about one quarter of body height), large readable eyes and bold eyebrows, chunky hands and oversized footwear, a strong recognisable silhouette and playful exaggerated proportions, personality readable from pose and expression alone. If a cast sheet image is attached, match that character's design, outline weight and colouring exactly. Original hand-drawn premium 2D editorial cartoon illustration for an animated documentary/SaaS explainer. Bold variable-weight near-black ink contours, smooth organic rounded shapes, clear silhouettes, expressive simplified forms, rich saturated colour blocks, controlled cel-painted shadow shapes, small purposeful glossy highlights, subtle surface detail, convincing perspective and graphic depth. Clean commercial illustration finish, readable at thumbnail size, with a playful but story-appropriate tone. Render as stylized illustration, never photography or plastic 3D. No text, lettering, numbers, logos or watermark; no modern anachronisms; no cropped limbs, duplicated anatomy, extra fingers, incoherent perspective or excessive texture.
```

#### CHAR-209 · Present-day fisheries biologist

*Modern bookend at the electric barrier.*

```text
Create a single full-body original cartoon character: a present-day fisheries biologist on a canal in Illinois, East Asian American woman in her thirties, athletic build about five heads tall, soft-square head, short glossy black bob haircut, rectangular dark-framed glasses with her eyes clearly visible, a calm wry smile. She wears an olive field jacket, bright orange chest waders with suspenders and big rubber boots, and a grey knit beanie, and holds a plain clipboard. Contemporary outdoor workwear with no logos. Key colour background: solid violet. Single character only, full body from head to both feet, relaxed natural standing pose, front three-quarter view, generous empty margin on all sides, flat even solid background in the stated key colour with no floor, shadow-free background, so it can be keyed out. Character design language of the studio cast sheet: thick bold black marker-like outer contour with thinner interior lines, bright saturated flat colours with one crisp cel-shadow tone, clean white glossy highlight streaks on hair, hat brims, eyes and shoes, small rosy blush marks on the cheeks, a slightly oversized expressive head (about one quarter of body height), large readable eyes and bold eyebrows, chunky hands and oversized footwear, a strong recognisable silhouette and playful exaggerated proportions, personality readable from pose and expression alone. If a cast sheet image is attached, match that character's design, outline weight and colouring exactly. Original hand-drawn premium 2D editorial cartoon illustration for an animated documentary/SaaS explainer. Bold variable-weight near-black ink contours, smooth organic rounded shapes, clear silhouettes, expressive simplified forms, rich saturated colour blocks, controlled cel-painted shadow shapes, small purposeful glossy highlights, subtle surface detail, convincing perspective and graphic depth. Clean commercial illustration finish, readable at thumbnail size, with a playful but story-appropriate tone. Render as stylized illustration, never photography or plastic 3D. No text, lettering, numbers, logos or watermark; no modern anachronisms; no cropped limbs, duplicated anatomy, extra fingers, incoherent perspective or excessive texture.
```

#### CRT-201 · Invasive carp (bighead/silver carp)

*The twist antagonists; slightly comic, determined swimmers.*

```text
Original cartoon silver carp fish: a deep-bodied silver-grey fish with a pale belly and glossy highlight streaks, its eyes set LOW on the head, below the line of the mouth, a large upturned mouth, small scales shown only in a few selected clusters, translucent grey fins. Full-body side three-quarter view swimming with a comically determined frown. Thick bold black outline, bright clean colours, recognisable species anatomy. Key colour background: solid hot pink. Single isolated object, entire object visible with margin on all sides, flat solid background in the stated key colour, no ground shadow, no other objects. Original hand-drawn premium 2D editorial cartoon illustration for an animated documentary/SaaS explainer. Bold variable-weight near-black ink contours, smooth organic rounded shapes, clear silhouettes, expressive simplified forms, rich saturated colour blocks, controlled cel-painted shadow shapes, small purposeful glossy highlights, subtle surface detail, convincing perspective and graphic depth. Clean commercial illustration finish, readable at thumbnail size, with a playful but story-appropriate tone. Render as stylized illustration, never photography or plastic 3D. No text, lettering, numbers, logos or watermark; no modern anachronisms; no cropped limbs, duplicated anatomy, extra fingers, incoherent perspective or excessive texture.
```

#### CHAR-210 · Laughing council members (crowd, 4 distinct men)

```text
Create a group of four distinct original cartoon Chicago city councilmen around 1895 standing side by side and all laughing heartily: a thin older man with spectacles and a grey goatee in a grey suit; a tall man with a full brown beard in a navy frock coat; a short round man in a black top hat and plum waistcoat slapping his knee; a young man with a waxed moustache in a tan suit holding his belly. Different heights, builds, head shapes and colours, full bodies with feet visible, no text. Key colour background: solid cyan. Single character only, full body from head to both feet, relaxed natural standing pose, front three-quarter view, generous empty margin on all sides, flat even solid background in the stated key colour with no floor, shadow-free background, so it can be keyed out. Character design language of the studio cast sheet: thick bold black marker-like outer contour with thinner interior lines, bright saturated flat colours with one crisp cel-shadow tone, clean white glossy highlight streaks on hair, hat brims, eyes and shoes, small rosy blush marks on the cheeks, a slightly oversized expressive head (about one quarter of body height), large readable eyes and bold eyebrows, chunky hands and oversized footwear, a strong recognisable silhouette and playful exaggerated proportions, personality readable from pose and expression alone. If a cast sheet image is attached, match that character's design, outline weight and colouring exactly. Original hand-drawn premium 2D editorial cartoon illustration for an animated documentary/SaaS explainer. Bold variable-weight near-black ink contours, smooth organic rounded shapes, clear silhouettes, expressive simplified forms, rich saturated colour blocks, controlled cel-painted shadow shapes, small purposeful glossy highlights, subtle surface detail, convincing perspective and graphic depth. Clean commercial illustration finish, readable at thumbnail size, with a playful but story-appropriate tone. Render as stylized illustration, never photography or plastic 3D. No text, lettering, numbers, logos or watermark; no modern anachronisms; no cropped limbs, duplicated anatomy, extra fingers, incoherent perspective or excessive texture.
```

#### CHAR-211 · Judge (courtroom, c. 1900)

```text
Create a single full-body original cartoon judge around 1900, elderly man about four heads tall, long rectangular head, fair wrinkled skin, a long flowing white beard and bushy white eyebrows, small round spectacles low on his nose, half-lidded weary sceptical eyes. He wears a plain black judicial robe and black shoes and holds a wooden gavel. Standing, slightly hunched. Key colour background: solid leaf green. Single character only, full body from head to both feet, relaxed natural standing pose, front three-quarter view, generous empty margin on all sides, flat even solid background in the stated key colour with no floor, shadow-free background, so it can be keyed out. Character design language of the studio cast sheet: thick bold black marker-like outer contour with thinner interior lines, bright saturated flat colours with one crisp cel-shadow tone, clean white glossy highlight streaks on hair, hat brims, eyes and shoes, small rosy blush marks on the cheeks, a slightly oversized expressive head (about one quarter of body height), large readable eyes and bold eyebrows, chunky hands and oversized footwear, a strong recognisable silhouette and playful exaggerated proportions, personality readable from pose and expression alone. If a cast sheet image is attached, match that character's design, outline weight and colouring exactly. Original hand-drawn premium 2D editorial cartoon illustration for an animated documentary/SaaS explainer. Bold variable-weight near-black ink contours, smooth organic rounded shapes, clear silhouettes, expressive simplified forms, rich saturated colour blocks, controlled cel-painted shadow shapes, small purposeful glossy highlights, subtle surface detail, convincing perspective and graphic depth. Clean commercial illustration finish, readable at thumbnail size, with a playful but story-appropriate tone. Render as stylized illustration, never photography or plastic 3D. No text, lettering, numbers, logos or watermark; no modern anachronisms; no cropped limbs, duplicated anatomy, extra fingers, incoherent perspective or excessive texture.
```

#### CHAR-212 · Rider carrying the court order (January 1900)

```text
Create a single original cartoon messenger on horseback in Illinois in January 1900: a young man in a long dark overcoat, flat cap and a red scarf flying behind him, galloping on a sturdy brown horse with a white blaze, holding up a bundle of cream papers tied with a red ribbon, determined face, snow kicking up from the hooves. Full horse and rider visible, side three-quarter view, recognisable horse anatomy. Key colour background: solid hot pink. Single isolated object, entire object visible with margin on all sides, flat solid background in the stated key colour, no ground shadow, no other objects. Character design language of the studio cast sheet: thick bold black marker-like outer contour with thinner interior lines, bright saturated flat colours with one crisp cel-shadow tone, clean white glossy highlight streaks on hair, hat brims, eyes and shoes, small rosy blush marks on the cheeks, a slightly oversized expressive head (about one quarter of body height), large readable eyes and bold eyebrows, chunky hands and oversized footwear, a strong recognisable silhouette and playful exaggerated proportions, personality readable from pose and expression alone. If a cast sheet image is attached, match that character's design, outline weight and colouring exactly. Original hand-drawn premium 2D editorial cartoon illustration for an animated documentary/SaaS explainer. Bold variable-weight near-black ink contours, smooth organic rounded shapes, clear silhouettes, expressive simplified forms, rich saturated colour blocks, controlled cel-painted shadow shapes, small purposeful glossy highlights, subtle surface detail, convincing perspective and graphic depth. Clean commercial illustration finish, readable at thumbnail size, with a playful but story-appropriate tone. Render as stylized illustration, never photography or plastic 3D. No text, lettering, numbers, logos or watermark; no modern anachronisms; no cropped limbs, duplicated anatomy, extra fingers, incoherent perspective or excessive texture.
```

#### CHAR-213 · Newsboy (1890s)

```text
Create a single full-body original cartoon newsboy in the 1890s, a boy about twelve years old, about three and a half heads tall, round head, fair freckled skin, messy ginger hair under an oversized grey newsboy cap, big round eyes, a gap-toothed open-mouthed shout. He wears a too-big brown jacket, a striped shirt, short trousers with patched knees, long socks and scuffed boots, a canvas satchel stuffed with newspapers, and waves one folded newspaper with blank columns and no lettering above his head. Key colour background: solid violet. Single character only, full body from head to both feet, relaxed natural standing pose, front three-quarter view, generous empty margin on all sides, flat even solid background in the stated key colour with no floor, shadow-free background, so it can be keyed out. Character design language of the studio cast sheet: thick bold black marker-like outer contour with thinner interior lines, bright saturated flat colours with one crisp cel-shadow tone, clean white glossy highlight streaks on hair, hat brims, eyes and shoes, small rosy blush marks on the cheeks, a slightly oversized expressive head (about one quarter of body height), large readable eyes and bold eyebrows, chunky hands and oversized footwear, a strong recognisable silhouette and playful exaggerated proportions, personality readable from pose and expression alone. If a cast sheet image is attached, match that character's design, outline weight and colouring exactly. Original hand-drawn premium 2D editorial cartoon illustration for an animated documentary/SaaS explainer. Bold variable-weight near-black ink contours, smooth organic rounded shapes, clear silhouettes, expressive simplified forms, rich saturated colour blocks, controlled cel-painted shadow shapes, small purposeful glossy highlights, subtle surface detail, convincing perspective and graphic depth. Clean commercial illustration finish, readable at thumbnail size, with a playful but story-appropriate tone. Render as stylized illustration, never photography or plastic 3D. No text, lettering, numbers, logos or watermark; no modern anachronisms; no cropped limbs, duplicated anatomy, extra fingers, incoherent perspective or excessive texture.
```

#### CHAR-214 · St. Louis onlookers (crowd, 3 distinct people)

```text
Create a group of three distinct original cartoon St. Louis residents in the 1890s reacting in comic shock side by side: a young woman in a lavender dress and feathered hat clutching a parasol, gasping; an elderly man with white side-whiskers, a top hat and a cane, eyebrows shot up; a burly dock worker with rolled sleeves and a flat cap, jaw dropped. Different heights, builds and colours, full bodies with feet visible, no text. Key colour background: solid sun yellow. Single character only, full body from head to both feet, relaxed natural standing pose, front three-quarter view, generous empty margin on all sides, flat even solid background in the stated key colour with no floor, shadow-free background, so it can be keyed out. Character design language of the studio cast sheet: thick bold black marker-like outer contour with thinner interior lines, bright saturated flat colours with one crisp cel-shadow tone, clean white glossy highlight streaks on hair, hat brims, eyes and shoes, small rosy blush marks on the cheeks, a slightly oversized expressive head (about one quarter of body height), large readable eyes and bold eyebrows, chunky hands and oversized footwear, a strong recognisable silhouette and playful exaggerated proportions, personality readable from pose and expression alone. If a cast sheet image is attached, match that character's design, outline weight and colouring exactly. Original hand-drawn premium 2D editorial cartoon illustration for an animated documentary/SaaS explainer. Bold variable-weight near-black ink contours, smooth organic rounded shapes, clear silhouettes, expressive simplified forms, rich saturated colour blocks, controlled cel-painted shadow shapes, small purposeful glossy highlights, subtle surface detail, convincing perspective and graphic depth. Clean commercial illustration finish, readable at thumbnail size, with a playful but story-appropriate tone. Render as stylized illustration, never photography or plastic 3D. No text, lettering, numbers, logos or watermark; no modern anachronisms; no cropped limbs, duplicated anatomy, extra fingers, incoherent perspective or excessive texture.
```

#### CHAR-215 · Chief engineer, winter variant (S19 gate scene)

```text
Create a single full-body original cartoon character: the same tall lean 1890s civil engineer with an elongated rounded head, glossy chestnut side-parted hair, a big curled handlebar moustache and round open eyes, now dressed for a freezing January dawn in a long dark charcoal overcoat over his dark teal waistcoat, a brown wool scarf, leather gloves and oversized brown shoes, his breath visible, calmly checking an open brass pocket watch. If the approved engineer image is attached, keep his face and proportions identical. Key colour background: solid sun yellow. Single character only, full body from head to both feet, relaxed natural standing pose, front three-quarter view, generous empty margin on all sides, flat even solid background in the stated key colour with no floor, shadow-free background, so it can be keyed out. Character design language of the studio cast sheet: thick bold black marker-like outer contour with thinner interior lines, bright saturated flat colours with one crisp cel-shadow tone, clean white glossy highlight streaks on hair, hat brims, eyes and shoes, small rosy blush marks on the cheeks, a slightly oversized expressive head (about one quarter of body height), large readable eyes and bold eyebrows, chunky hands and oversized footwear, a strong recognisable silhouette and playful exaggerated proportions, personality readable from pose and expression alone. If a cast sheet image is attached, match that character's design, outline weight and colouring exactly. Original hand-drawn premium 2D editorial cartoon illustration for an animated documentary/SaaS explainer. Bold variable-weight near-black ink contours, smooth organic rounded shapes, clear silhouettes, expressive simplified forms, rich saturated colour blocks, controlled cel-painted shadow shapes, small purposeful glossy highlights, subtle surface detail, convincing perspective and graphic depth. Clean commercial illustration finish, readable at thumbnail size, with a playful but story-appropriate tone. Render as stylized illustration, never photography or plastic 3D. No text, lettering, numbers, logos or watermark; no modern anachronisms; no cropped limbs, duplicated anatomy, extra fingers, incoherent perspective or excessive texture.
```

#### LOC-201 · Polluted Chicago riverfront, 1890s

```text
Illustrate the Chicago River downtown in the 1890s: a narrow, sluggish, murky olive-brown river bending away to the left, brick warehouses and grain elevators crowding both banks, one iron swing bridge in the midground, wooden docks with barrels, a stone sewer outfall pouring dark water in the right foreground, faint smoke from chimneys, a hazy grey-blue sky. Slightly grim but readable. Clean background plate with no people, vertical 9:16 portrait composition at the highest resolution available, extra scenery bleed around all edges for camera moves, open midground action space for characters to be composited later. Original hand-drawn premium 2D editorial cartoon illustration for an animated documentary/SaaS explainer. Bold variable-weight near-black ink contours, smooth organic rounded shapes, clear silhouettes, expressive simplified forms, rich saturated colour blocks, controlled cel-painted shadow shapes, small purposeful glossy highlights, subtle surface detail, convincing perspective and graphic depth. Clean commercial illustration finish, readable at thumbnail size, with a playful but story-appropriate tone. Render as stylized illustration, never photography or plastic 3D. No text, lettering, numbers, logos or watermark; no modern anachronisms; no cropped limbs, duplicated anatomy, extra fingers, incoherent perspective or excessive texture.
```

#### LOC-202 · Lake Michigan shoreline with water intake crib

```text
Illustrate the Lake Michigan shoreline at Chicago in the 1890s: a wide blue lake reaching to the horizon, the river mouth at the left pushing a brown plume of murky water into the clean blue, a small round stone water intake crib sitting offshore on the horizon line, a stone breakwater and a few sailboats, gulls, bright sky with soft clouds. Clean background plate with no people, vertical 9:16 portrait composition at the highest resolution available, extra scenery bleed around all edges for camera moves, open midground action space for characters to be composited later. Original hand-drawn premium 2D editorial cartoon illustration for an animated documentary/SaaS explainer. Bold variable-weight near-black ink contours, smooth organic rounded shapes, clear silhouettes, expressive simplified forms, rich saturated colour blocks, controlled cel-painted shadow shapes, small purposeful glossy highlights, subtle surface detail, convincing perspective and graphic depth. Clean commercial illustration finish, readable at thumbnail size, with a playful but story-appropriate tone. Render as stylized illustration, never photography or plastic 3D. No text, lettering, numbers, logos or watermark; no modern anachronisms; no cropped limbs, duplicated anatomy, extra fingers, incoherent perspective or excessive texture.
```

#### LOC-203 · Canal construction cut, 1890s

```text
Wide illustrated historic Chicago canal construction landscape around 1895: a deep straight trench receding to a central vanishing point, layered grey limestone and brown earth cuttings on both walls, a muddy floor with a narrow blue channel, wooden plank ramps, a period steam shovel and a timber derrick in the distance, brick city silhouettes and sparse greenery on the horizon. Oblique camera, warm daylight, clear foreground and midground for separate workers. Clean background plate with no people, vertical 9:16 portrait composition at the highest resolution available, extra scenery bleed around all edges for camera moves, open midground action space for characters to be composited later. Original hand-drawn premium 2D editorial cartoon illustration for an animated documentary/SaaS explainer. Bold variable-weight near-black ink contours, smooth organic rounded shapes, clear silhouettes, expressive simplified forms, rich saturated colour blocks, controlled cel-painted shadow shapes, small purposeful glossy highlights, subtle surface detail, convincing perspective and graphic depth. Clean commercial illustration finish, readable at thumbnail size, with a playful but story-appropriate tone. Render as stylized illustration, never photography or plastic 3D. No text, lettering, numbers, logos or watermark; no modern anachronisms; no cropped limbs, duplicated anatomy, extra fingers, incoherent perspective or excessive texture.
```

#### LOC-204 · City council chamber, 1890s

```text
Illustrate a Chicago city council chamber interior in the 1890s: warm dark wood panelling, curved rows of wooden desks facing a raised dais, tall arched windows on the left letting in afternoon light, brass gas chandeliers, green leather chairs, a large blank easel standing at front centre for a map. Plausible perspective, open floor space in front of the easel for characters, no people. Clean background plate with no people, vertical 9:16 portrait composition at the highest resolution available, extra scenery bleed around all edges for camera moves, open midground action space for characters to be composited later. Original hand-drawn premium 2D editorial cartoon illustration for an animated documentary/SaaS explainer. Bold variable-weight near-black ink contours, smooth organic rounded shapes, clear silhouettes, expressive simplified forms, rich saturated colour blocks, controlled cel-painted shadow shapes, small purposeful glossy highlights, subtle surface detail, convincing perspective and graphic depth. Clean commercial illustration finish, readable at thumbnail size, with a playful but story-appropriate tone. Render as stylized illustration, never photography or plastic 3D. No text, lettering, numbers, logos or watermark; no modern anachronisms; no cropped limbs, duplicated anatomy, extra fingers, incoherent perspective or excessive texture.
```

#### LOC-205 · St. Louis riverfront on the Mississippi, 1890s

```text
Illustrate the St. Louis riverfront on the Mississippi River in the 1890s: a wide brown river, a cobblestone levee sloping down to the water, two white paddle steamboats with tall twin smokestacks, a row of brick warehouses, cotton bales and barrels, a long arched steel bridge far in the distance, sunny afternoon with puffy clouds. Clean background plate with no people, vertical 9:16 portrait composition at the highest resolution available, extra scenery bleed around all edges for camera moves, open midground action space for characters to be composited later. Original hand-drawn premium 2D editorial cartoon illustration for an animated documentary/SaaS explainer. Bold variable-weight near-black ink contours, smooth organic rounded shapes, clear silhouettes, expressive simplified forms, rich saturated colour blocks, controlled cel-painted shadow shapes, small purposeful glossy highlights, subtle surface detail, convincing perspective and graphic depth. Clean commercial illustration finish, readable at thumbnail size, with a playful but story-appropriate tone. Render as stylized illustration, never photography or plastic 3D. No text, lettering, numbers, logos or watermark; no modern anachronisms; no cropped limbs, duplicated anatomy, extra fingers, incoherent perspective or excessive texture.
```

#### LOC-206 · Courtroom, c. 1900

```text
Illustrate a grand American courtroom around 1900: cream marble columns, a tall judges' bench in dark polished wood, deep red drapes, a long counsel table at the front, high windows with dusty shafts of light, brass railings. Dignified, slightly theatrical, no people, no readable text or seals. Clean background plate with no people, vertical 9:16 portrait composition at the highest resolution available, extra scenery bleed around all edges for camera moves, open midground action space for characters to be composited later. Original hand-drawn premium 2D editorial cartoon illustration for an animated documentary/SaaS explainer. Bold variable-weight near-black ink contours, smooth organic rounded shapes, clear silhouettes, expressive simplified forms, rich saturated colour blocks, controlled cel-painted shadow shapes, small purposeful glossy highlights, subtle surface detail, convincing perspective and graphic depth. Clean commercial illustration finish, readable at thumbnail size, with a playful but story-appropriate tone. Render as stylized illustration, never photography or plastic 3D. No text, lettering, numbers, logos or watermark; no modern anachronisms; no cropped limbs, duplicated anatomy, extra fingers, incoherent perspective or excessive texture.
```

#### LOC-207 · Canal control gate at dawn, January 1900

```text
Illustrate a canal control gate near Chicago at dawn in January 1900: a massive timber-and-iron sluice gate spanning a stone-walled channel, a large iron hand-wheel on a wooden walkway at the left, snow on the banks and railings, thin ice at the water's edges, still dark water, pale pink-and-blue cold dawn sky, long blue shadows, bare trees. Quiet, tense, empty. Clean background plate with no people, vertical 9:16 portrait composition at the highest resolution available, extra scenery bleed around all edges for camera moves, open midground action space for characters to be composited later. Original hand-drawn premium 2D editorial cartoon illustration for an animated documentary/SaaS explainer. Bold variable-weight near-black ink contours, smooth organic rounded shapes, clear silhouettes, expressive simplified forms, rich saturated colour blocks, controlled cel-painted shadow shapes, small purposeful glossy highlights, subtle surface detail, convincing perspective and graphic depth. Clean commercial illustration finish, readable at thumbnail size, with a playful but story-appropriate tone. Render as stylized illustration, never photography or plastic 3D. No text, lettering, numbers, logos or watermark; no modern anachronisms; no cropped limbs, duplicated anatomy, extra fingers, incoherent perspective or excessive texture.
```

#### LOC-208 · Present-day canal with electric barrier

```text
Illustrate a present-day straight industrial canal in Illinois: smooth concrete walls, clean blue-green water, a row of small grey equipment buildings on the right bank, a line of low steel posts with cables crossing the channel just below the surface, a barge far in the distance, green trees and bright daylight. No readable signs. Clean background plate with no people, vertical 9:16 portrait composition at the highest resolution available, extra scenery bleed around all edges for camera moves, open midground action space for characters to be composited later. Original hand-drawn premium 2D editorial cartoon illustration for an animated documentary/SaaS explainer. Bold variable-weight near-black ink contours, smooth organic rounded shapes, clear silhouettes, expressive simplified forms, rich saturated colour blocks, controlled cel-painted shadow shapes, small purposeful glossy highlights, subtle surface detail, convincing perspective and graphic depth. Clean commercial illustration finish, readable at thumbnail size, with a playful but story-appropriate tone. Render as stylized illustration, never photography or plastic 3D. No text, lettering, numbers, logos or watermark; no modern anachronisms; no cropped limbs, duplicated anatomy, extra fingers, incoherent perspective or excessive texture.
```

#### PROP-208 · Pancake-flat city (visual gag for S10)

```text
A playful visual metaphor: a miniature 1890s Chicago with red-brick buildings, grain elevators, a little river and tiny iron bridges sitting perfectly level on top of an enormous flat golden pancake on a white plate, a pat of butter on one edge, seen from a low side angle so the flatness reads clearly, soft warm background. Clean background plate with no people, vertical 9:16 portrait composition at the highest resolution available, extra scenery bleed around all edges for camera moves, open midground action space for characters to be composited later. Original hand-drawn premium 2D editorial cartoon illustration for an animated documentary/SaaS explainer. Bold variable-weight near-black ink contours, smooth organic rounded shapes, clear silhouettes, expressive simplified forms, rich saturated colour blocks, controlled cel-painted shadow shapes, small purposeful glossy highlights, subtle surface detail, convincing perspective and graphic depth. Clean commercial illustration finish, readable at thumbnail size, with a playful but story-appropriate tone. Render as stylized illustration, never photography or plastic 3D. No text, lettering, numbers, logos or watermark; no modern anachronisms; no cropped limbs, duplicated anatomy, extra fingers, incoherent perspective or excessive texture.
```

#### DIAG-203 · Route map - Chicago to St. Louis (S14)

```text
A simple illustrated parchment-style map of the state of Illinois and its neighbours: blue Lake Michigan at the top right, a single blue river line running from the Chicago area southwest across the state to join a wide Mississippi River on the western border, small brick-city icons at Chicago and at St. Louis. No labels, letters or numbers. Clean educational diagram art, vertical 9:16, generous empty space for editor-added labels and arrows, no generated words or numbers. Original hand-drawn premium 2D editorial cartoon illustration for an animated documentary/SaaS explainer. Bold variable-weight near-black ink contours, smooth organic rounded shapes, clear silhouettes, expressive simplified forms, rich saturated colour blocks, controlled cel-painted shadow shapes, small purposeful glossy highlights, subtle surface detail, convincing perspective and graphic depth. Clean commercial illustration finish, readable at thumbnail size, with a playful but story-appropriate tone. Render as stylized illustration, never photography or plastic 3D. No text, lettering, numbers, logos or watermark; no modern anachronisms; no cropped limbs, duplicated anatomy, extra fingers, incoherent perspective or excessive texture.
```

#### PROP-201 · Engineering plan (rolled and unrolled)

```text
A large period engineering plan on cream paper, shown half unrolled with curled ends, blue-ink line drawing of a lake shoreline on the right and a long straight canal line heading left across a simple map, a few survey marks, no words or numbers. Three-quarter top view. Key colour background: solid leaf green. Single isolated object, entire object visible with margin on all sides, flat solid background in the stated key colour, no ground shadow, no other objects. Original hand-drawn premium 2D editorial cartoon illustration for an animated documentary/SaaS explainer. Bold variable-weight near-black ink contours, smooth organic rounded shapes, clear silhouettes, expressive simplified forms, rich saturated colour blocks, controlled cel-painted shadow shapes, small purposeful glossy highlights, subtle surface detail, convincing perspective and graphic depth. Clean commercial illustration finish, readable at thumbnail size, with a playful but story-appropriate tone. Render as stylized illustration, never photography or plastic 3D. No text, lettering, numbers, logos or watermark; no modern anachronisms; no cropped limbs, duplicated anatomy, extra fingers, incoherent perspective or excessive texture.
```

#### PROP-203 · 1890s newspaper (blank)

```text
A folded 1890s broadsheet newspaper seen from the front, cream newsprint, the masthead and columns indicated only by blank grey bars, one large empty framed rectangle on the front page reserved for a cartoon. Slightly crumpled edges. No letters at all. Key colour background: solid cobalt blue. Single isolated object, entire object visible with margin on all sides, flat solid background in the stated key colour, no ground shadow, no other objects. Original hand-drawn premium 2D editorial cartoon illustration for an animated documentary/SaaS explainer. Bold variable-weight near-black ink contours, smooth organic rounded shapes, clear silhouettes, expressive simplified forms, rich saturated colour blocks, controlled cel-painted shadow shapes, small purposeful glossy highlights, subtle surface detail, convincing perspective and graphic depth. Clean commercial illustration finish, readable at thumbnail size, with a playful but story-appropriate tone. Render as stylized illustration, never photography or plastic 3D. No text, lettering, numbers, logos or watermark; no modern anachronisms; no cropped limbs, duplicated anatomy, extra fingers, incoherent perspective or excessive texture.
```

#### PROP-204 · Glass of murky water / glass of clean water

```text
Two simple cylindrical glass drinking tumblers side by side: the left filled with cloudy olive-brown water with a few floating specks, the right filled with clear water with a cool blue tint and a crisp highlight. Same glass design, three-quarter view. Key colour background: solid sun yellow. Single isolated object, entire object visible with margin on all sides, flat solid background in the stated key colour, no ground shadow, no other objects. Original hand-drawn premium 2D editorial cartoon illustration for an animated documentary/SaaS explainer. Bold variable-weight near-black ink contours, smooth organic rounded shapes, clear silhouettes, expressive simplified forms, rich saturated colour blocks, controlled cel-painted shadow shapes, small purposeful glossy highlights, subtle surface detail, convincing perspective and graphic depth. Clean commercial illustration finish, readable at thumbnail size, with a playful but story-appropriate tone. Render as stylized illustration, never photography or plastic 3D. No text, lettering, numbers, logos or watermark; no modern anachronisms; no cropped limbs, duplicated anatomy, extra fingers, incoherent perspective or excessive texture.
```

#### PROP-205 · Court order papers

```text
A short stack of cream legal documents tied with a red ribbon and a blank red wax seal, corners slightly fluttering as if carried in a hurry. No text, only blank lines. Key colour background: solid leaf green. Single isolated object, entire object visible with margin on all sides, flat solid background in the stated key colour, no ground shadow, no other objects. Original hand-drawn premium 2D editorial cartoon illustration for an animated documentary/SaaS explainer. Bold variable-weight near-black ink contours, smooth organic rounded shapes, clear silhouettes, expressive simplified forms, rich saturated colour blocks, controlled cel-painted shadow shapes, small purposeful glossy highlights, subtle surface detail, convincing perspective and graphic depth. Clean commercial illustration finish, readable at thumbnail size, with a playful but story-appropriate tone. Render as stylized illustration, never photography or plastic 3D. No text, lettering, numbers, logos or watermark; no modern anachronisms; no cropped limbs, duplicated anatomy, extra fingers, incoherent perspective or excessive texture.
```

#### PROP-206 · The stick / twig (recurring)

```text
A short forked brown twig with one small bright green leaf at its tip, floating flat, with two tiny black dot eyes near the thick end giving it a bored, thoughtful look. Simple, charming, readable at small size. Top-down three- quarter view. Key colour background: solid hot pink. Single isolated object, entire object visible with margin on all sides, flat solid background in the stated key colour, no ground shadow, no other objects. Original hand-drawn premium 2D editorial cartoon illustration for an animated documentary/SaaS explainer. Bold variable-weight near-black ink contours, smooth organic rounded shapes, clear silhouettes, expressive simplified forms, rich saturated colour blocks, controlled cel-painted shadow shapes, small purposeful glossy highlights, subtle surface detail, convincing perspective and graphic depth. Clean commercial illustration finish, readable at thumbnail size, with a playful but story-appropriate tone. Render as stylized illustration, never photography or plastic 3D. No text, lettering, numbers, logos or watermark; no modern anachronisms; no cropped limbs, duplicated anatomy, extra fingers, incoherent perspective or excessive texture.
```

#### PROP-207 · Shovels, picks and wheelbarrow set

```text
A set of 1890s digging tools arranged with space between them: a long-handled steel shovel, a pickaxe and a wooden wheelbarrow with an iron-rimmed wheel, worn wooden handles, mud on the blades. Three-quarter view. Key colour background: solid cyan. Single isolated object, entire object visible with margin on all sides, flat solid background in the stated key colour, no ground shadow, no other objects. Original hand-drawn premium 2D editorial cartoon illustration for an animated documentary/SaaS explainer. Bold variable-weight near-black ink contours, smooth organic rounded shapes, clear silhouettes, expressive simplified forms, rich saturated colour blocks, controlled cel-painted shadow shapes, small purposeful glossy highlights, subtle surface detail, convincing perspective and graphic depth. Clean commercial illustration finish, readable at thumbnail size, with a playful but story-appropriate tone. Render as stylized illustration, never photography or plastic 3D. No text, lettering, numbers, logos or watermark; no modern anachronisms; no cropped limbs, duplicated anatomy, extra fingers, incoherent perspective or excessive texture.
```

#### CART-201 · Newspaper cartoon - man pushing a river uphill with a broom

```text
A single original editorial cartoon panel in the same studio style but restricted to near-black ink and cream newsprint with light grey tone: a small determined man in a bowler hat pushing a long wavy ribbon of river up a steep hill using a household broom, sweat drops and effort lines, the river spilling back over the broom. Simple rectangular frame, no caption, no lettering. Vertical 4:5 panel. Original hand-drawn premium 2D editorial cartoon illustration for an animated documentary/SaaS explainer. Bold variable-weight near-black ink contours, smooth organic rounded shapes, clear silhouettes, expressive simplified forms, rich saturated colour blocks, controlled cel-painted shadow shapes, small purposeful glossy highlights, subtle surface detail, convincing perspective and graphic depth. Clean commercial illustration finish, readable at thumbnail size, with a playful but story-appropriate tone. Render as stylized illustration, never photography or plastic 3D. No text, lettering, numbers, logos or watermark; no modern anachronisms; no cropped limbs, duplicated anatomy, extra fingers, incoherent perspective or excessive texture.
```

#### CART-202 · Newspaper cartoon - giant faucet over tiny St. Louis man

```text
A single original editorial cartoon panel restricted to near-black ink and cream newsprint with light grey tone: a huge brass faucet emerging from the top left pouring a thick murky stream downward, and at the bottom right a tiny round bald man with round spectacles, a moustache, a bow tie and a boater hat holding up a little tin cup with a dismayed face. The faucet has a blank oval plate for a label to be added later. Simple rectangular frame, no caption, no lettering. Vertical 4:5 panel. Original hand-drawn premium 2D editorial cartoon illustration for an animated documentary/SaaS explainer. Bold variable-weight near-black ink contours, smooth organic rounded shapes, clear silhouettes, expressive simplified forms, rich saturated colour blocks, controlled cel-painted shadow shapes, small purposeful glossy highlights, subtle surface detail, convincing perspective and graphic depth. Clean commercial illustration finish, readable at thumbnail size, with a playful but story-appropriate tone. Render as stylized illustration, never photography or plastic 3D. No text, lettering, numbers, logos or watermark; no modern anachronisms; no cropped limbs, duplicated anatomy, extra fingers, incoherent perspective or excessive texture.
```

#### DIAG-201 · Gravity cross-section - lake, divide, canal, Mississippi

```text
Educational 2D side cross-section diagram: on the right a blue lake, in the middle a very small low bump of brown earth representing a continental divide, a canal cut straight through the bump with its bed lower than the lake surface so blue water fills it, and on the left a long gentle downward slope of land carrying a blue river away toward the left edge. Clean layered earth bands, simple sky. Exaggerate nothing but the shape clarity. Clean educational diagram art, vertical 9:16, generous empty space for editor-added labels and arrows, no generated words or numbers. Original hand-drawn premium 2D editorial cartoon illustration for an animated documentary/SaaS explainer. Bold variable-weight near-black ink contours, smooth organic rounded shapes, clear silhouettes, expressive simplified forms, rich saturated colour blocks, controlled cel-painted shadow shapes, small purposeful glossy highlights, subtle surface detail, convincing perspective and graphic depth. Clean commercial illustration finish, readable at thumbnail size, with a playful but story-appropriate tone. Render as stylized illustration, never photography or plastic 3D. No text, lettering, numbers, logos or watermark; no modern anachronisms; no cropped limbs, duplicated anatomy, extra fingers, incoherent perspective or excessive texture.
```

#### DIAG-202 · Bathtub drain analogy

```text
Educational cartoon cutaway of a white clawfoot bathtub seen from the side, half full of blue water, a gentle spiral of water swirling into the open drain hole, the rubber plug on its chain pulled out and resting on the rim, a small wave line showing flow toward the drain. Simple pale background. Clean educational diagram art, vertical 9:16, generous empty space for editor-added labels and arrows, no generated words or numbers. Original hand-drawn premium 2D editorial cartoon illustration for an animated documentary/SaaS explainer. Bold variable-weight near-black ink contours, smooth organic rounded shapes, clear silhouettes, expressive simplified forms, rich saturated colour blocks, controlled cel-painted shadow shapes, small purposeful glossy highlights, subtle surface detail, convincing perspective and graphic depth. Clean commercial illustration finish, readable at thumbnail size, with a playful but story-appropriate tone. Render as stylized illustration, never photography or plastic 3D. No text, lettering, numbers, logos or watermark; no modern anachronisms; no cropped limbs, duplicated anatomy, extra fingers, incoherent perspective or excessive texture.
```

#### FX-201 · Water flow streaks and ripples

```text
Isolated water effect elements: a set of curved white and pale blue flow streaks, small concentric ripple rings and a few droplets, all following one consistent left-to-right motion direction, arranged with space between them. No environment. Key colour background: solid hot pink. Single isolated object, entire object visible with margin on all sides, flat solid background in the stated key colour, no ground shadow, no other objects. Original hand-drawn premium 2D editorial cartoon illustration for an animated documentary/SaaS explainer. Bold variable-weight near-black ink contours, smooth organic rounded shapes, clear silhouettes, expressive simplified forms, rich saturated colour blocks, controlled cel-painted shadow shapes, small purposeful glossy highlights, subtle surface detail, convincing perspective and graphic depth. Clean commercial illustration finish, readable at thumbnail size, with a playful but story-appropriate tone. Render as stylized illustration, never photography or plastic 3D. No text, lettering, numbers, logos or watermark; no modern anachronisms; no cropped limbs, duplicated anatomy, extra fingers, incoherent perspective or excessive texture.
```

#### FX-202 · Electric pulse in water

```text
Isolated effect: a horizontal band of soft cyan-white zig-zag electric pulses with small bubbles and faint glow, designed to sit underwater across a channel, gentle and non-violent, no lightning bolts from the sky. Key colour background: solid dark violet. Single isolated object, entire object visible with margin on all sides, flat solid background in the stated key colour, no ground shadow, no other objects. Original hand-drawn premium 2D editorial cartoon illustration for an animated documentary/SaaS explainer. Bold variable-weight near-black ink contours, smooth organic rounded shapes, clear silhouettes, expressive simplified forms, rich saturated colour blocks, controlled cel-painted shadow shapes, small purposeful glossy highlights, subtle surface detail, convincing perspective and graphic depth. Clean commercial illustration finish, readable at thumbnail size, with a playful but story-appropriate tone. Render as stylized illustration, never photography or plastic 3D. No text, lettering, numbers, logos or watermark; no modern anachronisms; no cropped limbs, duplicated anatomy, extra fingers, incoherent perspective or excessive texture.
```

## 5. Storyboard in narration order

| Scene | Narration | Type | Cast | Location | Visual goal |
|---|---|---|---|---|---|
| CHI-S01 | In nineteen hundred, Chicago made a river run backwards, and the whole country called it insane. | establishing / hook | - | LOC-201 | Instantly show 'river' and 'backwards': the polluted river with flow streaks reversing direction. |
| CHI-S02 | It all started with poop. Chicago dumped its sewage into the Chicago River, and the river flowed into Lake Michigan. | literal illustration | - | LOC-201 | Sewage enters river; river flows toward lake. Keep it gross-funny, not graphic. |
| CHI-S03 | Which is where the city got its drinking water. | visual metaphor / reveal | CHAR-208 | LOC-202 | Connect the lake to the glass in someone's hand. |
| CHI-S04 | Every few summers, typhoid and cholera ripped through town, and thousands of people died. | mood / non-graphic consequence | CHAR-208 | LOC-201 | Gravity of loss without depicting illness or bodies. |
| CHI-S05 | So the city does what any sane person would do. It hires engineers and tells them to fix it. | comic reenactment | CHAR-201, CHAR-202 | LOC-204 | Introduce the engineer arriving in the council chamber. |
| CHI-S06 | And the chief engineer stands up and says the plan. Dig a canal. Twenty-eight miles long. And make the river flow the other way. | reenactment + infographic | CHAR-201 | LOC-204 | The plan, made physical: the canal line on the unrolled map. |
| CHI-S07 | The room goes quiet. | reaction shot | CHAR-202, CHAR-201 | LOC-204 | Comic pause. |
| CHI-S08 | Then an alderman goes, "Sure. And next week, we'll teach the lake to dance." Everybody laughs. | comic reaction / gag | CHAR-202, CHAR-210 | LOC-204 | The joke, plus a tiny gag insert of a dancing lake wave. |
| CHI-S09 | The engineer just smiles. | close detail / reaction | CHAR-201 | LOC-204 | Quiet confidence. |
| CHI-S10 | Now, here's the funny thing nobody mentions. Chicago is flat. Pancake flat. | visual metaphor | - | - | Pancake-flat city gag. |
| CHI-S11 | On a calm day, the river barely moves at all. A stick dropped in the water just sits there, thinking about its life. | close detail / comic | - | LOC-201 | Plant the stick for the later payoff. |
| CHI-S12 | So for eight years, thousands of men dig. Through mud. Through solid rock. | montage / establishing | CHAR-203, CHAR-204 | LOC-203 | Scale of labour: mud, then rock. |
| CHI-S13 | Newspapers across the country run cartoons of a man pushing a river uphill with a broom. | in-world cartoon insert | CHAR-213 | - | National ridicule. |
| CHI-S14 | But that's not the strange part. The strange part is downstream. The new canal will send everything into a river that feeds the Mississippi, and the Mississippi runs straight to St. Louis. | map infographic | - | - | Route: Chicago → canal → Illinois River → Mississippi → St. Louis. |
| CHI-S15 | St. Louis loses it. "Chicago is going to flush its toilet on our heads!" | comic reaction | CHAR-205, CHAR-214 | LOC-205 | Comic outrage on the St. Louis levee. |
| CHI-S16 | The state of Missouri rushes to court. | reenactment | CHAR-206, CHAR-211 | LOC-206 | Legal action, fast. |
| CHI-S17 | A cartoon shows a giant faucet labeled Chicago, and a tiny man in St. Louis holding a cup. | in-world cartoon insert | CHAR-205 | - | Second ridicule cartoon, aimed the other way. |
| CHI-S18 | The court case drags on. The engineers keep digging. | split-screen montage | CHAR-206, CHAR-203, CHAR-211 | LOC-203 | Two timelines in parallel: paperwork vs. progress. |
| CHI-S19 | Then, one cold January morning, with a court order on the way, the engineers quietly lift the last gate. | climax reenactment | CHAR-207, CHAR-215, CHAR-212 | LOC-207 | Tension and secrecy at dawn. |
| CHI-S20 | Nothing happens. Then the water slows. A twig stops. Then it turns, and drifts the wrong way. | close detail / payoff | - | LOC-207 | The callback: the same twig turns around. |
| CHI-S21 | The river is running backwards. Away from the lake. Away from the drinking water. And the deaths drop. Fast. | reveal + consequence | CHAR-208 | LOC-201 | River turns from murky to blue; the mother's glass is now clean. |
| CHI-S22 | You see, the whole city sits barely higher than the lake. The hill that splits the Great Lakes from the Mississippi is so low, it's more of a speed bump. | infographic | - | - | Show the tiny divide as a 'speed bump'. |
| CHI-S23 | And water doesn't care about maps. It only runs downhill. So the engineers dug the canal deeper than the lake, and gravity did the rest. | infographic (process) | CHAR-201 | - | The cut through the bump lets lake water fall away downhill. |
| CHI-S24 | Pull the plug in a bathtub, and the water follows the drain. They just built a bigger drain. | visual metaphor | - | - | Everyday analogy, then scale up. |
| CHI-S25 | It really worked, and the river still runs backwards today. | present-day establishing | - | LOC-208 | Then-to-now bridge. |
| CHI-S26 | But now the Mississippi's invasive carp have found the same canal, and they want to go the other way. So Chicago built an electric fence in the water. | underwater reveal / creature comedy | CRT-201, CHAR-209 | LOC-208 | Carp swim upstream toward the lake; the barrier zaps them back. |
| CHI-S27 | Chicago sent its problems down the river. Now the river is sending them back. | closing visual metaphor | CRT-201 | LOC-208 | Irony button: the flow arrow and the carp arrow point at each other. |

## 6. Scene prompts and layer lists

Attach every listed reference image to Gemini along with the prompt. An asset ID on its own is only a label. Use the scene prompt for a composed key frame or animatic still. For the final animation, composite the approved individual assets in the layers listed.

### CHI-S01 · establishing / hook

> In nineteen hundred, Chicago made a river run backwards, and the whole country called it insane.

- **Composition:** High wide view down the river bend; river fills the lower two thirds; tiny stick in the centre water.
- **Lighting:** Hazy upper-left daylight, slightly grey.
- **Attach:** `CHI_LOC201_PLATE_v01.png`, `CHI_PROP206_FRONT_v01.png`, `CHI_FX201_FRONT_v01.png`
- **Layers (far → near):** LOC-201 plate (z+1200) → FX-201 streaks on water plane (rx 70) → PROP-206 twig → editor title band

```text
A wide high view of a narrow murky olive-brown river winding between brick warehouses and grain elevators in 1890s Chicago, an iron swing bridge in the midground, smoke from chimneys, and white flow streaks on the water curling back on themselves as if the river is about to reverse. A tiny forked twig with one green leaf floats at centre. Vertical 9:16 portrait frame for a 1080x1920 short, main subject inside the central safe area, upper fifth kept calm and uncluttered for editor-added titles. Original hand-drawn premium 2D editorial cartoon illustration for an animated documentary/SaaS explainer. Bold variable-weight near-black ink contours, smooth organic rounded shapes, clear silhouettes, expressive simplified forms, rich saturated colour blocks, controlled cel-painted shadow shapes, small purposeful glossy highlights, subtle surface detail, convincing perspective and graphic depth. Clean commercial illustration finish, readable at thumbnail size, with a playful but story-appropriate tone. Render as stylized illustration, never photography or plastic 3D. No text, lettering, numbers, logos or watermark; no modern anachronisms; no cropped limbs, duplicated anatomy, extra fingers, incoherent perspective or excessive texture.
```

### CHI-S02 · literal illustration

> It all started with poop. Chicago dumped its sewage into the Chicago River, and the river flowed into Lake Michigan.

- **Composition:** Close on the sewer outfall at right; murky stream and flow streaks pointing toward the far end of the river.
- **Lighting:** Overcast, desaturated.
- **Attach:** `CHI_LOC201_PLATE_v01.png`, `CHI_FX201_FRONT_v01.png`
- **Layers (far → near):** LOC-201 plate → outfall stream loop → FX-201 streaks → haze puff

```text
Close view of a stone sewer outfall on the bank of a murky olive-brown river in 1890s Chicago, a dark stream pouring into the water with a comic little cloud of brownish haze, flow streaks pointing away toward a distant bright blue lake on the horizon, brick warehouses framing both sides. Mildly gross but cartoon-funny, no explicit waste. Vertical 9:16 portrait frame for a 1080x1920 short, main subject inside the central safe area, upper fifth kept calm and uncluttered for editor-added titles. Original hand-drawn premium 2D editorial cartoon illustration for an animated documentary/SaaS explainer. Bold variable-weight near-black ink contours, smooth organic rounded shapes, clear silhouettes, expressive simplified forms, rich saturated colour blocks, controlled cel-painted shadow shapes, small purposeful glossy highlights, subtle surface detail, convincing perspective and graphic depth. Clean commercial illustration finish, readable at thumbnail size, with a playful but story-appropriate tone. Render as stylized illustration, never photography or plastic 3D. No text, lettering, numbers, logos or watermark; no modern anachronisms; no cropped limbs, duplicated anatomy, extra fingers, incoherent perspective or excessive texture.
```

### CHI-S03 · visual metaphor / reveal

> Which is where the city got its drinking water.

- **Composition:** Split depth: lake and intake crib behind; CHAR-208 in foreground lifting a murky glass to the light.
- **Lighting:** Bright lake light behind, cooler on the figure.
- **Attach:** `CHI_LOC202_PLATE_v01.png`, `CHI_CHAR208_FRONT_v02.png`, `CHI_PROP204_FRONT_v01.png`
- **Layers (far → near):** LOC-202 plate → brown plume overlay → CHAR-208 → PROP-204 murky glass (hand layer)

```text
A young 1890s mother in a cream shirtwaist, long green skirt and grey apron, dark hair in a high bun, stands in the foreground on a stone breakwater holding up a glass of cloudy brownish water and frowning at it; behind her Lake Michigan stretches blue to the horizon with a brown plume from the river mouth and a small round water intake crib offshore. Vertical 9:16 portrait frame for a 1080x1920 short, main subject inside the central safe area, upper fifth kept calm and uncluttered for editor-added titles. Original hand-drawn premium 2D editorial cartoon illustration for an animated documentary/SaaS explainer. Bold variable-weight near-black ink contours, smooth organic rounded shapes, clear silhouettes, expressive simplified forms, rich saturated colour blocks, controlled cel-painted shadow shapes, small purposeful glossy highlights, subtle surface detail, convincing perspective and graphic depth. Clean commercial illustration finish, readable at thumbnail size, with a playful but story-appropriate tone. Render as stylized illustration, never photography or plastic 3D. No text, lettering, numbers, logos or watermark; no modern anachronisms; no cropped limbs, duplicated anatomy, extra fingers, incoherent perspective or excessive texture.
```

### CHI-S04 · mood / non-graphic consequence

> Every few summers, typhoid and cholera ripped through town, and thousands of people died.

- **Composition:** Street-level row of brick houses by the river; shuttered windows; a black mourning wreath on one door; CHAR-208 small at a doorway, head bowed.
- **Lighting:** Hot hazy summer light, desaturated; long flat shadows.
- **Attach:** `CHI_LOC201_PLATE_v01.png`, `CHI_CHAR208_FRONT_v02.png`
- **Layers (far → near):** street plate (LOC-201 variant) → wreath door → CHAR-208 (sad expression) → hoop toy

```text
A quiet 1890s Chicago street of brick row houses near a murky river on a hazy summer day, shutters closed, a black mourning wreath hanging on one door, an empty street with a single abandoned hoop toy, and a young mother in a cream shirtwaist and grey apron standing small in a doorway with her head bowed. Serious, respectful, non-graphic, no sick people. Vertical 9:16 portrait frame for a 1080x1920 short, main subject inside the central safe area, upper fifth kept calm and uncluttered for editor-added titles. Original hand-drawn premium 2D editorial cartoon illustration for an animated documentary/SaaS explainer. Bold variable-weight near-black ink contours, smooth organic rounded shapes, clear silhouettes, expressive simplified forms, rich saturated colour blocks, controlled cel-painted shadow shapes, small purposeful glossy highlights, subtle surface detail, convincing perspective and graphic depth. Clean commercial illustration finish, readable at thumbnail size, with a playful but story-appropriate tone. Render as stylized illustration, never photography or plastic 3D. No text, lettering, numbers, logos or watermark; no modern anachronisms; no cropped limbs, duplicated anatomy, extra fingers, incoherent perspective or excessive texture.
```

### CHI-S05 · comic reenactment

> So the city does what any sane person would do. It hires engineers and tells them to fix it.

- **Composition:** Wide chamber; CHAR-201 entering from left with the rolled plan; CHAR-202 seated front row, arms folded.
- **Lighting:** Warm afternoon window light from the left.
- **Attach:** `CHI_LOC204_PLATE_v01.png`, `CHI_CHAR201_FRONT_v02.png`, `CHI_CHAR202_FRONT_v02.png`, `CHI_PROP201_FRONT_v01.png`
- **Layers (far → near):** LOC-204 plate → desk row midground → CHAR-202 seated → CHAR-201 walking → foreground desk edge

```text
Inside a wood-panelled 1890s Chicago council chamber with arched windows and brass chandeliers, a tall lean engineer with a curled moustache, teal waistcoat and rolled-sleeve cream shirt strides in from the left carrying a rolled plan, while a stocky bald alderman with grey mutton-chops, a bowler hat and checked waistcoat sits in the front row with arms folded and one brow raised. Vertical 9:16 portrait frame for a 1080x1920 short, main subject inside the central safe area, upper fifth kept calm and uncluttered for editor-added titles. Original hand-drawn premium 2D editorial cartoon illustration for an animated documentary/SaaS explainer. Bold variable-weight near-black ink contours, smooth organic rounded shapes, clear silhouettes, expressive simplified forms, rich saturated colour blocks, controlled cel-painted shadow shapes, small purposeful glossy highlights, subtle surface detail, convincing perspective and graphic depth. Clean commercial illustration finish, readable at thumbnail size, with a playful but story-appropriate tone. Render as stylized illustration, never photography or plastic 3D. No text, lettering, numbers, logos or watermark; no modern anachronisms; no cropped limbs, duplicated anatomy, extra fingers, incoherent perspective or excessive texture.
```

### CHI-S06 · reenactment + infographic

> And the chief engineer stands up and says the plan. Dig a canal. Twenty-eight miles long. And make the river flow the other way.

- **Composition:** Medium shot; CHAR-201 at the easel pointing at the unrolled plan; plan occupies right half.
- **Lighting:** Warm window light; small highlight on the plan.
- **Attach:** `CHI_LOC204_PLATE_v01.png`, `CHI_CHAR201_FRONT_v02.png`, `CHI_PROP201_FRONT_v01.png`
- **Layers (far → near):** LOC-204 plate → easel + PROP-201 (unrolled) → canal line overlay (vector) → CHAR-201 → editor label '28 miles'

```text
Medium shot in a wood-panelled 1890s council chamber: a tall lean engineer with a curled moustache, teal waistcoat and rolled-sleeve cream shirt stands beside an easel pointing confidently at a large unrolled cream engineering plan showing a lake on the right and a long straight blue canal line heading left. Clear space on the plan for editor-added labels. Vertical 9:16 portrait frame for a 1080x1920 short, main subject inside the central safe area, upper fifth kept calm and uncluttered for editor-added titles. Original hand-drawn premium 2D editorial cartoon illustration for an animated documentary/SaaS explainer. Bold variable-weight near-black ink contours, smooth organic rounded shapes, clear silhouettes, expressive simplified forms, rich saturated colour blocks, controlled cel-painted shadow shapes, small purposeful glossy highlights, subtle surface detail, convincing perspective and graphic depth. Clean commercial illustration finish, readable at thumbnail size, with a playful but story-appropriate tone. Render as stylized illustration, never photography or plastic 3D. No text, lettering, numbers, logos or watermark; no modern anachronisms; no cropped limbs, duplicated anatomy, extra fingers, incoherent perspective or excessive texture.
```

### CHI-S07 · reaction shot

> The room goes quiet.

- **Composition:** Medium two-shot with empty space between them; alderman foreground left, engineer background right.
- **Lighting:** Warm interior; dust motes in window light.
- **Attach:** `CHI_LOC204_PLATE_v01.png`, `CHI_CHAR202_FRONT_v02.png`, `CHI_CHAR201_FRONT_v02.png`
- **Layers (far → near):** LOC-204 plate → CHAR-201 (bg) → CHAR-202 (fg) → dust motes

```text
A comic pause in a wood-panelled 1890s council chamber: in the left foreground a stocky bald alderman with grey mutton-chops, bowler hat and checked waistcoat stares blankly, and in the right background a tall engineer with a curled moustache and teal waistcoat stands by an easel; empty space between them, dust motes in the window light. Vertical 9:16 portrait frame for a 1080x1920 short, main subject inside the central safe area, upper fifth kept calm and uncluttered for editor-added titles. Original hand-drawn premium 2D editorial cartoon illustration for an animated documentary/SaaS explainer. Bold variable-weight near-black ink contours, smooth organic rounded shapes, clear silhouettes, expressive simplified forms, rich saturated colour blocks, controlled cel-painted shadow shapes, small purposeful glossy highlights, subtle surface detail, convincing perspective and graphic depth. Clean commercial illustration finish, readable at thumbnail size, with a playful but story-appropriate tone. Render as stylized illustration, never photography or plastic 3D. No text, lettering, numbers, logos or watermark; no modern anachronisms; no cropped limbs, duplicated anatomy, extra fingers, incoherent perspective or excessive texture.
```

### CHI-S08 · comic reaction / gag

> Then an alderman goes, "Sure. And next week, we'll teach the lake to dance." Everybody laughs.

- **Composition:** Medium close-up on CHAR-202 smirking; a small inset thought-bubble of a lake wave in a top hat doing a jig.
- **Lighting:** Warm interior.
- **Attach:** `CHI_LOC204_PLATE_v01.png`, `CHI_CHAR202_FRONT_v02.png`, `CHI_CHAR210_FRONT_v01.png`
- **Layers (far → near):** LOC-204 plate → laughing crowd silhouettes → CHAR-202 → bubble + dancing wave (separate layer)

```text
Medium close-up of a stocky bald alderman with grey mutton-chop sideburns, a brown bowler hat and a checked waistcoat, leaning back with a big sarcastic grin and one eyebrow cocked, thumbs in his waistcoat pockets, in a wood-panelled 1890s council chamber; council members behind him laughing. A small separate cartoon bubble shows a blue lake wave wearing a tiny top hat dancing. Vertical 9:16 portrait frame for a 1080x1920 short, main subject inside the central safe area, upper fifth kept calm and uncluttered for editor-added titles. Original hand-drawn premium 2D editorial cartoon illustration for an animated documentary/SaaS explainer. Bold variable-weight near-black ink contours, smooth organic rounded shapes, clear silhouettes, expressive simplified forms, rich saturated colour blocks, controlled cel-painted shadow shapes, small purposeful glossy highlights, subtle surface detail, convincing perspective and graphic depth. Clean commercial illustration finish, readable at thumbnail size, with a playful but story-appropriate tone. Render as stylized illustration, never photography or plastic 3D. No text, lettering, numbers, logos or watermark; no modern anachronisms; no cropped limbs, duplicated anatomy, extra fingers, incoherent perspective or excessive texture.
```

### CHI-S09 · close detail / reaction

> The engineer just smiles.

- **Composition:** Close-up of CHAR-201's face and moustache; window light catching his eyes.
- **Lighting:** Warm side light from left, soft rim.
- **Attach:** `CHI_LOC204_PLATE_v01.png`, `CHI_CHAR201_FRONT_v02.png`
- **Layers (far → near):** blurred chamber bg → CHAR-201 head/torso → moustache sub-layer for squash

```text
Close-up portrait of a tall lean engineer with an elongated rounded head, neat chestnut side-parted hair, a prominent curled moustache and round alert eyes, giving a small calm knowing smile, teal waistcoat collar visible, warm window light from the left. Vertical 9:16 portrait frame for a 1080x1920 short, main subject inside the central safe area, upper fifth kept calm and uncluttered for editor-added titles. Original hand-drawn premium 2D editorial cartoon illustration for an animated documentary/SaaS explainer. Bold variable-weight near-black ink contours, smooth organic rounded shapes, clear silhouettes, expressive simplified forms, rich saturated colour blocks, controlled cel-painted shadow shapes, small purposeful glossy highlights, subtle surface detail, convincing perspective and graphic depth. Clean commercial illustration finish, readable at thumbnail size, with a playful but story-appropriate tone. Render as stylized illustration, never photography or plastic 3D. No text, lettering, numbers, logos or watermark; no modern anachronisms; no cropped limbs, duplicated anatomy, extra fingers, incoherent perspective or excessive texture.
```

### CHI-S10 · visual metaphor

> Now, here's the funny thing nobody mentions. Chicago is flat. Pancake flat.

- **Composition:** Miniature 1890s Chicago skyline sitting on top of a giant golden pancake on a plate; level horizon.
- **Lighting:** Bright, cheerful.
- **Attach:** `CHI_PROP208_PLATE_v01.png`
- **Layers (far → near):** soft gradient bg → pancake plate → mini city → butter → editor spirit-level overlay

```text
A playful visual metaphor: a miniature 1890s Chicago with brick buildings, grain elevators, a river and tiny bridges sitting perfectly level on top of an enormous flat golden pancake on a white plate, a pat of butter like a hill-less landmark, viewed from a low side angle so the flatness reads clearly. Vertical 9:16 portrait frame for a 1080x1920 short, main subject inside the central safe area, upper fifth kept calm and uncluttered for editor-added titles. Original hand-drawn premium 2D editorial cartoon illustration for an animated documentary/SaaS explainer. Bold variable-weight near-black ink contours, smooth organic rounded shapes, clear silhouettes, expressive simplified forms, rich saturated colour blocks, controlled cel-painted shadow shapes, small purposeful glossy highlights, subtle surface detail, convincing perspective and graphic depth. Clean commercial illustration finish, readable at thumbnail size, with a playful but story-appropriate tone. Render as stylized illustration, never photography or plastic 3D. No text, lettering, numbers, logos or watermark; no modern anachronisms; no cropped limbs, duplicated anatomy, extra fingers, incoherent perspective or excessive texture.
```

### CHI-S11 · close detail / comic

> On a calm day, the river barely moves at all. A stick dropped in the water just sits there, thinking about its life.

- **Composition:** Top-down close-up on murky water; PROP-206 centred with its tiny eyes, a small thought bubble with a question mark.
- **Lighting:** Flat overcast light, faint reflections.
- **Attach:** `CHI_LOC201_PLATE_v01.png`, `CHI_PROP206_FRONT_v01.png`
- **Layers (far → near):** water plane → reflection shapes → PROP-206 (with eyes) → thought bubble

```text
Top-down close-up of still, murky olive-brown river water with faint reflections of brick buildings, a short forked twig with one green leaf floating in the centre with two tiny dot eyes looking bored and philosophical, a small empty thought bubble above it. Vertical 9:16 portrait frame for a 1080x1920 short, main subject inside the central safe area, upper fifth kept calm and uncluttered for editor-added titles. Original hand-drawn premium 2D editorial cartoon illustration for an animated documentary/SaaS explainer. Bold variable-weight near-black ink contours, smooth organic rounded shapes, clear silhouettes, expressive simplified forms, rich saturated colour blocks, controlled cel-painted shadow shapes, small purposeful glossy highlights, subtle surface detail, convincing perspective and graphic depth. Clean commercial illustration finish, readable at thumbnail size, with a playful but story-appropriate tone. Render as stylized illustration, never photography or plastic 3D. No text, lettering, numbers, logos or watermark; no modern anachronisms; no cropped limbs, duplicated anatomy, extra fingers, incoherent perspective or excessive texture.
```

### CHI-S12 · montage / establishing

> So for eight years, thousands of men dig. Through mud. Through solid rock.

- **Composition:** Deep trench to a vanishing point; CHAR-203 shovelling mud in foreground left, CHAR-204 swinging a pick at limestone right; many varied small workers in the distance.
- **Lighting:** Warm daylight, dusty.
- **Attach:** `CHI_LOC203_PLATE_v01.png`, `CHI_CHAR203_FRONT_v02.png`, `CHI_CHAR204_FRONT_v02.png`, `CHI_PROP207_FRONT_v01.png`
- **Layers (far → near):** LOC-203 plate → distant workers strip → steam shovel puff loop → CHAR-204 → CHAR-203 → mud/chip FX → foreground plank

```text
A deep straight 1890s canal construction trench receding to a vanishing point, layered grey limestone and brown earth walls, a steam shovel and a timber derrick in the distance and many small varied workers. In the left foreground a young broad-shouldered labourer in a grey flat cap and suspenders shovels thick mud; in the right foreground a wiry older labourer with a grey beard and slouch hat swings a pickaxe at limestone, chips flying. Vertical 9:16 portrait frame for a 1080x1920 short, main subject inside the central safe area, upper fifth kept calm and uncluttered for editor-added titles. Original hand-drawn premium 2D editorial cartoon illustration for an animated documentary/SaaS explainer. Bold variable-weight near-black ink contours, smooth organic rounded shapes, clear silhouettes, expressive simplified forms, rich saturated colour blocks, controlled cel-painted shadow shapes, small purposeful glossy highlights, subtle surface detail, convincing perspective and graphic depth. Clean commercial illustration finish, readable at thumbnail size, with a playful but story-appropriate tone. Render as stylized illustration, never photography or plastic 3D. No text, lettering, numbers, logos or watermark; no modern anachronisms; no cropped limbs, duplicated anatomy, extra fingers, incoherent perspective or excessive texture.
```

### CHI-S13 · in-world cartoon insert

> Newspapers across the country run cartoons of a man pushing a river uphill with a broom.

- **Composition:** Several newspapers fan in; the top one fills frame showing CART-201.
- **Lighting:** Flat newsprint, slight paper shadow.
- **Attach:** `CHI_CHAR213_FRONT_v01.png`, `CHI_PROP203_FRONT_v01.png`, `CHI_CART201_FRONT_v01.png`
- **Layers (far → near):** desk bg → PROP-203 x3 (varied rotation) → CART-201 inside frame → broom/water micro-animation

```text
A fan of 1890s cream newspapers with blank grey column bars, the top paper showing a large ink cartoon of a small man in a bowler hat pushing a wavy ribbon of river up a steep hill with a broom while the water spills back over him. No readable words. Vertical 9:16 portrait frame for a 1080x1920 short, main subject inside the central safe area, upper fifth kept calm and uncluttered for editor-added titles. Original hand-drawn premium 2D editorial cartoon illustration for an animated documentary/SaaS explainer. Bold variable-weight near-black ink contours, smooth organic rounded shapes, clear silhouettes, expressive simplified forms, rich saturated colour blocks, controlled cel-painted shadow shapes, small purposeful glossy highlights, subtle surface detail, convincing perspective and graphic depth. Clean commercial illustration finish, readable at thumbnail size, with a playful but story-appropriate tone. Render as stylized illustration, never photography or plastic 3D. No text, lettering, numbers, logos or watermark; no modern anachronisms; no cropped limbs, duplicated anatomy, extra fingers, incoherent perspective or excessive texture.
```

### CHI-S14 · map infographic

> But that's not the strange part. The strange part is downstream. The new canal will send everything into a river that feeds the Mississippi, and the Mississippi runs straight to St. Louis.

- **Composition:** Simple illustrated map of Illinois with river lines; a line travels from Chicago down to St. Louis.
- **Lighting:** Flat map light, parchment.
- **Attach:** `CHI_DIAG203_DIAG_v01.png`
- **Layers (far → near):** parchment map → river lines → travelling murky line → city icons → editor labels

```text
A simple illustrated parchment-style map of the state of Illinois and its neighbours, with a blue Lake Michigan at the top right, a blue river line running from the Chicago area southwest across the state to join a wide Mississippi River on the western border, and a small brick city icon where St. Louis sits. No labels or text. Verify outlines against a real map before use. Vertical 9:16 portrait frame for a 1080x1920 short, main subject inside the central safe area, upper fifth kept calm and uncluttered for editor-added titles. Original hand-drawn premium 2D editorial cartoon illustration for an animated documentary/SaaS explainer. Bold variable-weight near-black ink contours, smooth organic rounded shapes, clear silhouettes, expressive simplified forms, rich saturated colour blocks, controlled cel-painted shadow shapes, small purposeful glossy highlights, subtle surface detail, convincing perspective and graphic depth. Clean commercial illustration finish, readable at thumbnail size, with a playful but story-appropriate tone. Render as stylized illustration, never photography or plastic 3D. No text, lettering, numbers, logos or watermark; no modern anachronisms; no cropped limbs, duplicated anatomy, extra fingers, incoherent perspective or excessive texture.
```

### CHI-S15 · comic reaction

> St. Louis loses it. "Chicago is going to flush its toilet on our heads!"

- **Composition:** CHAR-205 centre, shouting upward and shaking a fist; steamboats and levee behind.
- **Lighting:** Sunny afternoon.
- **Attach:** `CHI_LOC205_PLATE_v01.png`, `CHI_CHAR205_FRONT_v02.png`, `CHI_CHAR214_FRONT_v01.png`
- **Layers (far → near):** LOC-205 plate → steamboat smoke loop → CHAR-205 → boater hat (separate)

```text
On the 1890s St. Louis riverfront with a cobblestone levee, white paddle steamboats and brick warehouses, a short round bald man with small round spectacles, a thick moustache, a brown three-piece suit, red bow tie and straw boater hat shouts upward in comic outrage, shaking his fist at the sky, his boater hat popping off his head. Vertical 9:16 portrait frame for a 1080x1920 short, main subject inside the central safe area, upper fifth kept calm and uncluttered for editor-added titles. Original hand-drawn premium 2D editorial cartoon illustration for an animated documentary/SaaS explainer. Bold variable-weight near-black ink contours, smooth organic rounded shapes, clear silhouettes, expressive simplified forms, rich saturated colour blocks, controlled cel-painted shadow shapes, small purposeful glossy highlights, subtle surface detail, convincing perspective and graphic depth. Clean commercial illustration finish, readable at thumbnail size, with a playful but story-appropriate tone. Render as stylized illustration, never photography or plastic 3D. No text, lettering, numbers, logos or watermark; no modern anachronisms; no cropped limbs, duplicated anatomy, extra fingers, incoherent perspective or excessive texture.
```

### CHI-S16 · reenactment

> The state of Missouri rushes to court.

- **Composition:** CHAR-206 mid-stride entering the courtroom, papers flying.
- **Lighting:** Dusty light shafts.
- **Attach:** `CHI_LOC206_PLATE_v01.png`, `CHI_CHAR206_FRONT_v02.png`, `CHI_CHAR211_FRONT_v01.png`, `CHI_PROP205_FRONT_v01.png`
- **Layers (far → near):** LOC-206 plate → CHAR-206 walk → PROP-205 flutter sheets → speed lines

```text
A very tall thin lawyer in a black frock coat, striped trousers, high collar and pince-nez hurries mid-stride into a grand courtroom around 1900 with cream marble columns, a tall dark wooden bench and red drapes, clutching a leather case while a few blank papers flutter behind him. Vertical 9:16 portrait frame for a 1080x1920 short, main subject inside the central safe area, upper fifth kept calm and uncluttered for editor-added titles. Original hand-drawn premium 2D editorial cartoon illustration for an animated documentary/SaaS explainer. Bold variable-weight near-black ink contours, smooth organic rounded shapes, clear silhouettes, expressive simplified forms, rich saturated colour blocks, controlled cel-painted shadow shapes, small purposeful glossy highlights, subtle surface detail, convincing perspective and graphic depth. Clean commercial illustration finish, readable at thumbnail size, with a playful but story-appropriate tone. Render as stylized illustration, never photography or plastic 3D. No text, lettering, numbers, logos or watermark; no modern anachronisms; no cropped limbs, duplicated anatomy, extra fingers, incoherent perspective or excessive texture.
```

### CHI-S17 · in-world cartoon insert

> A cartoon shows a giant faucet labeled Chicago, and a tiny man in St. Louis holding a cup.

- **Composition:** Newspaper fills frame; CART-202 panel centred.
- **Lighting:** Flat newsprint.
- **Attach:** `CHI_CHAR205_FRONT_v02.png`, `CHI_CART202_FRONT_v01.png`, `CHI_PROP203_FRONT_v01.png`
- **Layers (far → near):** PROP-203 page → CART-202 → stream loop → editor label

```text
A cream 1890s newspaper page filling the frame with blank grey column bars and one large ink cartoon: a huge brass faucet at top left pouring a murky stream down onto a tiny round bald man with round spectacles, a moustache, bow tie and boater hat at bottom right holding up a little tin cup with a dismayed face. Faucet has a blank label plate. Vertical 9:16 portrait frame for a 1080x1920 short, main subject inside the central safe area, upper fifth kept calm and uncluttered for editor-added titles. Original hand-drawn premium 2D editorial cartoon illustration for an animated documentary/SaaS explainer. Bold variable-weight near-black ink contours, smooth organic rounded shapes, clear silhouettes, expressive simplified forms, rich saturated colour blocks, controlled cel-painted shadow shapes, small purposeful glossy highlights, subtle surface detail, convincing perspective and graphic depth. Clean commercial illustration finish, readable at thumbnail size, with a playful but story-appropriate tone. Render as stylized illustration, never photography or plastic 3D. No text, lettering, numbers, logos or watermark; no modern anachronisms; no cropped limbs, duplicated anatomy, extra fingers, incoherent perspective or excessive texture.
```

### CHI-S18 · split-screen montage

> The court case drags on. The engineers keep digging.

- **Composition:** Vertical split: top half courtroom with paper stack growing; bottom half canal trench with digger.
- **Lighting:** Top: dusty interior. Bottom: warm daylight.
- **Attach:** `CHI_LOC203_PLATE_v01.png`, `CHI_CHAR206_FRONT_v02.png`, `CHI_CHAR203_FRONT_v02.png`, `CHI_CHAR211_FRONT_v01.png`, `CHI_PROP205_FRONT_v01.png`, `CHI_PROP207_FRONT_v01.png`
- **Layers (far → near):** courtroom half → paper tower → CHAR-206 → divider → trench half → CHAR-203

```text
A vertical split composition: in the top half a tall thin lawyer in a black frock coat yawning beside a growing tower of blank legal papers in a marble courtroom; in the bottom half a young broad-shouldered labourer in a grey flat cap and suspenders keeps shovelling in a deep limestone canal trench. A clean diagonal divider between the halves. Vertical 9:16 portrait frame for a 1080x1920 short, main subject inside the central safe area, upper fifth kept calm and uncluttered for editor-added titles. Original hand-drawn premium 2D editorial cartoon illustration for an animated documentary/SaaS explainer. Bold variable-weight near-black ink contours, smooth organic rounded shapes, clear silhouettes, expressive simplified forms, rich saturated colour blocks, controlled cel-painted shadow shapes, small purposeful glossy highlights, subtle surface detail, convincing perspective and graphic depth. Clean commercial illustration finish, readable at thumbnail size, with a playful but story-appropriate tone. Render as stylized illustration, never photography or plastic 3D. No text, lettering, numbers, logos or watermark; no modern anachronisms; no cropped limbs, duplicated anatomy, extra fingers, incoherent perspective or excessive texture.
```

### CHI-S19 · climax reenactment

> Then, one cold January morning, with a court order on the way, the engineers quietly lift the last gate.

- **Composition:** Wide shot of the gate; CHAR-207 at the wheel left; CHAR-201 watching with pocket watch; a tiny rider with papers far on the road.
- **Lighting:** Pale cold dawn, long blue shadows, visible breath.
- **Attach:** `CHI_LOC207_PLATE_v01.png`, `CHI_CHAR207_FRONT_v02.png`, `CHI_CHAR215_FRONT_v01.png`, `CHI_CHAR212_FRONT_v01.png`, `CHI_PROP205_FRONT_v01.png`
- **Layers (far → near):** LOC-207 plate → distant rider → gate (separate, rises) → CHAR-201 → CHAR-207 → breath + snow FX

```text
At a snowy canal control gate at dawn in January 1900, a young gate operator in a navy knit cap, brown wool coat and red scarf strains at a large iron hand-wheel on a wooden walkway, his breath visible, while a tall lean engineer with a curled moustache and a long dark overcoat over a teal waistcoat checks his pocket watch beside him. Far away on a snowy road a tiny rider gallops with a bundle of papers. Pale pink-and-blue dawn sky. Vertical 9:16 portrait frame for a 1080x1920 short, main subject inside the central safe area, upper fifth kept calm and uncluttered for editor-added titles. Original hand-drawn premium 2D editorial cartoon illustration for an animated documentary/SaaS explainer. Bold variable-weight near-black ink contours, smooth organic rounded shapes, clear silhouettes, expressive simplified forms, rich saturated colour blocks, controlled cel-painted shadow shapes, small purposeful glossy highlights, subtle surface detail, convincing perspective and graphic depth. Clean commercial illustration finish, readable at thumbnail size, with a playful but story-appropriate tone. Render as stylized illustration, never photography or plastic 3D. No text, lettering, numbers, logos or watermark; no modern anachronisms; no cropped limbs, duplicated anatomy, extra fingers, incoherent perspective or excessive texture.
```

### CHI-S20 · close detail / payoff

> Nothing happens. Then the water slows. A twig stops. Then it turns, and drifts the wrong way.

- **Composition:** Top-down on water by the gate; PROP-206 centre with a thin ice edge.
- **Lighting:** Cold dawn reflections.
- **Attach:** `CHI_LOC207_PLATE_v01.png`, `CHI_PROP206_FRONT_v01.png`, `CHI_FX201_FRONT_v01.png`
- **Layers (far → near):** water plane → ice edge → FX-201 streaks (reverse direction) → PROP-206

```text
Top-down close-up of dark canal water with thin ice at the edges and pale dawn reflections, the same short forked twig with one green leaf and two tiny dot eyes floating in the centre, looking surprised as it starts to turn around, small ripple rings around it. Vertical 9:16 portrait frame for a 1080x1920 short, main subject inside the central safe area, upper fifth kept calm and uncluttered for editor-added titles. Original hand-drawn premium 2D editorial cartoon illustration for an animated documentary/SaaS explainer. Bold variable-weight near-black ink contours, smooth organic rounded shapes, clear silhouettes, expressive simplified forms, rich saturated colour blocks, controlled cel-painted shadow shapes, small purposeful glossy highlights, subtle surface detail, convincing perspective and graphic depth. Clean commercial illustration finish, readable at thumbnail size, with a playful but story-appropriate tone. Render as stylized illustration, never photography or plastic 3D. No text, lettering, numbers, logos or watermark; no modern anachronisms; no cropped limbs, duplicated anatomy, extra fingers, incoherent perspective or excessive texture.
```

### CHI-S21 · reveal + consequence

> The river is running backwards. Away from the lake. Away from the drinking water. And the deaths drop. Fast.

- **Composition:** Wide river bend (LOC-201) with clean blue flowing away from the lake; inset or foreground CHAR-208 holding a clear glass, relieved.
- **Lighting:** Brightening morning light.
- **Attach:** `CHI_LOC201_PLATE_v01.png`, `CHI_CHAR208_FRONT_v02.png`, `CHI_PROP204_FRONT_v01.png`, `CHI_FX201_FRONT_v01.png`
- **Layers (far → near):** LOC-201 plate (clean grade) → colour-wipe mask → FX-201 reversed → CHAR-208 → PROP-204 clean → editor trend line

```text
The same 1890s Chicago river bend with brick warehouses and an iron swing bridge, now flowing clean blue away from a sparkling Lake Michigan in the background, white flow streaks pointing away from the lake. In the foreground a young mother in a cream shirtwaist and grey apron holds up a glass of clear blue-tinted water with a relieved small smile. Vertical 9:16 portrait frame for a 1080x1920 short, main subject inside the central safe area, upper fifth kept calm and uncluttered for editor-added titles. Original hand-drawn premium 2D editorial cartoon illustration for an animated documentary/SaaS explainer. Bold variable-weight near-black ink contours, smooth organic rounded shapes, clear silhouettes, expressive simplified forms, rich saturated colour blocks, controlled cel-painted shadow shapes, small purposeful glossy highlights, subtle surface detail, convincing perspective and graphic depth. Clean commercial illustration finish, readable at thumbnail size, with a playful but story-appropriate tone. Render as stylized illustration, never photography or plastic 3D. No text, lettering, numbers, logos or watermark; no modern anachronisms; no cropped limbs, duplicated anatomy, extra fingers, incoherent perspective or excessive texture.
```

### CHI-S22 · infographic

> You see, the whole city sits barely higher than the lake. The hill that splits the Great Lakes from the Mississippi is so low, it's more of a speed bump.

- **Composition:** DIAG-201 cross-section; a tiny speed-bump sign overlay on the divide.
- **Lighting:** Flat diagram light.
- **Attach:** `CHI_DIAG201_DIAG_v01.png`
- **Layers (far → near):** DIAG-201 sky + earth → lake water → bump → cart icon → editor labels

```text
Educational side cross-section: a blue lake on the right, a very small low bump of brown earth in the middle like a road speed bump, and a long gentle slope down to the left carrying a river away. Clean earth layers and a simple sky, plenty of empty space for labels. Clean educational diagram art, vertical 9:16, generous empty space for editor-added labels and arrows, no generated words or numbers. Original hand-drawn premium 2D editorial cartoon illustration for an animated documentary/SaaS explainer. Bold variable-weight near-black ink contours, smooth organic rounded shapes, clear silhouettes, expressive simplified forms, rich saturated colour blocks, controlled cel-painted shadow shapes, small purposeful glossy highlights, subtle surface detail, convincing perspective and graphic depth. Clean commercial illustration finish, readable at thumbnail size, with a playful but story-appropriate tone. Render as stylized illustration, never photography or plastic 3D. No text, lettering, numbers, logos or watermark; no modern anachronisms; no cropped limbs, duplicated anatomy, extra fingers, incoherent perspective or excessive texture.
```

### CHI-S23 · infographic (process)

> And water doesn't care about maps. It only runs downhill. So the engineers dug the canal deeper than the lake, and gravity did the rest.

- **Composition:** Same diagram; a canal notch cut through the bump below lake level; CHAR-201 small at the edge pointing.
- **Lighting:** Flat diagram light.
- **Attach:** `CHI_CHAR201_FRONT_v02.png`, `CHI_DIAG201_DIAG_v01.png`, `CHI_FX201_FRONT_v01.png`
- **Layers (far → near):** DIAG-201 → notch mask → water flow layer → FX-201 → CHAR-201 (small) → editor arrows

```text
The same educational cross-section of a lake on the right and a low earth bump in the middle, now with a canal notch cut through the bump with its floor lower than the lake surface, blue water flowing through the notch and downhill to the left; a small tall engineer with a curled moustache and teal waistcoat stands on the left edge pointing at the notch. Clean educational diagram art, vertical 9:16, generous empty space for editor-added labels and arrows, no generated words or numbers. Original hand-drawn premium 2D editorial cartoon illustration for an animated documentary/SaaS explainer. Bold variable-weight near-black ink contours, smooth organic rounded shapes, clear silhouettes, expressive simplified forms, rich saturated colour blocks, controlled cel-painted shadow shapes, small purposeful glossy highlights, subtle surface detail, convincing perspective and graphic depth. Clean commercial illustration finish, readable at thumbnail size, with a playful but story-appropriate tone. Render as stylized illustration, never photography or plastic 3D. No text, lettering, numbers, logos or watermark; no modern anachronisms; no cropped limbs, duplicated anatomy, extra fingers, incoherent perspective or excessive texture.
```

### CHI-S24 · visual metaphor

> Pull the plug in a bathtub, and the water follows the drain. They just built a bigger drain.

- **Composition:** Bathtub cutaway; then zoom out to reveal the drain is shaped like the canal on a map.
- **Lighting:** Clean bright bathroom light.
- **Attach:** `CHI_DIAG202_DIAG_v01.png`
- **Layers (far → near):** bg → DIAG-202 tub → water swirl → plug → mini map overlay

```text
A white clawfoot bathtub in cutaway side view half full of blue water swirling into an open drain, the plug on its chain pulled out and resting on the rim, clean pale background. Clean educational diagram art, vertical 9:16, generous empty space for editor-added labels and arrows, no generated words or numbers. Original hand-drawn premium 2D editorial cartoon illustration for an animated documentary/SaaS explainer. Bold variable-weight near-black ink contours, smooth organic rounded shapes, clear silhouettes, expressive simplified forms, rich saturated colour blocks, controlled cel-painted shadow shapes, small purposeful glossy highlights, subtle surface detail, convincing perspective and graphic depth. Clean commercial illustration finish, readable at thumbnail size, with a playful but story-appropriate tone. Render as stylized illustration, never photography or plastic 3D. No text, lettering, numbers, logos or watermark; no modern anachronisms; no cropped limbs, duplicated anatomy, extra fingers, incoherent perspective or excessive texture.
```

### CHI-S25 · present-day establishing

> It really worked, and the river still runs backwards today.

- **Composition:** Same river framing as S01 but present-day canal; flow streaks still pointing away from the lake.
- **Lighting:** Bright modern daylight.
- **Attach:** `CHI_LOC208_PLATE_v01.png`, `CHI_FX201_FRONT_v01.png`
- **Layers (far → near):** LOC-208 plate → FX-201 → then/now wipe mask (LOC-201)

```text
A present-day straight concrete-walled canal with clean blue-green water flowing steadily away into the distance, small grey equipment buildings on one bank, green trees, a distant barge and a bright sky, white flow streaks on the water. Vertical 9:16 portrait frame for a 1080x1920 short, main subject inside the central safe area, upper fifth kept calm and uncluttered for editor-added titles. Original hand-drawn premium 2D editorial cartoon illustration for an animated documentary/SaaS explainer. Bold variable-weight near-black ink contours, smooth organic rounded shapes, clear silhouettes, expressive simplified forms, rich saturated colour blocks, controlled cel-painted shadow shapes, small purposeful glossy highlights, subtle surface detail, convincing perspective and graphic depth. Clean commercial illustration finish, readable at thumbnail size, with a playful but story-appropriate tone. Render as stylized illustration, never photography or plastic 3D. No text, lettering, numbers, logos or watermark; no modern anachronisms; no cropped limbs, duplicated anatomy, extra fingers, incoherent perspective or excessive texture.
```

### CHI-S26 · underwater reveal / creature comedy

> But now the Mississippi's invasive carp have found the same canal, and they want to go the other way. So Chicago built an electric fence in the water.

- **Composition:** Underwater cross-section: a school of carp swimming right (toward the lake); glowing barrier band ahead; CHAR-209 above water on the bank, watching.
- **Lighting:** Green-blue underwater light; bright surface above.
- **Attach:** `CHI_LOC208_PLATE_v01.png`, `CHI_CRT201_FRONT_v02.png`, `CHI_CHAR209_FRONT_v02.png`, `CHI_FX202_FRONT_v01.png`
- **Layers (far → near):** LOC-208 underwater variant → water caustics → CRT-201 school (varied sizes) → FX-202 barrier → surface line → CHAR-209

```text
An underwater cross-section view of a modern concrete canal: a school of silver-grey carp with low-set eyes and big upturned mouths swims determinedly to the right, toward a soft glowing band of cyan-white electric pulses running across the channel floor; above the waterline, a fisheries biologist in an olive field jacket, orange waders and grey beanie with rectangular glasses watches from the bank with a wry smile. Vertical 9:16 portrait frame for a 1080x1920 short, main subject inside the central safe area, upper fifth kept calm and uncluttered for editor-added titles. Original hand-drawn premium 2D editorial cartoon illustration for an animated documentary/SaaS explainer. Bold variable-weight near-black ink contours, smooth organic rounded shapes, clear silhouettes, expressive simplified forms, rich saturated colour blocks, controlled cel-painted shadow shapes, small purposeful glossy highlights, subtle surface detail, convincing perspective and graphic depth. Clean commercial illustration finish, readable at thumbnail size, with a playful but story-appropriate tone. Render as stylized illustration, never photography or plastic 3D. No text, lettering, numbers, logos or watermark; no modern anachronisms; no cropped limbs, duplicated anatomy, extra fingers, incoherent perspective or excessive texture.
```

### CHI-S27 · closing visual metaphor

> Chicago sent its problems down the river. Now the river is sending them back.

- **Composition:** Wide canal; a big flow streak heading left, a carp leaping upstream heading right; mirrored composition.
- **Lighting:** Golden late daylight.
- **Attach:** `CHI_LOC208_PLATE_v01.png`, `CHI_CRT201_FRONT_v02.png`, `CHI_FX201_FRONT_v01.png`
- **Layers (far → near):** LOC-208 plate (golden grade) → FX-201 → CRT-201 leap → splash FX → editor end card space

```text
A wide view of a present-day concrete canal at golden late afternoon, the water flowing to the left with long white flow streaks, while a single silver carp leaps out of the water heading to the right against the current with a cheeky determined expression, water droplets catching the light. Vertical 9:16 portrait frame for a 1080x1920 short, main subject inside the central safe area, upper fifth kept calm and uncluttered for editor-added titles. Original hand-drawn premium 2D editorial cartoon illustration for an animated documentary/SaaS explainer. Bold variable-weight near-black ink contours, smooth organic rounded shapes, clear silhouettes, expressive simplified forms, rich saturated colour blocks, controlled cel-painted shadow shapes, small purposeful glossy highlights, subtle surface detail, convincing perspective and graphic depth. Clean commercial illustration finish, readable at thumbnail size, with a playful but story-appropriate tone. Render as stylized illustration, never photography or plastic 3D. No text, lettering, numbers, logos or watermark; no modern anachronisms; no cropped limbs, duplicated anatomy, extra fingers, incoherent perspective or excessive texture.
```

## 7. Animation directions and continuity

These directions are written for the Skia 3D-layer engine from the *SaaS explainer technical guide*. Each illustrated asset is a flat layer placed in a 3D world. An orbit camera moves through Hermite-spline keyframes, and chapters sit 3000 units apart along z so each chapter change is a fly-through whoosh. See `../README.md` for the layer-depth table and the changes from the card video.

| Chapter | z | Scenes | Purpose |
|---|---|---|---|
| A | 0 | CHI-S01, CHI-S02, CHI-S03, CHI-S04 | Hook and problem (cold open, sewage, drinking water, epidemics) |
| B | 3000 | CHI-S05, CHI-S06, CHI-S07, CHI-S08, CHI-S09 | The plan and the ridicule (council room) |
| C | 6000 | CHI-S10, CHI-S11, CHI-S12, CHI-S13 | Flat city and eight years of digging |
| D | 9000 | CHI-S14, CHI-S15, CHI-S16, CHI-S17, CHI-S18 | Downstream conflict with St. Louis and the court |
| E | 12000 | CHI-S19, CHI-S20, CHI-S21 | The gate opens and the river turns |
| F | 15000 | CHI-S22, CHI-S23, CHI-S24 | How it works (gravity and bathtub) |
| G | 18000 | CHI-S25, CHI-S26, CHI-S27 | Today and the carp twist |

**CHI-S01** · `0.00–3.88 s` (3.9 s) · chapter A (z = 0)
- *Action:* Flow streaks drift right, hesitate, then flip and drift left; twig spins a half turn.
- *Camera:* Wide tilted start (roll -6), slow dolly in from dist 2700 to 1700, easeOutCubic.
- *Transition:* Cut to S02 on the word 'poop' (comic hard cut).
- *Continuity:* Same river bend and bridge as LOC-201 everywhere. River is murky until S21.
- *Fact check:* Year 1900 is correct. 'Insane' is rhetorical.

**CHI-S02** · `4.23–9.87 s` (5.6 s) · chapter A (z = 0)
- *Action:* Outfall pours in a 2-frame loop; haze puffs; streaks travel toward the lake.
- *Camera:* Pan right-to-left along flow (target.x 700 → 380) with gentle yaw -4.
- *Transition:* Pan continues into S03 lake view.
- *Continuity:* Outfall position matches LOC-201 right foreground.
- *Fact check:* Correct in outline.

**CHI-S03** · `10.22–12.02 s` (1.8 s) · chapter A (z = 0)
- *Action:* She raises the glass; specks swirl; brows lift into worry.
- *Camera:* Rack-focus style: background lake blurred (DOF sigma 6) then sharpens as the glass moves; slight push-in.
- *Transition:* Dissolve to S04 (mood shift).
- *Continuity:* CHAR-208 apron and bun fixed; glass is the murky variant.
- *Fact check:* Intake cribs were offshore; do not show a pipe directly from the river mouth.

**CHI-S04** · `12.37–16.89 s` (4.5 s) · chapter A (z = 0)
- *Action:* Almost still: a slow heat shimmer, a shutter closes, the hoop settles.
- *Camera:* Very slow push-in (dist 1600 → 1480), no roll. Hold.
- *Transition:* Fly-through whoosh to chapter B (z 3000), roll swing +7.
- *Continuity:* Expression: sad, not smiling. Do not add any numbers.
- *Fact check:* NEEDS RESEARCH: no death figures on screen; the 90,000 (1885) claim is a myth.

**CHI-S05** · `17.69–22.29 s` (4.6 s) · chapter B (z = 3000)
- *Action:* Engineer walks in (cut-out walk, 3 steps); alderman's brow rises.
- *Camera:* Arrive from whoosh, settle at dist 1600; slow orbit yaw -3 → 3.
- *Transition:* Cut to S06 at the easel.
- *Continuity:* Introduce both identities in full; later shots reuse exact designs.
- *Fact check:* Dramatised reenactment. CHAR-201 is a fictional stand-in.

**CHI-S06** · `22.64–28.32 s` (5.7 s) · chapter B (z = 3000)
- *Action:* Plan unrolls; blue canal line draws on left-to-right with PathMeasure (0.6 s); a flow arrow flips direction on 'the other way'.
- *Camera:* Push in toward the plan (dist 1600 → 1250), yaw 4 → 0.
- *Transition:* Hold, then cut to S07 wide.
- *Continuity:* Plan's map layout stays identical in all later appearances.
- *Fact check:* 28 miles verified as commonly cited; add the number in editing, not in generated art.

**CHI-S07** · `28.67–29.91 s` (1.2 s) · chapter B (z = 3000)
- *Action:* Total stillness except a single blink and a drifting dust mote.
- *Camera:* Locked off. No movement for the full beat.
- *Transition:* Cut to S08.
- *Continuity:* Same seating positions as S05.
- *Fact check:* Dramatised.

**CHI-S08** · `30.26–34.78 s` (4.5 s) · chapter B (z = 3000)
- *Action:* Alderman delivers line (mouth flap), belly bounce on laugh; background crowd laugh cycle; wave bubble pops in with easeOutBack.
- *Camera:* Quick dolly in (0.4 s) then settle; tiny camera shake on 'Everybody laughs'.
- *Transition:* Cut to S09 close-up.
- *Continuity:* Crowd extras must vary in silhouette; no clones of CHAR-202.
- *Fact check:* Dramatised quote.

**CHI-S09** · `35.13–36.65 s` (1.5 s) · chapter B (z = 3000)
- *Action:* Moustache lifts slightly as the smile forms; a single sparkle on the eye.
- *Camera:* Slow push-in (dist 1300 → 1150).
- *Transition:* Fly-through whoosh to chapter C (z 6000), roll -8.
- *Continuity:* Smile is quiet; not smug, not toothy.
- *Fact check:* Dramatised.

**CHI-S10** · `37.45–41.61 s` (4.2 s) · chapter C (z = 6000)
- *Action:* Pancake plate slides in; butter pat melts slightly; a spirit-level bubble overlay centres.
- *Camera:* Low orbit around the plate (yaw -12 → 10) with pitch near 0 to stress flatness.
- *Transition:* Cut to S11 on the river surface.
- *Continuity:* Mini city matches LOC-201 architecture vocabulary.
- *Fact check:* Chicago is very flat and low-lying: correct in spirit.

**CHI-S11** · `41.96–47.72 s` (5.8 s) · chapter C (z = 6000)
- *Action:* Twig bobs 2 px; eyes blink and look sideways; thought bubble shows a tiny question mark.
- *Camera:* Static overhead (pitch -85) with micro float.
- *Transition:* Smash cut to S12 digging (energy change).
- *Continuity:* Twig shape and leaf position locked for S20.
- *Fact check:* Sluggish river: correct in spirit.

**CHI-S12** · `48.07–52.11 s` (4.0 s) · chapter C (z = 6000)
- *Action:* Two-beat montage: 'mud' (shovel loop, mud splats) then 'rock' (pick strike, stone chips, small shake).
- *Camera:* Fly down the trench (target.z +0 → +900) in two pushes, each landing on a beat.
- *Transition:* Cut to S13 newspaper.
- *Continuity:* Extras vary in hats, builds and colours; no clones of CHAR-203/204.
- *Fact check:* Roughly 1892-1900 construction; workforce in the thousands: verify phrasing.

**CHI-S13** · `52.46–56.42 s` (4.0 s) · chapter C (z = 6000)
- *Action:* Papers slap down one after another (3 pops, 0.15 s stagger); the cartoon man's broom wiggles and water slides back.
- *Camera:* Slight top-down tilt (pitch -20), push into the cartoon.
- *Transition:* Fly-through whoosh to chapter D (z 9000), yaw swing -20.
- *Continuity:* Cartoon is ink-and-cream only.
- *Fact check:* Unverified specific cartoon. Present as illustrative.

**CHI-S14** · `57.22–65.38 s` (8.2 s) · chapter D (z = 9000)
- *Action:* A murky-brown line draws from Chicago down the river path to St. Louis (PathMeasure, 1.5 s); St. Louis icon pops.
- *Camera:* Camera tilts and tracks along the path (target follows line head), roll 0.
- *Transition:* Whip pan to S15.
- *Continuity:* Use a verified map outline; generated geography is a placeholder.
- *Fact check:* Canal → Des Plaines/Illinois River → Mississippi near St. Louis: correct. Verify map outline.

**CHI-S15** · `65.73–70.01 s` (4.3 s) · chapter D (z = 9000)
- *Action:* Hat pops off on 'loses it'; fist shake cycle; mouth shout.
- *Camera:* Quick push-in with a small roll wobble (±3) on the shout.
- *Transition:* Cut to S16.
- *Continuity:* CHAR-205 identical in CART-202.
- *Fact check:* Dramatised quote.

**CHI-S16** · `70.36–72.16 s` (1.8 s) · chapter D (z = 9000)
- *Action:* Fast walk cycle with speed lines; papers flutter out behind.
- *Camera:* Tracking move left-to-right with the lawyer (target.x follows).
- *Transition:* Cut to S17 cartoon.
- *Continuity:* No seal or text on the bench.
- *Fact check:* Missouri v. Illinois (filed January 1900). Verify sequence.

**CHI-S17** · `72.51–77.35 s` (4.8 s) · chapter D (z = 9000)
- *Action:* Stream pours (loop); tiny man's cup overflows; editor adds 'Chicago' on the faucet plate.
- *Camera:* Tilt down from faucet to tiny man (target.y 600 → 1350).
- *Transition:* Cut to S18.
- *Continuity:* Tiny man must read as CHAR-205.
- *Fact check:* Unverified specific cartoon.

**CHI-S18** · `77.70–81.02 s` (3.3 s) · chapter D (z = 9000)
- *Action:* Paper tower grows in steps while the trench lengthens; a calendar-page flip overlay.
- *Camera:* Static frame; parallax drift inside each half.
- *Transition:* Fly-through whoosh to chapter E (z 12000), slow and cold: blue grade.
- *Continuity:* Seasons pass: add light snow at the end of the trench half.
- *Fact check:* Timing of the case vs. construction: illustrative.

**CHI-S19** · `81.82–86.62 s` (4.8 s) · chapter E (z = 12000)
- *Action:* Wheel turns in 3 heavy pulls; gate rises; breath puffs; the distant rider bobs closer.
- *Camera:* Slow dolly in (dist 2000 → 1500) with a slight low angle (pitch 4).
- *Transition:* Cut to S20 water close-up.
- *Continuity:* Approved costume change for CHAR-201: long dark overcoat over the teal waistcoat (winter). Record as CHAR-201 winter variant.
- *Fact check:* Partly correct: verify the opening date and the injunction timing.

**CHI-S20** · `86.97–91.85 s` (4.9 s) · chapter E (z = 12000)
- *Action:* Beat by beat: hold (nothing) → streaks slow → twig stops → twig rotates 180° → drifts the opposite way; eyes widen.
- *Camera:* Static overhead; on 'wrong way' a tiny follow pan with the twig.
- *Transition:* Cut to S21 wide reveal.
- *Continuity:* Twig identical to S11. Flow direction reverses on screen: match S01 directions.
- *Fact check:* Dramatised.

**CHI-S21** · `92.20–97.56 s` (5.4 s) · chapter E (z = 12000)
- *Action:* Colour wipe: murky to blue travelling away from the lake; glass swaps murky→clear; an editor trend line falls (no numbers).
- *Camera:* Pull out (dist 1500 → 2300) to reveal the whole bend, roll 0 → -4.
- *Transition:* Fly-through whoosh to chapter F (z 15000).
- *Continuity:* From here the river is always river blue #2F7FBF.
- *Fact check:* Simplified: decline also tied to later water treatment. No numbers.

**CHI-S22** · `98.36–104.40 s` (6.0 s) · chapter F (z = 15000)
- *Action:* Diagram builds left to right; the bump wobbles like rubber; a small horse-cart icon bumps over it.
- *Camera:* Slow truck right-to-left across the cross-section.
- *Transition:* Continue on same diagram into S23.
- *Continuity:* Lake always on the right, Mississippi side on the left, in every diagram.
- *Fact check:* Qualitative only; do not add elevations.

**CHI-S23** · `104.75–110.99 s` (6.2 s) · chapter F (z = 15000)
- *Action:* Notch carves out (mask wipe), water level equalises and flows left; flow arrows added in edit (left only).
- *Camera:* Hold, then slight push into the notch.
- *Transition:* Morph cut to S24 bathtub.
- *Continuity:* Arrows must only point away from the lake (style bible p. 30).
- *Fact check:* Correct in outline.

**CHI-S24** · `111.34–115.02 s` (3.7 s) · chapter F (z = 15000)
- *Action:* Plug pops out; swirl forms; on 'bigger drain' the tub shrinks into a mini Chicago and the drain becomes the canal line.
- *Camera:* Pull back dramatically (dist 1300 → 3200) for the scale reveal.
- *Transition:* Fly-through whoosh to chapter G (z 18000), bright modern grade.
- *Continuity:* Mini map matches S14 layout.
- *Fact check:* Analogy only.

**CHI-S25** · `115.82–118.70 s` (2.9 s) · chapter G (z = 18000)
- *Action:* Optional then/now wipe from the 1900 plate to the modern plate; streaks flow.
- *Camera:* Mirror of S01: wide tilted start, slow dolly in.
- *Transition:* Cut underwater to S26.
- *Continuity:* Flow direction matches S21.
- *Fact check:* Correct: still reversed (managed by locks and structures).

**CHI-S26** · `119.05–125.93 s` (6.9 s) · chapter G (z = 18000)
- *Action:* Carp swim cycle toward barrier; on 'electric fence' pulses flicker and the lead carp does a comic double-take and U-turn (no harm shown).
- *Camera:* Tracking with the school (target.x follows), then hold on the barrier.
- *Transition:* Cut to S27.
- *Continuity:* Carp keep low-set eyes. Fish are deterred, never shown hurt.
- *Fact check:* Partly correct: barriers run by the US Army Corps of Engineers; consider 'they built' phrasing.

**CHI-S27** · `126.28–130.00 s` (3.7 s) · chapter G (z = 18000)
- *Action:* Carp leap in slow arc; splash; freeze frame on the apex for the button.
- *Camera:* Slow push then final gentle stop (tension 0), as in the engine's last key.
- *Transition:* Hold 1 s, fade to end card.
- *Continuity:* Ending mirrors the opening framing.
- *Fact check:* Rhetorical close.

## 8. Quality assurance and revision instructions

Before animation, run the style bible's page 33 checks on every asset and scene: style, identity, story fit, anatomy, world, composition, production and continuity. Checks specific to this story:

- [ ] The river is murky olive-brown in every shot before S21 and river blue from S21 on. No shot breaks this rule.
- [ ] Flow direction is consistent: toward the lake (screen right) before S20 and away from the lake (screen left) after. Diagram arrows never contradict this.
- [ ] PROP-206 is the identical twig in S01, S11 and S20 (fork shape, single leaf, dot eyes).
- [ ] CHAR-201 stays a fictional stand-in. It is not captioned as a real named person unless a likeness is approved separately.
- [ ] No death numbers, sick people or bodies anywhere in S04 or S21.
- [ ] The map in S14 and the mini map in S24 are traced from a verified outline before release.
- [ ] In-world cartoons (CART-201, CART-202) are ink-and-cream only and visibly original, with no imitation of a real period cartoonist's signature style.
- [ ] The carp in S26 and S27 have low-set eyes and are never shown harmed.
- [ ] There are no modern objects before chapter G, and no period clothing on CHAR-209.

**Repair prompt template** (style bible p. 36, #05):

```text
Compare the attached candidate with the attached approved reference [ASSET ID]. Change only [FAILED ATTRIBUTE]. Keep the identity, era, wardrobe, palette, composition and every other approved detail unchanged. Original hand-drawn premium 2D editorial cartoon illustration for an animated documentary/SaaS explainer. Bold variable-weight near-black ink contours, smooth organic rounded shapes, clear silhouettes, expressive simplified forms, rich saturated colour blocks, controlled cel-painted shadow shapes, small purposeful glossy highlights, subtle surface detail, convincing perspective and graphic depth. Clean commercial illustration finish, readable at thumbnail size, with a playful but story-appropriate tone. Render as stylized illustration, never photography or plastic 3D. No text, lettering, numbers, logos or watermark; no modern anachronisms; no cropped limbs, duplicated anatomy, extra fingers, incoherent perspective or excessive texture.
```

**Unresolved limitations.** No images were generated in this session because Gemini is not connected. Every asset is a proposal until you generate and approve it. Timecodes come from the generated voiceover; regenerate it if the narration changes. The fact-check rows in section 1 still need to be checked against sources.
