# Ghost species, direction C: "GREEN-EYE FAMILY" (agent report)

Step: species-c, workflow wf_7f7cb2ddfc97ddca, 2026-11-16.
Direction C gives the eight ghosts eight different bodies. The one thing they share is the owner-approved acid-green eye pair, the same eyes as the margin hint. It sits between direction A (the torn-slit eye kept on every ghost) and direction B (eight ghosts with nothing in common).

Course correction applied mid-run: the owner dropped the flashlight and the lights-off page. Everything on my sheets therefore plays on the lights-on page: cream paper on the violet room, the whole contract readable, flagged quotes with the thin slime underline, and a 116 x 94 margin box per ghost. No sheet shows a dark page or a beam. The 150 px dark gutter from the brief is not used.

## Files

All work files are in `G:\Kiroween2026\mockups\ghosts\c-green-eyes\`.

PNG sheets. Each one is 1600 x 1000 at true size; the `@2x` copy is 3200 x 2000 for zooming in.

| File | What it shows |
|---|---|
| `c-00-family.png` | Overview: the line-up of all 8, the family trait (8 face crops with identical eyes), and open decision 2 on a true-size lit page |
| `c-01-leech.png` | 1 THE LEECH (money) |
| `c-02-chain-wraith.png` | 2 THE CHAIN WRAITH (lock) |
| `c-03-shapeshifter.png` | 3 THE SHAPESHIFTER (rules) |
| `c-04-deadweight.png` | 4 THE DEADWEIGHT (risk) |
| `c-05-snatcher.png` | 5 THE SNATCHER (rights) |
| `c-06-hanging-judge.png` | 6 THE HANGING JUDGE (dispute) |
| `c-07-hourglass.png` | 7 THE HOURGLASS (deadline) |
| `c-08-fog.png` | 8 THE FOG (vague) |
| `c-09-actual-size-page.png` | The sample lease at true size (17 px text, 27 px lines, 494 px column, 116 x 94 box) with all 8 species in their margin boxes, including two leeches and two deadweights |

Each species sheet has six panels:
- LOOK: the hero drawing.
- 1 ENTERS: where it comes from.
- 2 REVEAL: the action that acts out the clause.
- 3 SETTLES: where it stays (decision 2).
- 4 EXORCISED: the result after the hold.
- ACTUAL SIZE: the lit page at 17/27 px with the ghost in its 116 x 94 box, plus the box in three states (WAITING, SHOWN, EXORCISED).

Source, all drawn in code on canvas 2D, with no images, no third-party art and no new fonts:
- `sheet.html`: entry page. Use `?s=family|leech|wraith|squid|gargoyle|hand|judge|hourglass|fog|page|test`.
- `lib.js`: copy of `mockups/comic/lib.js` (palette C, seeded random, wobbly rectangles).
- `ink.js`: comic inking helpers:
  - cel shading in flat bands with a light-side highlight;
  - off-register colour plates;
  - a keyline that is heavier on the side away from the light;
  - light halftone and feathering only inside ghost shadows;
  - tubes for worms, fingers, tentacles and fog;
  - chains, text layout with word boxes, the lit page, comic lettering;
  - the hold ring;
  - `eyes()` (the family trait, geometry copied from `hintEyes()` in `mockups/v1b/dark/ui.js`) and `peek()` (the waiting state).
- `species.js`: the 8 bodies and their props (padlock, pen nib, weight, gavel, wig, bench).
- `acts.js`: the four storyboard scenes per species. Quotes and key words are copied verbatim from `mockups/v1b/ghosts.js`.
- `sheet.js`: sheet layouts.
- `tools/cdp.mjs`: copy of the v1b driver, changed as follows:
  - port 9353;
  - profile `G:/Kiroween2026/mockups/_chrome_profile_ghosts_c`;
  - killMine only matches `*_chrome_profile_ghosts_c*`;
  - output goes to my folder;
  - new `nav` step that waits for `document.title === 'done'`, and a `file` option on shots.
- `tools/*.json`: the step files.
- `shots/`: my review renders and zoomed crops (`s-*` full sheets, `t-*` body tests, `z-*` zooms).

To re-render, run in `G:\Kiroween2026\mockups\ghosts\c-green-eyes`: `node tools/cdp.mjs "file:///G:/Kiroween2026/mockups/ghosts/c-green-eyes/sheet.html" f tools/s-final.json`. Set `DPR=2` with `tools/s-final2x.json` for the @2x set.

Checks:
- Every render, 10 sheets at 1x and 10 at 2x plus the review passes, reported `PAGE LOGS: none`: no console errors, warnings or exceptions.
- I looked at every sheet and at zoomed crops of the reveal panels. I iterated on the details listed in "How I reviewed my renders" below.
- I wrote nothing outside `G:\Kiroween2026`. I did not touch `mockups/v1b/`, `.kiro/steering/`, or the A and B folders.

## The two open decisions

### Decision 1: shared trait or eight distinct ghosts? Direction C's answer: share the green eyes only

- Every species has the same eye pair: same almond shape, same acid green, same vertical slit pupil, same faint glow. On every sheet it is drawn from one function at whatever size the body needs. The "THE FAMILY TRAIT" panel on `c-00-family.png` crops all 8 faces so the eyes come out the same size, which proves it at a glance.
- Margin views have a floor size for the eyes. At 116 x 94 they never shrink below the hint size, so the family stays recognisable on the page.
- The eyes have a job in the product beyond decoration:
  1. WAITING: before a ghost shows itself, only its eyes peek out of a small patch of shadow in its margin box. This is the owner-approved green-eye hint, moved onto the lit page now that the dark page is gone.
  2. SHOWN: the body appears around the same eyes.
  3. EXORCISED: the same eyes are shut. "Eyes shut = done" reads the same for every species, even at margin size, while the body shows the species-specific result.
- Why this middle path:
  - Eight bodies with eight silhouettes and eight colour schemes answer the owner's complaint that the ghosts are too much alike more strongly than A does.
  - The eyes keep the set reading as one product and one family, which B gives up.
  - The torn slit is not used anywhere in C. The waiting patch is a flat shadow, not a tear, so the difference from A stays visible.

### Decision 2: where does the ghost stay after its reveal? Direction C's answer: back in its margin box

- The reveal action plays beside the clause, around the block, or in the gaps between lines. Then the ghost goes back to its own 116 x 94 margin box beside the clause and stays there. Nothing stays on the words. The clause keeps only the thin underline: the slime line on the quote and red under the key words, matching the lit-page rule.
- The same perched drawing is the lit-page marker. The ghost you saw act is the thing you click, and the box tells you which species it is.
- After the exorcism, the box keeps the species result (snapped chain, shrivelled leech, rubble) with the eyes shut, so the page records what was done.
- Where it is shown:
  - panel 3 of every species sheet ("SETTLES IN ITS MARGIN BOX · TEXT STAYS CLEAR");
  - the "OPEN DECISION 2" panel on `c-00-family.png`, with three real clauses at true size in the three states;
  - `c-09-actual-size-page.png`, the whole page.
- One rule this forced: a ghost acts on the clause only through an "echo", never on the words. The echo is a stream, a ribbon, sand or chain in the gaps, or a ghost copy of the words pulled into the margin. The contract words never move and are never covered. The owner's hold choice is also used: a thin ring with a clear centre on the clause, and "HOLD TO EXORCISE" in the margin beside the ghost.

## The eight species

The palette is v1b palette C throughout: violet darks, yellow, red and orange, acid-green accents. Each species has its own main colour, so the eight differ by colour as well as silhouette: red, mint white, violet, orange, pink, cream and black, yellow sand, lilac.

### 1. THE LEECH · money flowing out (§3 and §4 of the sample lease)
- Look: a fat red striped leech rearing up from its rear sucker. It has a round toothed mouth and the family eyes on its forehead. A row of gold coin spots along its back shows the money it has drunk.
- Enters: crawls out of a patch of shadow in the margin.
- Reveal: drinks the money out of the figure. The underline under "$4,300." drains, and a thin red stream runs along the gap below that line into its mouth. Its body swells and its coins grow.
- Settles: coiled in its box, mouth toward the clause.
- Exorcised: pulled off ("POP!"). It lies shrivelled and grey-pink with its eyes shut, and gold coins travel back along the gap to the figure.
- Why: "bloodsucker" is the plainest picture of money leaking out of you. It also gives a clean pull-off result.

### 2. THE CHAIN WRAITH · locks you in (§2)
- Look: a mint-white shroud ghost. Its hood is a dark hollow with the family eyes. It holds a chain with a big brass padlock on its chest.
- Enters: rises through the paper from behind, with ripples on the page.
- Reveal: chains the clause shut. A chain runs around the whole paragraph, in the gaps above and below it and down the left edge, never across a line. A padlock engraved "+12 MO." snaps shut in the margin ("CLANK!").
- Settles: in its box, padlock in its hands.
- Exorcised: the chain snaps, links fly, the lock falls open, and the wraith fades with its eyes shut ("SNAP!").
- Why: the brief's own example, and auto-renewal reads as being chained for another year.

### 3. THE SHAPESHIFTER · changes the rules on you (§6)
- Look: a violet ink squid with fins. Its skin carries pink and orange blotches that keep shifting, like the rules. One tentacle holds a gold fountain-pen nib that drips red ink.
- Enters: oozes out of the words "at any time" as ink, runs along the gap and pools in the margin.
- Reveal: writes a new rule into the clause. A tentacle runs along the gap under the last line and writes "+ NEW FEE: $40 A MONTH" in red handwriting after "acceptance.", with a proofreader's caret. The printed words are untouched.
- Settles: in its box. The fake words are gone.
- Exorcised: shrinks to an ink blot with its eyes shut, and the nib snaps ("SPLAT!").
- Why: "words rewrite themselves" from the approved list, done as visible red ghost-writing beside the real text.

### 4. THE DEADWEIGHT · puts the risk on you (§5 and §8)
- Look: a crouching orange stone gargoyle with bat wings, horns, a heavy brow and fangs. It holds over its head an iron weight stamped "YOURS".
- Enters: drops in from above the page.
- Reveal: drops the whole load on you. The weight slams into the margin beside the clause. The paper dents (flat violet bands), and creases run into the margin and along the gaps above and below the clause ("THUD!").
- Settles: in its box, weight overhead.
- Exorcised: the weight splits in two, and the gargoyle crumbles to rubble with one shut-eyed fragment ("KRAK!").
- Why: "a weight crushes the text" from the approved list, kept off the text. The label says plainly whose risk it now is.

### 5. THE SNATCHER · takes your rights (§10)
- Look: a long pink spectral arm out of a ragged lilac cuff. The face is on the back of the hand: the family eyes over a stitched grin. It has long jointed fingers with red nails.
- Enters: reaches in over the paper edge.
- Reveal: pulls your things off the page. It pinches a ghost copy of "your furnishings and belongings" and pulls it into the margin, trailing a pink ribbon that runs along the gap from the real words. The real words stay.
- Settles: in its box, fingers spread.
- Exorcised: the hand goes limp with its eyes shut, and the ghost copy drifts back along the gap to its line ("FWIP!").
- Why: "a hand pulls words away" from the approved list. A hand is the most direct picture of taking.

### 6. THE HANGING JUDGE · disputes stacked against you (§9)
- Look: a gaunt lilac judge in a curly barrister wig and a black robe with white bands. He sits behind his own bench and raises a big gavel. The family eyes sit in dark sockets.
- Enters: rises up behind his bench, from below the margin.
- Reveal: the gavel cracks the page. The blow lands on the sound block in the margin. Cracks star out around it and run along the gaps above and below the clause, wrapping it, never through letters ("BANG!").
- Settles: in his box behind the bench.
- Exorcised: the gavel breaks, the wig is knocked off, and he is left bald with his eyes shut ("CRACK!").
- Why: "a gavel cracks the paper" from the approved list. The bench says the fight happens on his ground.

### 7. THE HOURGLASS · hidden deadline (example clause; the sample lease has no deadline trap)
- Look: an hourglass with bone posts and carved caps. The ghost is the sand: a yellow sand spirit with the family eyes, trapped in the top bulb, whose body pours away through the neck.
- Enters: the deadline pours out of the words. Sand runs from under "within 30 days of the charge" along the gap into a forming glass.
- Reveal: flips over and the clock starts ("TICK-TOCK!"). A yellow tag hangs off it reading "30 DAYS", so the hidden deadline is out in the open.
- Settles: upright in its box, sand running.
- Exorcised: the glass shatters, the frame topples, the sand spills, and the spirit lies in it with its eyes shut ("SHATTER!").
- Why: "a deadline turns into an hourglass" from the approved list. The tag is the useful part: it names the deadline.

### 8. THE FOG · vague on purpose (§7)
- Look: a lilac cloud bank with curl lines, two misty tendrils and wisps. The family eyes look out of a dark hollow over a slack open mouth. It has no edges, and nothing about it is pinned down.
- Enters: seeps up from between the lines. Thin wisps run along every gap of the clause into the margin.
- Reveal: wraps the vague words in fog. Wisps lie straight along the gaps above and below "reasonable times" and "any purpose Landlord deems appropriate" and close around them, and question marks puff up ("WHOOOO..."). The words stay fully visible.
- Settles: in its box.
- Exorcised: blown away. Gust lines scatter it into small puffs with its eyes shut, and the vague words stand bare ("FWOOSH!").
- Why: "fog swallows vague words" from the approved list, but the fog only wraps the words, because hiding them would break the readability rule.

## How I reviewed my renders (what changed after looking)

- The first bodies were too flat. I added:
  - feathering in the shade band;
  - a heavier keyline on the side away from the light;
  - a rear sucker and a bigger mouth for the leech;
  - a bench for the judge;
  - a night-filled glass and a ghost-shaped sand spirit for the hourglass;
  - thicker, jointed fingers and a stitched grin for the snatcher;
  - curl lines for the fog.
- At margin size the eyes shrank to dots. I added a floor so the eyes never get smaller than the hint size.
- Several actions first crossed the text:
  - leech stream over "Tenant";
  - fog wisps and hand ribbon over words;
  - sand over the next line;
  - cracks through lines;
  - coin and return arcs over words.
  I rerouted all of them into the gaps between lines or the margin.
- The actual-size view first used a fade where the column was cropped. I replaced it with a torn edge.
- On the true-size page, short clauses made boxes overlap and labels cover ghosts. Boxes are now nudged down, and the names sit outside the paper.

## Chinese gloss of every English text on the sheets (中文对照)

### Header and frame text on every species sheet

| English | 中文 |
|---|---|
| 1 … 8 (round badge) | 第 1 至 8 种 |
| DIRECTION C · GREEN-EYE FAMILY | 方案 C · 绿眼家族 |
| ONLY SHARED TRAIT: THESE EYES | 唯一的共同点：这双眼睛 |
| TRAP TYPE n OF 8 · MONEY / LOCK / RULES / RISK / RIGHTS / DISPUTE / DEADLINE / VAGUE | 第 n 类陷阱（共 8 类）· 钱 / 锁定 / 改规则 / 风险 / 权利 / 争议 / 期限 / 含糊 |
| LOOK | 外形 |
| THE FAMILY EYES: THE SAME ON ALL 8 | 家族之眼：8 种鬼都一样 |
| 116 × 94 | 116 × 94 像素（页边标记框的大小） |
| HOLD TO EXORCISE | 按住驱鬼 |
| ACTUAL SIZE · LIGHTS-ON PAGE | 实际大小 · 开灯页 |
| WAITING / SHOWN / EXORCISED | 等待中（只露眼睛） / 已现形 / 已驱走 |
| EXAMPLE CLAUSE, NOT IN THE SAMPLE LEASE | 示例条款，样例租约里没有 |

### Names and trap types

| English | 中文 |
|---|---|
| THE LEECH · MONEY FLOWING OUT | 吸血蛭 · 钱往外流 |
| THE CHAIN WRAITH · LOCKS YOU IN | 锁链怨灵 · 把你锁住 |
| THE SHAPESHIFTER · CHANGES THE RULES ON YOU | 变形墨鱼（变形怪）· 随时改规则 |
| THE DEADWEIGHT · PUTS THE RISK ON YOU | 压死鬼（扛重物的石像鬼）· 把风险压给你 |
| THE SNATCHER · TAKES YOUR RIGHTS | 抢夺之手 · 拿走你的权利 |
| THE HANGING JUDGE · DISPUTES STACKED AGAINST YOU | 绞刑法官 · 争议规则对你不利 |
| THE HOURGLASS · HIDDEN DEADLINE | 沙漏鬼 · 藏起来的期限 |
| THE FOG · VAGUE ON PURPOSE | 迷雾 · 故意说得含糊 |

### Hero callouts (one per species)

| English | 中文 |
|---|---|
| GOLD SPOTS: THE MONEY IT HAS DRUNK | 金色斑点：它喝下去的钱 |
| THE PADLOCK: IT KEEPS YOU LOCKED IN | 挂锁：把你锁在合同里 |
| ITS SKIN KEEPS CHANGING, LIKE THE RULES | 它的皮肤一直在变，就像规则 |
| THE LOAD IT DUMPS ON YOU (weight stamped YOURS) | 它扔给你的重担（重物上写着"归你"） |
| LONG FINGERS FOR TAKING WHAT IS YOURS | 长手指，专拿属于你的东西 |
| HIS BENCH, HIS GAVEL: THE FIGHT IS ON HIS GROUND | 他的审判席、他的法槌：官司在他的地盘上打 |
| THE SAND IS THE GHOST: YOUR TIME RUNNING OUT | 沙子就是鬼：你的时间在流走 |
| NO EDGES: NOTHING IS PINNED DOWN | 没有边界：什么都说不准 |

### Storyboard captions

| English | 中文 |
|---|---|
| **Leech** 1 ENTERS: CRAWLS OUT OF ITS PATCH OF SHADOW | 1 登场：从页边那片阴影里爬出来 |
| 2 REVEAL: DRINKS THE MONEY OUT OF THE FIGURE | 2 现形：把金额里的钱吸走 |
| 3 SETTLES IN ITS MARGIN BOX · TEXT STAYS CLEAR | 3 回到页边的标记框里 · 正文保持清楚 |
| 4 EXORCISED: PULLED OFF, THE MONEY POURS BACK | 4 驱走：被拔下来，钱流回去 |
| **Chain Wraith** 1 ENTERS: RISES THROUGH THE PAPER FROM BEHIND | 1 登场：从纸背面穿上来 |
| 2 REVEAL: CHAINS THE CLAUSE SHUT, +12 MONTHS | 2 现形：用锁链把条款锁死，再加 12 个月 |
| 4 EXORCISED: THE CHAIN SNAPS, THE LOCK FALLS OPEN | 4 驱走：锁链断开，锁掉下来打开 |
| **Shapeshifter** 1 ENTERS: OOZES OUT OF THE WORDS AS INK | 1 登场：化成墨水从字里渗出来 |
| 2 REVEAL: WRITES A NEW RULE INTO THE CLAUSE | 2 现形：往条款里写一条新规则 |
| 3 SETTLES IN ITS MARGIN BOX · THE FAKE WORDS GO | 3 回到页边框里 · 假字消失 |
| 4 EXORCISED: SHRINKS TO A BLOT, THE PEN SNAPS | 4 驱走：缩成一滴墨迹，笔尖折断 |
| **Deadweight** 1 ENTERS: DROPS IN FROM ABOVE THE PAGE | 1 登场：从页面上方掉下来 |
| 2 REVEAL: DROPS THE WHOLE LOAD ON YOU | 2 现形：把整个重担砸给你 |
| 4 EXORCISED: THE WEIGHT SPLITS, IT CRUMBLES | 4 驱走：重物裂成两半，它碎成石块 |
| **Snatcher** 1 ENTERS: REACHES IN OVER THE PAPER EDGE | 1 登场：从纸边伸手进来 |
| 2 REVEAL: PULLS YOUR THINGS OFF THE PAGE | 2 现形：把你的东西从纸上拽走 |
| 4 EXORCISED: IT LETS GO, YOUR THINGS GO BACK | 4 驱走：它松手，你的东西回到原处 |
| **Hanging Judge** 1 ENTERS: RISES UP BEHIND HIS BENCH | 1 登场：从审判席后面升起来 |
| 2 REVEAL: THE GAVEL CRACKS THE PAGE | 2 现形：法槌把纸砸裂 |
| 4 EXORCISED: GAVEL BROKEN, WIG KNOCKED OFF | 4 驱走：法槌断了，假发被打飞 |
| **Hourglass** 1 ENTERS: THE DEADLINE POURS OUT OF THE WORDS | 1 登场：期限像沙子一样从字里流出来 |
| 2 REVEAL: FLIPS OVER, THE CLOCK STARTS | 2 现形：沙漏翻过来，开始计时 |
| 4 EXORCISED: THE GLASS SHATTERS, TIME SPILLS | 4 驱走：玻璃碎了，时间（沙子）洒出来 |
| **Fog** 1 ENTERS: SEEPS UP FROM BETWEEN THE LINES | 1 登场：从行与行之间渗出来 |
| 2 REVEAL: WRAPS THE VAGUE WORDS IN FOG | 2 现形：用雾把含糊的词包起来 |
| 4 EXORCISED: BLOWN AWAY, THE WORDS STAND BARE | 4 驱走：雾被吹散，那几个词露出原样 |

### Words inside the pictures (sound effects and props)

| English | 中文 |
|---|---|
| SHLURRP! / POP! | 吸溜！/ 啵！（拔下来） |
| RATTLE... / CLANK! / SNAP! | 哗啦啦（锁链声）/ 咔嚓（上锁）/ 啪（断开） |
| +12 MO. (on the padlock) | 再加 12 个月 |
| SKRITCH! / SPLAT! | 唰唰（写字声）/ 啪嗒（变成墨迹） |
| + NEW FEE: $40 A MONTH (red ghost handwriting) | 新增费用：每月 40 美元（鬼用红笔写上去的假规则，不是合同原文） |
| THUD! / KRAK! / YOURS | 咚！/ 咔啦（碎裂）/ 归你 |
| SNATCH! / FWIP! / your furnishings and belongings | 抢！/ 嗖（松手）/ 你的家具和个人物品 |
| BANG! / CRACK! | 砰！/ 咔嚓（法槌折断） |
| TICK-TOCK! / 30 DAYS / SHATTER! | 滴答！/ 30 天 / 哗啦（玻璃碎） |
| WHOOOO... / ? / FWOOSH! | 呜呜……（雾的声音）/ 问号 / 呼（吹散） |

### Family sheet (c-00-family.png)

| English | 中文 |
|---|---|
| THE GREEN-EYE FAMILY · DIRECTION C | 绿眼家族 · 方案 C |
| EIGHT DIFFERENT BODIES, ONE PER TRAP TYPE. THE ONLY THING THEY SHARE: THE SAME ACID-GREEN EYES. | 八种不同的身体，每类陷阱一种。它们唯一的共同点：同一双酸绿色眼睛。 |
| THE LINE-UP | 全家福（一字排开） |
| THE FAMILY TRAIT | 家族特征 |
| EIGHT FACES, ONE PAIR OF EYES. SAME SHAPE, SAME ACID GREEN, SAME SLIT PUPIL, DRAWN AT THE SAME SIZE IN EVERY CROP BELOW. | 八张脸，一双眼睛。形状一样、酸绿色一样、竖瞳一样，下面每张小图里的眼睛画得一样大。 |
| BEFORE A GHOST SHOWS ITSELF, ONLY THE EYES PEEK OUT OF ITS MARGIN BOX. AFTER THE EXORCISM THE SAME EYES ARE SHUT. | 鬼现形之前，页边框里只露出这双眼睛；驱鬼之后，同一双眼睛闭上。 |
| OPEN DECISION 2 · WHERE THE GHOST STAYS: BACK IN ITS MARGIN BOX | 待定问题 2 · 鬼现形后待在哪：回到它的页边框里 |
| EVERY ACTION PLAYS BESIDE THE CLAUSE OR IN THE GAPS BETWEEN LINES, THEN THE GHOST GOES BACK TO ITS BOX AND STAYS THERE. NOTHING STAYS ON THE WORDS. | 每个现形动作都在条款旁边或行间空隙里演，演完鬼回到自己的框里待着。字上面什么都不留。 |
| WAITING · ONLY ITS EYES, PEEKING FROM THE MARGIN BOX | 等待中 · 只有眼睛从页边框里往外看 |
| SHOWN · AFTER ITS ACTION IT SITS IN THE BOX. THE CLAUSE KEEPS A THIN UNDERLINE. | 已现形 · 演完动作后坐在框里，条款只留一条细下划线 |
| EXORCISED · THE RESULT STAYS IN THE BOX, EYES SHUT | 已驱走 · 驱鬼后的样子留在框里，眼睛闭上 |

### Actual-size page sheet (c-09-actual-size-page.png)

| English | 中文 |
|---|---|
| ACTUAL SIZE: THE LIGHTS-ON PAGE · DIRECTION C | 实际大小：开灯页 · 方案 C |
| THE SAMPLE LEASE AT TRUE SIZE (17 PX TEXT, 27 PX LINES, 494 PX COLUMN, 116 × 94 MARGIN BOX). TWO LEECHES AND TWO DEADWEIGHTS: A SPECIES CAN REPEAT. | 样例租约按真实大小显示（字 17 像素、行高 27 像素、正文宽 494 像素、页边框 116×94）。这里有两只吸血蛭、两只压死鬼：同一种鬼可以出现多次。 |
| CHAIN WRAITH / LEECH / DEADWEIGHT / SHAPESHIFTER / FOG / HANGING JUDGE / SNATCHER / HOURGLASS | 锁链怨灵 / 吸血蛭 / 压死鬼 / 变形墨鱼 / 迷雾 / 绞刑法官 / 抢夺之手 / 沙漏鬼 |
| WAITING (EYES ONLY) / EXORCISED | 等待中（只露眼睛）/ 已驱走 |
| EXAMPLE CLAUSE, NOT IN THE SAMPLE LEASE (IT HAS NO DEADLINE TRAP) | 示例条款，样例租约里没有（租约里没有期限类陷阱） |

### Contract text shown in the panels (meaning only)

| Clause | 中文大意 |
|---|---|
| 1. PARTIES | 1. 双方：本租约由房东 Maple Court Holdings LLC 与签字的租客就上述房屋订立。 |
| 2. TERM AND RENEWAL | 2. 租期与续租：首期 12 个月；除非租客在当期结束前至少 90 天书面通知不续，否则自动再续 12 个月。 |
| 3. RENT | 3. 房租：每月 2,150 美元，每月 1 日交；1 日下午 5 点后收到就收 95 美元滞纳金，之后每天再加 25 美元，直到付清。 |
| 4. SECURITY DEPOSIT | 4. 押金：租客交押金 4,300 美元；租客同意押金不退，退租时房东作为清洁和管理费扣下，不管房子状况如何。 |
| 5. REPAIRS | 5. 维修：房屋的所有维修都由租客负责，包括水管、暖气和电器，不管损坏原因是什么。 |
| 6. COMMUNITY RULES | 6. 社区规定：房东可以随时修改社区规定；修改贴到租赁办公室就生效，租客继续住着就算接受。 |
| 7. ENTRY | 7. 进屋：房东可以在"合理的时间"、为房东认为合适的任何目的进入房屋。 |
| 8. WAIVER | 8. 免责：租客放弃对房东的一切人身、财产损失索赔，包括房东自己的过失造成的。 |
| 9. DISPUTES | 9. 争议：租约下的任何争议都在亚利桑那州马里科帕县通过有约束力的仲裁解决；租客放弃陪审团审判和参加集体诉讼的权利。 |
| 10. PHOTOGRAPHS | 10. 照片：租客授予房东永久、免费的许可，可以拍摄房屋（包括租客的家具和个人物品）并用于营销。 |
| Example 5. PAYMENT | 示例 5. 付款：你授权我们在每个计费周期开始时从你的付款方式扣款。 |
| Example 6 / 11. BILLING ERRORS | 示例 6（整页图里编号为 11）. 账单错误：任何账单错误必须在扣款后 30 天内书面告诉我们；过了期限，扣款就是最终的，你不能再提异议。 |
| Example 7. CANCELLATION | 示例 7. 取消：你可以随时在账户设置里取消。 |

## Known weaknesses

- **Drawn in code only.**
  - Anatomy is simple and poses are stiff.
  - The shading is one cel trick with a single light, so some shapes (the robe, the weight) look more flat-cut than sculpted.
  - Next to an illustrator's work this is a mid-level comic finish, not Awwwards level.
- **Fine detail is lost at margin size.** In the 116 x 94 box, the leech's coins, the squid's suckers and the wig curls simplify away. The snatcher reads as a thin pink claw and is the weakest at small size.
- **Colour.**
  - The leech (red) and the snatcher (pink) are the closest pair.
  - The judge's black robe sinks into the violet room on the hero panel.
  - The chain wraith is the most generic "ghost" silhouette of the eight.
- **Tight gaps between lines.**
  - Several actions live in the 10 px gaps between lines (leech stream, snatcher ribbon, fog wisps, sand, chain, cracks). At true size these are tight and need checking in motion. The fog wisps read more like thin tubes than fog.
  - Exorcise results that travel back (coins, the ghost copy of the words) also use those gaps.
- **The Shapeshifter's red "+ NEW FEE: $40 A MONTH"** is invented ghost-writing. Even in red handwriting that disappears afterwards, a user could mistake it for contract text. A safer alternative is a placeholder such as "+ NEW RULE ???".
- **The Hourglass**
  - It needs an example clause, because the sample lease has no deadline trap.
  - Its flip action is the weakest of the eight reveals. The "30 DAYS" tag carries the meaning.
  - Its shattered state is hard to read at 116 x 94.
- **Short clauses.** A 2-line clause (54 px) is shorter than the 94 px box. On the true-size page the boxes are nudged down so they never overlap, which means some boxes sit lower than their clause. The real page needs a rule for this: more space, or a smaller box for short clauses.
- **The hold ring** (the owner's thin-ring choice) still crosses the letters of one word while held.
- **The family trait lost part of its story with the dark page.** Without the dark page, the eyes no longer glow out of darkness. On cream paper they peek out of a small patch of shadow, which is less striking than in the dark.
- **Names.** Species names replace several per-clause names from `ghosts.js`:
  - THE FEE FIEND (§3) is now a LEECH;
  - THE BOILER BANSHEE (§5) and THE NIGHT HAG (§8) are now DEADWEIGHTs;
  - THE LURKER (§7) is now THE FOG;
  - THE SOUL SNATCHER (§10) is now THE SNATCHER.

  If per-ghost names are wanted, each clause could keep its own name as a subtitle under the species name.
- **Not yet covered:** mobile layout and motion. This is phase one only.
