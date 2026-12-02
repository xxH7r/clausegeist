# Ghost species, direction A: "EYE FAMILY" (agent report)

Agent: species-a (direction A). Date: 2026-11-16.
Brief: design the 8 ghost species as static setting sheets. Direction A keeps today's "eye in a torn slit" as the shared family trait of all 8 species (open decision 1 answered with "the eye stays"). The species differ by body, props, colour, pupil, reveal action and exorcise result. Open decision 2 (where a ghost stays after its reveal) is answered with my own pick and shown on a sheet.

Course correction applied mid-run (owner, 2026-11-16): the flashlight and the lights-off page are dropped. Everything on my sheets happens on the lights-on page (cream paper on the violet room, flagged clauses marked in the right margin, 116 x 94 marker box). No beam and no dark page appear on any sheet.

## Files

All under `G:\Kiroween2026\mockups\ghosts\a-eye-family\`.

PNG sheets (rendered at device scale 1, so the 1:1 crops really are product size):

| File | What it shows |
|---|---|
| `a-00-family.png` | Overview: the shared slit and eye, the 8 pupils side by side, the 8 heroes in a lineup, and all 8 at 116 x 94 (at rest and exorcised). Start here. |
| `a-01-chain-wraith.png` | 01 THE CHAIN WRAITH (lock) |
| `a-02-leech.png` | 02 THE LEECH (money) |
| `a-03-shapeshifter.png` | 03 THE SHAPESHIFTER (rules) |
| `a-04-dead-weight.png` | 04 THE DEAD WEIGHT (risk) |
| `a-05-soul-snatcher.png` | 05 THE SOUL SNATCHER (rights) |
| `a-06-hanging-judge.png` | 06 THE HANGING JUDGE (dispute) |
| `a-07-hourglass-ghoul.png` | 07 THE HOURGLASS GHOUL (deadline; uses an example clause) |
| `a-08-fog-lurker.png` | 08 THE FOG LURKER (vague) |
| `a-09-where-it-stays.png` | Open decision 2: my pick, the rule drawn on the page, three alternatives I did not pick, and the whole lights-on page at 1:1 with the sample lease's 9 ghosts (at rest, and later with one opened and three exorcised). |

Every species sheet has the same layout: name, trap type and pupil in the header; THE LOOK (large hero drawing with labelled parts); AT PRODUCT SIZE 1:1 (the real lights-on page crop with the ghost in its box, plus the box at rest, after the reveal and exorcised); then four 1:1 page panels: 1 reveal, it enters; 2 reveal, it acts out the clause; 3 where it stays; 4 hold to exorcise. Every English label on the sheets carries a Chinese line under it.

Source (open `sheet.html` from file://; it needs internet for the Google Fonts):
- `sheet.html`: page shell. URL options: `?sp=lock,money` (only some species), `?part=cards|family|stays`.
- `lib.js`: copy of `mockups/comic/lib.js` (palette C, seeded random, wobbly shapes, plates).
- `kit.js`: shared drawing kit. `SH.blob` turns any drawn shape into a solid, shaded volume (a distance field becomes height, then light, then four flat colour bands, hatching only in the core shadow, a reflected rim light and a brush keyline thicker on the dark side). `EYE` is the family eyeball, adapted from `mockups/v1b/lit/eye.js`, with a pupil shape and iris style per species. `SLIT` is the family torn slit and the sewn-shut seam, adapted from `mockups/v1b/lit/marker.js`. `TXT` lays out clause text and finds phrase positions. `UI` holds comic words, tags and callouts.
- `props.js`: palettes, the 8 eye specs, chains, ghost matter, coins, motion marks, the hero backdrop, the lights-on page crop (17px Libre Caslon, line-height 1.64, 15px between clauses, 120px margin, 116 x 94 box, all measured from `mockups/v1b/lit/lit.css`) and the agreed hold ring (thin ring, clear centre, words beside it).
- `sp-lock.js`, `sp-money.js`, `sp-rules.js`, `sp-risk.js`, `sp-rights.js`, `sp-dispute.js`, `sp-deadline.js`, `sp-vague.js`: one file per species (creature, hero, margin figure, exorcised remnant, four story panels, captions).
- `sheet.js` (species cards) and `sheet2.js` (overview and decision-2 sheets).
- `test.html`: scratch smoke test of the kit.
- `tools/cdp.mjs`: Chrome driver copied from `mockups/v1b/dark/tools/cdp.mjs`; port 9351, profile `mockups/_chrome_profile_ghosts_a` (kept out of the repo), kills only its own Chrome; added `waitFor`, `shotSel` and `dir` steps. `tools/s-export.json` writes the ten PNGs; `tools/s-cards.json` writes review shots.
- `shots/`: my review screenshots, t01 to t09.

Re-render: `node tools/cdp.mjs "file:///G:/Kiroween2026/mockups/ghosts/a-eye-family/sheet.html" tools/s-export.json` with `W=1600 H=2000` (about 15 s, headless SwiftShader). The last run had no console errors, warnings or exceptions.

All art is drawn in code on canvas. Fonts: Bangers, Comic Neue, Libre Caslon Text, plus the system font Microsoft YaHei for the Chinese process labels only (the owner allowed Chinese on review material). No third-party art.

## How direction A answers the two open decisions

### Decision 1: the eye stays as the family trait
- Shared by all 8: a torn almond slit with curled lips and fibres, a black hole, one per-pixel shaded eyeball (the current one, same veins, highlight and engraving), and the same exorcised mark: the slit sewn shut with red-thread cross stitches.
- Different per species: the pupil shape (keyhole, coin slot, two pupils, little weight, camera aperture, red cat slit, hourglass, none/clouded), the iris colour, the lip colour (the lips take the material of the body: iron, flesh, ink, steel, wood, sand, fog), the body silhouette and colour, the props, the reveal action and the exorcise remnant.
- The overview sheet puts the 8 slits side by side, so the owner can judge whether "one family" still reads as eight species. At 116 x 94 the species read mainly through silhouette and body colour; the slit and eye read as the family.

### Decision 2: where a ghost stays after its reveal (my pick)
Back in its own 116 x 94 margin box, beside its clause, awake. The box is the ghost's home: the same spot at rest, after the reveal and when exorcised.
- The reveal plays once, when the user opens the clause, and it may play big, but only on the "stage": the right margin, the empty gaps between paragraphs (and the thin band between lines), and the room beside the sheet. It never lands on the words.
- After the action, the ghost shrinks back into its box and stays there, eye open. Its prop leaves no lasting mark on the page (the chain, cracks and fog go away). Only the box changes.
- Why: the moment that matters is reading the clause, and a ghost parked on the words would hide them at exactly that moment. The box also keeps every species visible in the margin, so a long contract can be scanned by trap type, and the lights-on page and the reveal use one consistent position.
- `a-09-where-it-stays.png` draws the rule on the page (yellow = home, green = stage, red dashes = words, never covered) and shows three alternatives I did not pick: A, stays on top of the clause (hides the words); B, stays big in the room beside the sheet (fights the card column, nine big ghosts crowd a long contract); C, leaves with only a plain mark (the species disappears from the margin).

## The 8 species: design rationale

| # | Name | Trap type | Body and colour | Pupil | Enters | Reveal action | Stays | Exorcise result |
|---|---|---|---|---|---|---|---|---|
| 01 | THE CHAIN WRAITH | lock (LOCKS YOU IN) | Iron padlock head in violet steel, chain arms with open manacles, a tail of ghost matter | Keyhole, teal iris | The margin tears; chains shoot out from behind the sheet, up and down the margin | Chains tie the whole clause up like a parcel through the gaps around it; the padlock snaps shut in the margin (CLANK!, CLICK!) | Padlock in its box, one chain arm hanging | The chain snaps, the shackle springs open, the slit is sewn shut (SNAP!) |
| 02 | THE LEECH | money (MONEY FLOWING OUT) | Fat, wet, ringed red leech arching like an inchworm, orange spots, your money glowing gold inside | Coin slot in a gold-coin iris | Crawls in over the paper's edge, head first (SQUELCH!) | Latches on beside the clause and drains a ghost copy of "$4,300" out of the words along the band under that line; the printed figure stays (SHLURRP!) | Fat and glowing in its box | Pulled off with a POP; the money flows back; the leech shrivels into a dry husk |
| 03 | THE SHAPESHIFTER | rules (CHANGES THE RULES ON YOU) | A living drop of glossy violet ink with drips, dashed outlines of the shapes it turns into, a steel pen-nib hand | Two pupils, split pink and teal iris (two versions) | Ink bleeds out of the words "at any time", runs along the line gap and rises in the margin (BLOOP!) | Beside the clause it scribbles over sheets of house rules: struck out, struck out, NEW! (SCRITCH!) | Ink drop in its box, outlines shifting | The nib cracks in two and the ink collapses into a puddle (CRACK!) |
| 04 | THE DEAD WEIGHT | risk (PUTS THE RISK ON YOU) | Orange cast-iron "1 TON" weight with a handle and rope, chipped paint, a heavy iron brow | A little weight, blue iris, half-closed lid | Dropped from the top of the page on its rope (WHOOSH!) | THUD: lands beside the clause; the margin dents and creases out along the empty gaps; dust | Sunk into the paper in its box, heavy-lidded | POOF: the weight turns into a feather and floats away |
| 05 | THE SOUL SNATCHER | rights (TAKES YOUR RIGHTS) | Long pale-green ghost hand with violet claws, wrist fading into ghost matter, the slit in its palm | Camera aperture, pink iris | Clawed fingers creep over the paper's edge from behind the sheet (SKRITCH...) | Pinches a ghost copy of "furnishings and belongings" out of the clause and carries it off; FLASH from the palm-eye (SNATCH!) | In its box, clutching the strip | Forced open; the words fly back home; the hand melts into smoke behind the edge (FWOOSH!) |
| 06 | THE HANGING JUDGE | dispute (DISPUTES STACKED AGAINST YOU) | Wooden gavel with brass bands wearing a powdered judge's wig, a cracked sound block | Red cat slit | Swings up from behind the sheet, wig first (ALL RISE!) | BANG: slams down beside the clause; cracks run through the margin and along the paragraph gaps, never across words | Resting on its block in its box | The handle snaps, the wig flies off, the crack in the paper is stitched shut (KRAK!) |
| 07 | THE HOURGLASS GHOUL | deadline (HIDDEN DEADLINE) | Hourglass with bone posts and violet caps; its face is in the top sand, so it sinks as time runs out; a "3 DAYS" tag | Hourglass, orange iris | A ghost copy of "three (3) days" lifts out of the words and twists into an hourglass in the margin (TICK!) | It flips itself and the sand runs; 3, 2, 1 drop out beside the clause (TICK TOCK!) | In its box, sand trickling | Laid on its side: the sand stops (CLUNK!) |
| 08 | THE FOG LURKER | vague (VAGUE ON PURPOSE) | A bank of lilac fog with tendrils; vague words ("reasonable", "appropriate", "may", "as needed") dissolving inside | None: a clouded, milky eye that never focuses | Fog seeps up out of the gaps above and below the clause (HSSSS...) | Fog wraps around the vague words; it sits in the gaps and behind the ink, so the words stay sharp (WHOOO...) | Fog in its box, milky eye | WHOOSH: blown away; the words are left sharp and clear |

Notes on the choices:
- Every action acts out what the clause does to the user, using the approved examples (chains lock, leech drains the figure, words rewrite, weight crushes, hand pulls words away, gavel cracks the paper, deadline becomes an hourglass, fog swallows vague words), adapted to the readability rule: wherever an example would touch the words, the ghost takes a ghost copy of them (leech, hand, hourglass) or works around them (chains, cracks, creases, fog behind the ink).
- Entry points vary as agreed: from behind the sheet (chains, gavel, hand), from the paper edge (leech, hand), out of the words (ink, hourglass, fog), from the top of the page (weight).
- Exorcising is the same hold for every species (the agreed thin ring that fills, words beside the ghost). Only the result differs; every result ends with the family mark, the sewn slit, plus a small remnant in the box (snapped link, dry husk, half nib with an ink spot, feather, wisp of ghost matter, broken handle, hourglass on its side, wisp of fog).
- Strength tags (WEAK, MEDIUM, STRONG) stay under the figure as on lit.html.
- Names: I kept THE CHAIN WRAITH, THE LEECH, THE SHAPESHIFTER, THE SOUL SNATCHER and THE HANGING JUDGE, and added THE DEAD WEIGHT, THE HOURGLASS GHOUL and THE FOG LURKER (from THE LURKER). With one species per trap type, the lease's FEE FIEND would become a second LEECH, and THE BOILER BANSHEE and THE NIGHT HAG would both become THE DEAD WEIGHT. Whether ghosts keep individual names on top of the species name is for the owner.
- No ghost text calls a clause illegal, void or unenforceable, and the sheets say "Not legal advice". The counter wording on the page sheet is "9 GHOSTS FOUND · n EXORCISED".

## Chinese gloss of every English text on the sheets

The sheets already print a Chinese line under most labels; this list is complete for the report.

### Repeated on every species sheet
- DIRECTION A · EYE FAMILY: 方向 A · 眼睛家族
- Family trait: a torn slit + one eye. This species' pupil: …: 家族特征：撕开的裂缝 + 一只眼。这一种的瞳孔：……
- THE LOOK: 形象
- TORN SLIT + ONE EYE (FAMILY MARK): 撕开的裂缝 + 一只眼（家族特征）
- AT PRODUCT SIZE 1:1 · LIGHTS-ON PAGE: 产品实际尺寸 1:1 · 开灯页
- At rest: its 116 × 94 margin box, as on lit.html. Type, column and margin are real size.: 平时：页边 116×94 的小框（和现在开灯页一样）。字号、栏宽、页边都是真实尺寸。
- AT REST / AFTER ITS REVEAL / EXORCISED: 平时 / 现形之后 / 驱走之后
- Dashed line = the 116 × 94 box (not drawn in the product).: 虚线是 116×94 的小框（产品里不画出来）。
- Panels 1-4 below are the real lights-on page at 1:1. The reveal plays once, when the user opens the clause; then the ghost goes back to its box.: 下面 1-4 格都是开灯页的真实尺寸。用户打开这条条款时，现形动作播一次，然后鬼回到自己的小框里。
- 1 · REVEAL: IT ENTERS: 现形：出场
- 2 · REVEAL: IT ACTS OUT THE CLAUSE: 现形：演出条款的意思
- 3 · AFTER THE REVEAL: WHERE IT STAYS: 现形之后：停在哪里
- 4 · HOLD TO EXORCISE: 按住驱鬼
- HOLD TO EXORCISE (beside the ring): 按住驱鬼
- WEAK / MEDIUM / STRONG (tag under a ghost): 弱 / 中 / 强
- EXORCISED (tag under a ghost): 已驱走
- Not legal advice · sample lease written for this demo · art made in code (canvas): 不是法律意见 · 样例租约是为这次演示写的 · 图全部用代码画（canvas）

### 01 THE CHAIN WRAITH
- THE CHAIN WRAITH: 锁链怨灵. LOCKS YOU IN: 把你锁住. Pupil KEYHOLE: 锁孔
- HEAD: AN IRON PADLOCK: 头：一把铁挂锁. ARMS: CHAINS: 手臂：锁链. HANDS: OPEN MANACLES: 手：张开的镣铐. BODY: GHOST MATTER: 身体：幽灵质. PUPIL: A KEYHOLE: 瞳孔：锁孔形
- CLANK!: 哐啷！ CLICK!: 咔哒！ SNAP!: 啪（崩断）！
- Captions: The margin tears open. Chains shoot out from behind the sheet, up and down the margin.: 页边撕开一道口子，锁链从纸背后射出来，沿页边上下窜。/ The chains tie the whole clause up like a parcel, through the gaps around the words. The padlock snaps shut.: 锁链穿过字周围的空隙，把整条条款像包裹一样捆住，挂锁"咔"地锁上。/ The chains pull back. It sits in its margin box, awake, one chain arm hanging.: 锁链收回。它回到页边自己的小框里，醒着，垂着一条锁链手臂。/ Hold: the chain snaps, the shackle springs open, the slit is sewn shut.: 按住：锁链崩断，锁扣弹开，裂缝被缝上。

### 02 THE LEECH
- THE LEECH: 吸血水蛭. MONEY FLOWING OUT: 钱往外流. Pupil COIN SLOT: 投币口
- PUPIL: A COIN SLOT: 瞳孔：投币口. YOUR MONEY, GLOWING INSIDE: 你的钱，在它肚子里发光. HEAD SUCKER: DRINKS FROM THE TOP COIN: 头部吸盘：从最上面的金币吸. WET, RINGED, ARCHING BODY: 湿滑、一节一节、拱起的身体
- $4,300: 4300 美元（押金数额）
- SQUELCH!: 吧唧！ SHLURRP!: 吸溜！ POP!: 啵！
- Captions: It crawls in over the paper's edge from the room, head first.: 它从纸外面爬进来，头先翻过纸的边缘。/ It latches on beside the clause and sucks a ghost copy of "$4,300" out of the words. The real figure stays printed and readable.: 它吸在条款旁边，把"$4,300"的一个虚影从字里吸走。原文的数字还在，照样能读。/ Back in its box, fat and glowing with your money, awake.: 回到自己的小框里，肚子鼓鼓的，透出你的钱的光，醒着。/ Hold: it is pulled off with a POP, the money flows back, the leech shrivels into a dry husk.: 按住："啵"地一声被拔下来，钱流回去，水蛭干瘪成一张空皮。

### 03 THE SHAPESHIFTER
- THE SHAPESHIFTER: 变形墨鬼. CHANGES THE RULES ON YOU: 随时改规则. Pupil TWO PUPILS: 两个瞳孔
- BODY: A LIVING DROP OF INK: 身体：一滴活的墨水. DASHED: THE SHAPES IT TAKES NEXT: 虚线：它下一刻要变成的样子. HAND: A PEN NIB: 手：一支钢笔尖. PUPILS: TWO (TWO VERSIONS): 瞳孔：两个（两个版本）. DRIPS: IT IS STILL WET: 滴落：墨还没干. IT REWRITES THE RULES: 它把规则改了又改
- RULES (on the little sheets): 规则. NEW! (stamp): 新的！
- BLOOP!: 咕嘟！ SCRITCH!: 唰唰（写字声）！ CRACK!: 咔嚓（裂开）！
- Captions: Ink bleeds out of the words "at any time", runs along the gap under the line and rises in the margin.: 墨水从"at any time"（随时）这几个字里渗出来，沿着行间空隙流到页边，长成一只鬼。/ Beside the clause it scribbles over the house rules again and again: struck out, struck out, NEW! The clause itself is not touched.: 它在条款旁边把"规则"一张张改：划掉、划掉、换新的！条款原文一个字不动。/ Back in its box, awake; dashed outlines show it is never the same shape twice.: 回到自己的小框里，醒着；虚线轮廓表示它的形状一直在变。/ Hold: the nib cracks in two and the ink collapses into a puddle.: 按住：笔尖裂成两半，墨水塌成一滩。

### 04 THE DEAD WEIGHT
- THE DEAD WEIGHT: 千斤死砣. PUTS THE RISK ON YOU: 风险压给你. Pupil A LITTLE WEIGHT: 小秤砣
- PUPIL: A LITTLE WEIGHT: 瞳孔：一个小秤砣. HEAVY IRON LID OVER THE SLIT: 沉重的铁眼皮压着裂缝. BODY: A 1-TON IRON WEIGHT: 身体：一吨重的铁砣. LOWERED ONTO YOU ON A ROPE: 用绳子放到你身上. THE CONTRACT, CRUSHED UNDER IT: 被它压扁的合同
- 1 TON (embossed): 1 吨
- WHOOSH!: 嗖（下坠）！ THUD!: 咚！ POOF!: 噗！
- Captions: It drops from the top of the page on its rope, straight down the margin.: 它从页面顶上顺着绳子掉下来，沿着页边直坠。/ THUD: it lands beside the clause. The margin paper dents and creases out along the gaps; the words are not touched.: "咚"：它砸在条款旁边。页边的纸被压出凹痕，折痕沿着空隙散开；字一个不碰。/ Back in its box, sunk into the paper, heavy-lidded and awake.: 回到自己的小框里，压陷在纸里，眼皮沉沉地醒着。/ Hold: POOF, the weight turns into a feather and floats away.: 按住："噗"，铁砣变成一根羽毛飘走。

### 05 THE SOUL SNATCHER
- THE SOUL SNATCHER: 夺魂鬼手. TAKES YOUR RIGHTS: 拿走你的权利. Pupil CAMERA APERTURE: 相机光圈
- IT GRABS YOUR THINGS, WORDS AND ALL: 它连字带东西一起抓走. LONG CLAWED FINGERS: 长长的带爪手指. TORN SLIT + ONE EYE, IN THE PALM: 撕开的裂缝 + 一只眼，长在掌心. PUPIL: A CAMERA APERTURE: 瞳孔：相机光圈. WRIST: FADES INTO GHOST MATTER: 手腕：化成幽灵质
- furnishings and belongings (paper strip): 家具和物品
- SKRITCH...: 嘎吱……（指甲刮纸）. SNATCH!: 抢！ FWOOSH!: 呼（消散）！
- Captions: Long clawed fingers creep over the paper's edge from behind the sheet.: 长长的带爪手指从纸背后翻过纸的边缘，慢慢爬进来。/ It pinches a ghost copy of "furnishings and belongings" out of the clause and carries it off. FLASH: its palm-eye takes the picture. The printed words stay.: 它从条款里捏走"furnishings and belongings"（你的家具和物品）的一个虚影带走，掌心的眼"咔嚓"一闪拍了照。印着的原文还在。/ Back in its box, awake, still clutching what it took.: 回到自己的小框里，醒着，手里还攥着抢走的东西。/ Hold: the hand is forced open, the words fly back home, the hand melts into smoke behind the edge.: 按住：手被掰开，字飞回原处，手化成烟缩回纸后面。

### 06 THE HANGING JUDGE
- THE HANGING JUDGE: 绞刑法官（指判得特别狠的法官）. DISPUTES STACKED AGAINST YOU: 争议对你不利. Pupil RED CAT SLIT: 红色竖瞳
- A POWDERED JUDGE'S WIG: 法官的白色卷发套. HEAD: A GAVEL WITH BRASS BANDS: 头：带铜箍的法槌. PUPIL: A RED CAT SLIT: 瞳孔：红色猫眼竖瞳. IT SLAMS DOWN AND CRACKS THE PAGE: 它一锤砸下，把纸砸裂
- ALL RISE!: 全体起立！ BANG!: 砰！ KRAK!: 咔（折断）！
- Captions: ALL RISE: it swings up from behind the sheet, wig first, over the margin.: "全体起立"：它从纸背后挥上来，先露出假发，悬在页边上空。/ BANG: it slams down beside the clause. Cracks run through the margin and along the empty gaps; the words are not touched.: "砰"：它砸在条款旁边，裂缝穿过页边、沿着空隙蔓延；字一个不碰。/ Back in its box, resting on its block, awake.: 回到自己的小框里，搁在小木座上，醒着。/ Hold: the handle snaps, the wig flies off, the crack is stitched shut.: 按住：槌柄折断，假发飞掉，纸上的裂缝被缝起来。

### 07 THE HOURGLASS GHOUL
- THE HOURGLASS GHOUL: 沙漏食尸鬼. HIDDEN DEADLINE: 暗藏期限. Pupil HOURGLASS: 沙漏
- PUPIL: AN HOURGLASS: 瞳孔：沙漏形. TORN SLIT + ONE EYE, IN THE SAND: 撕开的裂缝 + 一只眼，长在沙子里. ITS FACE IS THE TIME YOU HAVE LEFT: 它的脸就是你剩下的时间. TIME RUNNING OUT: 时间在漏光. POSTS: BONES: 柱子：骨头. THE HIDDEN DEADLINE: 藏起来的期限
- 3 DAYS (tag): 3 天. three (3) days (ghost copy): 三天. 3, 2, 1: 倒数 3、2、1
- TICK!: 嘀嗒！ TICK TOCK!: 嘀嗒嘀嗒！ CLUNK!: 哐（放倒）！
- EXAMPLE CLAUSE, NOT IN THE SAMPLE LEASE: 示例条款，样例租约里没有. Example clause 11 is not in the sample lease (the lease has no deadline trap); written for this sheet only.: 第 11 条是示例条款，样例租约里没有（租约里没有期限类陷阱），只为这张设定图写的。
- Captions: A ghost copy of "three (3) days" lifts out of the words and twists into an hourglass in the margin.: "three (3) days"（三天）这几个字的虚影从字里浮起来，在页边拧成一个沙漏。/ It flips itself over and the sand starts to run: 3, 2, 1 drop out beside the clause.: 它自己翻过来，沙子开始往下漏：3、2、1 在条款旁边一个个掉出来。/ Back in its box, sand trickling, awake. Its face sinks as the sand runs out.: 回到自己的小框里，沙子在漏，醒着。沙子越漏，它的脸越往下沉。/ Hold: it is laid on its side and the sand stops.: 按住：沙漏被放倒，沙子停住不漏。

### 08 THE FOG LURKER
- THE FOG LURKER: 迷雾潜伏者. VAGUE ON PURPOSE: 故意含糊. Pupil NONE (CLOUDED): 没有（蒙雾的白眼）
- NO PUPIL: A CLOUDED, MILKY EYE: 没有瞳孔：一只蒙了雾的白眼. VAGUE WORDS DISSOLVING IN IT: 模糊的字眼在里面化开. TENDRILS: CREEP INTO THE GAPS: 雾须：钻进字缝. BODY: A BANK OF FOG: 身体：一团浓雾
- Words in the fog: reasonable: 合理的; appropriate: 合适的; may: 可以; as needed: 按需要
- HSSSS...: 嘶……（冒雾）. WHOOO...: 呜……（鬼叫）. WHOOSH!: 呼（吹散）！
- Captions: Fog seeps up out of the empty gaps above and below the clause and drifts into the margin.: 雾从条款上下的空隙里冒出来，飘向页边。/ It wraps itself around the vague words, "reasonable times" and "any purpose Landlord deems appropriate". It stays in the gaps and behind the ink, so the words stay sharp.: 它缠住那几个含糊的词："reasonable times"（合理时间）和"any purpose Landlord deems appropriate"（房东认为合适的任何目的）。雾只在空隙里、在墨迹下面，字照样清楚。/ Back in its box, awake, its milky eye never quite focusing.: 回到自己的小框里，醒着，那只白眼永远对不准焦。/ Hold: WHOOSH, the fog is blown away and the words are left sharp and clear.: 按住："呼"地一下雾被吹散，字干干净净地露出来。

### Overview sheet (a-00)
- HAUNTED CONTRACT: 闹鬼合同. GHOST SPECIES · DIRECTION A: THE EYE FAMILY: 鬼的种类 · 方向 A：眼睛家族
- Every ghost keeps the torn slit and the one eye. Its pupil, body, colour and action tell you which kind of trap it is.: 每只鬼都保留"撕开的裂缝 + 一只眼"。瞳孔、身体、颜色和动作告诉你它是哪一类陷阱。
- SAME FOR ALL 8: 8 种都一样. TORN SLIT, CURLED LIPS: 撕开的裂缝，卷起的纸边. ONE SHADED EYEBALL: 一只有体积的眼球. SEWN SHUT WHEN EXORCISED: 驱走后被缝上
- DIFFERENT FOR EACH: THE PUPIL (AND IRIS COLOUR): 每种不同：瞳孔形状（和虹膜颜色）
- Pupil names: KEYHOLE 锁孔, COIN SLOT 投币口, TWO PUPILS 两个瞳孔, A LITTLE WEIGHT 小秤砣, CAMERA APERTURE 相机光圈, RED CAT SLIT 红色竖瞳, HOURGLASS 沙漏, NONE (CLOUDED) 没有（蒙雾的白眼）
- Trap types: LOCKS YOU IN 把你锁住, MONEY FLOWING OUT 钱往外流, CHANGES THE RULES ON YOU 随时改规则, PUTS THE RISK ON YOU 风险压给你, TAKES YOUR RIGHTS 拿走你的权利, DISPUTES STACKED AGAINST YOU 争议对你不利, HIDDEN DEADLINE 暗藏期限, VAGUE ON PURPOSE 故意含糊
- ALL 8 AT PRODUCT SIZE 1:1 (116 × 94 MARGIN BOX, LIGHTS-ON PAGE): 8 种在产品里的真实大小（页边小框 116×94，开灯页）. AT REST: 平时. EXORCISED: 驱走之后
- Footer addition "open decision 1 shown here: the eye stays as the family trait": 这里展示的是待定问题 1 的一种答案：眼睛作为家族特征保留

### Where-it-stays sheet (a-09)
- OPEN DECISION 2: WHERE A GHOST STAYS AFTER ITS REVEAL: 待定问题 2：鬼现形之后停在哪里
- OUR PICK: BACK IN ITS OWN MARGIN BOX, BESIDE ITS CLAUSE: 我们的选择：回到页边自己的小框里，在条款旁边
- The reveal plays once, big, around the clause: in the margin, in the empty gaps between paragraphs and lines, and in the room beside the sheet. It never lands on the words. Then the ghost shrinks back into its 116 × 94 box and stays there, awake. Same spot at rest, after the reveal and when exorcised.: (printed in Chinese on the sheet) 现形动作只播一次，在条款周围放大演：页边、段落和行之间的空隙、纸外的房间；从不压在字上。演完缩回 116×94 的小框里醒着待命。平时、现形后、驱走后都在同一个位置。
- THE RULE, DRAWN ON THE PAGE (1:1): 规则画在页面上（1:1）
- YELLOW: ITS HOME. AT REST, AFTER THE REVEAL, EXORCISED.: 黄色：它的家。平时、现形后、驱走后都在这里。
- GREEN: THE STAGE. THE REVEAL MAY PLAY HERE, ONCE.: 绿色：舞台。现形动作只能在这里演，只演一次。
- RED DASHES: THE WORDS. NOTHING EVER COVERS THEM.: 红色虚线：条款的字。任何东西都不能盖住它们。
- Why: the moment that matters is reading the clause. A ghost parked on the words would hide them right then. The box also keeps each species visible in the margin, so a long contract can be scanned by type.: 为什么：最值钱的一刻是用户读懂条款。鬼停在字上，恰好在那一刻把字挡住。停在小框里，每种鬼的样子一直留在页边，长合同可以按种类一眼扫过去。
- OTHER PLACES WE CONSIDERED (NOT PICKED): 考虑过、没选的其他位置
- A. STAYS ON TOP OF THE CLAUSE: 停在条款上面. Covers the words at the moment they are read.: 正好在读的时候挡住字。
- B. STAYS BIG IN THE ROOM BESIDE THE SHEET: 大大地停在纸外的房间里. Fights the card column for space; nine big ghosts crowd a long contract.: 和右边的说明卡抢地方；九只大鬼会把长合同挤满。
- C. LEAVES; ONLY A PLAIN MARK REMAINS: 离开，只留一个普通记号. The species is gone from the margin, so the page cannot be scanned by type.: 页边上看不出种类了，没法按种类扫读。
- THE WHOLE LIGHTS-ON PAGE AT 1:1 WITH THE SAMPLE LEASE'S 9 GHOSTS: 整页开灯页 1:1，样例租约的 9 只鬼
- 9 GHOSTS FOUND · 0 EXORCISED / 9 GHOSTS FOUND · 3 EXORCISED: 找到 9 只鬼 · 已驱走 0 只 / 3 只
- At rest: every ghost waits in its box, so the margin already says what kind of trap each one is.: 平时：每只鬼都在自己的小框里，页边一眼就能看出每条是哪类陷阱。
- Later: §9 opened (filled pen, ghost awake after its reveal); §2, §4 and §7 exorcised.: 之后：打开了第 9 条（整条涂亮，鬼现形完醒着）；第 2、4、7 条已驱走。

### Lease text shown on the page crops (meaning only, not a legal translation)
- RESIDENTIAL LEASE AGREEMENT: 住宅租赁合同. Maple Court Apartments · Unit 4B · Phoenix, Arizona: 枫园公寓 · 4B 单元 · 亚利桑那州凤凰城. SAMPLE LEASE, WRITTEN FOR THIS DEMO: 样例租约，为这次演示而写
- 1 PARTIES: 双方。本租约由枫园控股公司（房东）和签字的租客订立。
- 2 TERM AND RENEWAL: 租期与续租。首期 12 个月；除非租客在到期前至少 90 天书面通知不续，否则自动再续 12 个月。
- 3 RENT: 租金。每月 2150 美元，每月 1 日交；1 日下午 5 点后才到账，罚 95 美元滞纳金，之后每天再加 25 美元。
- 4 SECURITY DEPOSIT: 押金。押金 4300 美元；租客同意押金不退，退租时不论房屋状况，房东都留作清洁和管理费。
- 5 REPAIRS: 维修。房屋所有维修（包括水管、暖气、电器）都由租客负责，不论损坏原因。
- 6 COMMUNITY RULES: 社区规定。房东可随时修改社区规定，贴在租赁办公室即生效；租客继续住就算同意。
- 7 ENTRY: 进入。房东可以在"合理时间"、出于任何他认为合适的目的进入房屋。
- 8 WAIVER: 弃权。租客放弃对房东的一切人身、财产损害索赔，包括房东自己的过失造成的。
- 9 DISPUTES: 争议。一切争议都在马里科帕县用有约束力的仲裁解决；租客放弃陪审团审判和参加集体诉讼的权利。
- 10 PHOTOGRAPHS: 拍照。租客授权房东永久、免费拍摄房屋（包括租客的家具和物品）并用于营销。
- 11 MOVE-IN CONDITION (example clause, mine): 入住状况（示例条款）。租客须在入住后 3 天内书面报告房屋的任何缺陷；没在这期间报告的缺陷，视为租客造成的。

## Known weaknesses

- The family trait costs some variety. The eye is the visual centre of every species, so at 116 x 94 the first thing seen is "an eye in a slit" again; the species are told apart by silhouette and body colour more than by the pupil. Most pupil shapes are too small to read at margin size (the keyhole and the hourglass hold up best, the coin slot and the aperture least). Iris colour carries more than pupil shape there.
- The hourglass has the smallest eye at margin size (it is tall and narrow). The leech's slit had to be enlarged at margin size to stay readable.
- The slit's lips change material with the body (iron, flesh, ink, steel, wood, sand, fog). The torn shape is identical, but "torn paper" is no longer literal. If the owner wants a stronger family read, cream paper lips on every species is a one-line change to try.
- The set mixes haunted objects with an eye (padlock, weight, gavel, hourglass, nib) and creatures (leech, hand, ink drop, fog). Some may read as "object stickers" rather than ghosts; the ghost-matter tails (padlock, hand) help, but the weight and the gavel have none.
- The reveals are static comic depictions (motion lines, ghost copies, dashed paths). Timing, how big the ghost grows during the reveal, and how it shrinks back into its box are not shown; that belongs to the animation round.
- "Ghost copy of the words" (leech, hand, hourglass) is a new device I introduced to keep the approved actions without touching the words. The owner has not seen it before.
- Some paths and drips run through the thin band between two lines (about 10 px between an underline and the next line's tall letters). It holds at desktop size but is tight; on mobile or with a long clause it may be safer to route only through paragraph gaps and the margin.
- At 116 x 94 the strength tag (WEAK, MEDIUM, STRONG) touches the bottom of a few figures (padlock, gavel block, fog), as on today's lit page. The remnants were lifted so they clear the EXORCISED tag.
- The sheets are rendered at device scale 1 so the 1:1 crops are honest; zooming in on a hero shows pixels. The hero panels are 760 x 624.
- Names now follow the species, so the lease's FEE FIEND, BOILER BANSHEE and NIGHT HAG lose their own names unless the owner wants a per-ghost name on top of the species.
- Not checked at mobile width. Rendered in headless Chrome with software rendering only (static canvas, so no GPU dependency).
- The deadline sheet relies on a clause I wrote (clause 11); it is marked on the sheet as an example, not part of the sample lease.
