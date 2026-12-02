# Ghost species, direction B "EIGHT DISTINCT": agent report

Agent: species-b (direction B). Date: 2026-11-16.
Brief: design the 8 ghost species as static setting sheets. Direction B answers open decision 1 with "8 fully distinct ghosts": they share only the v1b palette and the ink-and-cel drawing style, with no shared eye, slit or body part.
Course correction applied mid-run (owner, 2026-11-16): the flashlight and the lights-off page are dropped. Every reveal, perch and exorcise panel is drawn on the readable lights-on page: cream paper, the violet room, a 116 x 94 marker box in the right margin. Nothing happens in the dark.

## Files

All under `G:\Kiroween2026\mockups\ghosts\b-distinct\`.

| File | What it is |
|---|---|
| `B-0-overview.png` | Overview sheet (3200 x 2400, i.e. 1600 x 1200 at 2x). It shows all 8 species side by side, the answer to decision 2, and the sample lease with all its ghosts perched in the margin. |
| `B-1-lock.png` ... `B-8-vague.png` | One setting sheet per species (3200 x 2000 at 2x). Each has: the look with callouts; 1 enters; 2 reveal action; 3 perches in the margin; 4 hold to exorcise; the margin view at actual size; the exorcised remnant at actual size. |
| `overview.html`, `overview.js` | Source of the overview sheet. |
| `sheet.html?s=<key>`, `sheet.js` | Source of the species sheets (keys: lock, money, rules, risk, rights, dispute, deadline, vague). This file also holds the readability check (see below). |
| `sp-lock.js` ... `sp-vague.js` | One file per species: the drawing code and every pose (idle, reveal pose, perch, snap, remnant). |
| `kit.js` | Drawing toolkit: splines, tubes, cel-shaded solids with ink keylines, comic lettering. It builds on `mockups/comic/lib.js` (palette C, seeded random). |
| `scene.js` | The lights-on page at the lit page's measured geometry (17 px Libre Caslon, line height 1.64, 490 px column, 116 x 94 marker box), plus the per-species underline styles, panel frames, the hold ring and SFX words. |
| `acts.js` | Per species: the flagged clause, the enter, reveal and exorcise actions, captions and callouts. |
| `test.html?s=<key>` | Art test page: one species large, in every pose, and at product size. |
| `cdp.mjs`, `make-steps.mjs`, `t-*.json` | Headless Chrome driver (port 9352, profile `mockups/_chrome_profile_ghosts_b`) and its step lists. |
| `shots\` | Every iteration render (`*-test.png`, `r1-*` to `r4-*`, `ov*`). |
| `NOTES.md` | Working notes from the start of the run. |

Re-render with `node make-steps.mjs`, then `node cdp.mjs <url> <prefix> t-final.json` (env `OUT`, `W`, `H`, `DPR`).

## How it answers the open decisions

### Decision 1: shared eye-in-a-slit, or 8 distinct ghosts?
Direction B answers with 8 fully distinct ghosts. Each species has its own silhouette, material, main colour and kind of face, so its look says what the trap does: a padlock, a leech, an ink octopus, an iron weight, a skeleton hand, a faceless judge, an hourglass, a fog bank. No species has an eyeball in a slit. What ties them together is only the style: v1b colours, black keylines, flat cel-shade bands with a slight off-register print, a little hatching only in each ghost's deepest shadow, and light from the upper left everywhere.

### Decision 2: where does the ghost stay after its reveal?
My choice: **act in the gaps, then perch in the margin, and leave an underline.** The overview shows it in panels A, B and C, and every species sheet shows it in panels 2 and 3.
- **During the reveal**, the action may be big, but it plays only in the gaps between lines and paragraphs, in the right margin, and past the paper edge. Chains run along the gaps around the clause. Coins stream along the gap between lines. Fog hugs the words above and below them. New rules are written in the margin with proofreading carets. No letter of the clause is covered or moved.
- **Afterwards**, the ghost shrinks to its perch in the clause's margin box (116 x 94, the same spot as today's lights-on marker), facing the clause.
- **It leaves a thin underline**, styled for its species, under the flagged words: chain links, red drips, a red squiggle, a heavy double bar, claw scratches, a zigzag crack, sand dots, or a dashed fog wave (overview panel C). This would replace today's single green underline. The underline tells the type even when the ghost is off screen, and it stays thin, as the owner approved.
- **After exorcising**, a small species-specific remnant stays in the box with the word EXORCISED: an open padlock, a dried leech, a flat ink blot, a cracked weight, a pile of bones, an empty wig, a tipped hourglass, a last puff of fog. It does the same job as today's sewn-up slit.

**Readability check (in code):** before each panel's ghost layer is drawn, `sheet.js` saves a snapshot of the letter boxes of every word of the flagged clause. After the layer is drawn, it counts the changed device pixels. Final export result: **0 changed pixels in all 48 story panels** (8 sheets x 6 panels), at 1x and at 2x. The first version failed this check in 6 panels: SFX words over text, a paper scrap over words, coins and sand crossing lines, and edits written between the words. Each one was moved into the gaps or the margin until the count reached 0.

## The 8 species: rationale

| # | Trap type | Name | Look (why) | Enters | Reveal action (acts out the clause) | Exorcise result |
|---|---|---|---|---|---|---|
| 1 | Locks you in | THE CHAIN WRAITH | A living teal padlock with glowing jack-o-lantern eye cut-outs, a keyhole mouth with fangs on a brass plate, rust tears, and chains for arms. A lock reads as "locked in" in any language. | Chains rattle in from the paper edge. | Chains run around the clause in the gaps and the padlock snaps shut in the margin (CLANK!). | The shackle springs open and the chain bursts into loose links (SNAP!). |
| 2 | Money flowing out | THE LEECH | A fat pink segmented leech with no eyes, a lamprey mouth ringed with teeth, and the coins it drank showing through its skin. It drains you slowly. | Crawls out from under the paper (lumps under the sheet). | Latches beside the money figure ($4,300), drinks a stream of coins along the gap, and swells (SLURRP!). | Pulled off with a POP!, it spits the coins back. A red sucker ring is left on the paper. |
| 3 | Changes the rules on you | THE SHAPESHIFTER | An ink octopus caught mid colour-change (purple turning yellow), with smug heavy-lidded goat-bar pupils, a red pen and an eraser, and dashed echoes of its outline. It never holds one shape. | Rises out of the words as ink seeping into a puddle. | Writes new rules into the clause with proofreading carets and margin notes ("+ $50 PET FEE", "+ NO GUESTS AFTER 9 PM") (SKRITCH!). | Splats into a flat dried ink blot that can't change any more. Its edits fade and are struck out (SPLAT!). |
| 4 | Puts the risk on you | THE DEAD WEIGHT | A cast-iron "1 TON" weight with a V-shaped brow, furnace eyes, gritted teeth and glowing cracks, hanging from a fraying rope. The risk lands on you. | Drops from above as the rope snaps. | Slams down beside the clause; the paper caves in and cracks run along the gaps (THUD!). | Cracks in two (CRUNCH!). |
| 5 | Takes your rights | THE SOUL SNATCHER | A long skeletal hand with black talons and a signet ring, reaching out of a tattered shroud sleeve that trails ectoplasm. Something reaching in to take what is yours. | Reaches in over the paper edge. | Peels a copy of your words ("furnishings and belongings") off the line and holds it in the margin. The original words stay in place (SNATCH!). | Fingers forced open, bones clatter down, and the copy drops back (CLATTER!). |
| 6 | Disputes stacked against you | THE HANGING JUDGE | A faceless judge: a full wig around a black void with two red pinpoint eyes, a red robe with white bands, a ghostly hem, and a gavel held by an empty sleeve. A judge who is not there for you. | A shadow behind the sheet leans out from behind the paper. | The gavel bangs in the margin and a crack runs along the gap under the clause (BANG!). | The gavel snaps and the wig lifts off: nobody is inside (CRACK!). |
| 7 | Hidden deadline | THE HOURGLASS GHOUL | An hourglass whose upper sand is a face draining away, with a brass plate that shows the deadline found in the clause ("30 DAYS"). | The deadline number crumbles into sand. | Sand pours from the deadline words, along the gap and into the margin, where it builds the hourglass (SSSSS...). | Tipped on its side, the sand stops running (THUNK!). |
| 8 | Vague on purpose | THE LURKER | A green fog bank with a broken (dashed) outline, because it won't commit to a shape. It has a wide toothy grin, squinting glowing crescent eyes, and a wisp that curls into a question mark. | Fog rolls in along the bottom of the clause. | Fog wraps the vague words above and below them; the words stay sharp (HMMM?). | Blown away; the grin goes last (WHOOSH!). |

Notes:
- The sample lease has no hidden-deadline clause. Species 7 is shown on an **example clause 11 written for the sheet** ("Billing Errors"). Every sheet and the overview label it as an example that is not in the sample lease.
- Clause choices: lock §2, money §4 (the $4,300 deposit), rules §6, risk §5, rights §10, dispute §9, vague §7. The overview also perches the second money ghost (§3) and the second risk ghost (§8) to show that the set stays fixed however many ghosts a contract has.
- Names: one name per species. Today's per-ghost names in `ghosts.js` would merge: THE FEE FIEND (§3) becomes a second LEECH, and THE BOILER BANSHEE (§5) and THE NIGHT HAG (§8) become DEAD WEIGHTs. THE CHAIN WRAITH, THE LEECH, THE SHAPESHIFTER, THE LURKER, THE HANGING JUDGE and THE SOUL SNATCHER keep their names. THE DEAD WEIGHT and THE HOURGLASS GHOUL are new. If the owner wants each ghost to keep a personal name, it could sit under the species name.
- The wording never says illegal, void or unenforceable, and never claims certainty. Every sheet carries NOT LEGAL ADVICE.

## Chinese gloss of every English text on the sheets

### Text shared by all species sheets
| English | 中文 |
|---|---|
| DIRECTION B · EIGHT DISTINCT GHOSTS | 方向 B：八种完全不同的鬼 |
| SPECIES n OF 8 | 第 n 种（共 8 种） |
| TRAP TYPE: … | 陷阱类型：…… |
| LOOK | 外形 |
| 1 · ENTERS | 1 · 登场（从哪里出来） |
| 2 · REVEAL: ACTS OUT THE CLAUSE | 2 · 现形：把条款对你做的事演出来 |
| 3 · THEN PERCHES IN THE MARGIN | 3 · 然后停在页边 |
| CLAUSE STAYS READABLE · ITS UNDERLINE SHOWS THE TYPE | 条款始终能读；它留下的下划线表明鬼的种类 |
| 4 · HOLD TO EXORCISE | 4 · 按住驱鬼 |
| ON THE PAGE · ACTUAL SIZE | 在页面上 · 实际大小 |
| AFTER EXORCISE · ACTUAL SIZE | 驱鬼之后 · 实际大小 |
| 116 × 94 | 页边标记框尺寸 116 × 94 像素 |
| EXORCISED | 已驱除 |
| NOT LEGAL ADVICE · SAMPLE LEASE | 不构成法律意见 · 样例租约 |
| CLAUSE 11 IS AN EXAMPLE CLAUSE, NOT IN THE SAMPLE LEASE | 第 11 条是为演示加的示例条款，样例租约里没有 |
| ALL ART DRAWN IN CODE | 所有图都用代码画成 |

### Names and trap types
| English | 中文 |
|---|---|
| THE CHAIN WRAITH · LOCKS YOU IN | 锁链怨灵 · 把你锁住 |
| THE LEECH · MONEY FLOWING OUT | 吸血水蛭 · 钱往外流 |
| THE SHAPESHIFTER · CHANGES THE RULES ON YOU | 变形怪 · 单方面改规则 |
| THE DEAD WEIGHT · PUTS THE RISK ON YOU | 千斤坠（死沉的秤砣） · 把风险压给你 |
| THE SOUL SNATCHER · TAKES YOUR RIGHTS | 夺魂手 · 拿走你的权利 |
| THE HANGING JUDGE · DISPUTES STACKED AGAINST YOU | 绞刑法官 · 纠纷规则对你不利 |
| THE HOURGLASS GHOUL · HIDDEN DEADLINE | 沙漏食尸鬼 · 暗藏的期限 |
| THE LURKER · VAGUE ON PURPOSE | 潜伏者 · 故意含糊 |

### Callouts on the "LOOK" panels
| English | 中文 |
|---|---|
| JACK-O-LANTERN EYES · KEYHOLE MOUTH · CHAINS FOR ARMS | 南瓜灯式的镂空眼睛 · 钥匙孔嘴 · 锁链当手臂 |
| LAMPREY MOUTH, NO EYES · THE COINS IT DRANK · SLIME | 七鳃鳗一样的圆嘴，没有眼睛 · 它吸进去的硬币 · 黏液 |
| TURNING YELLOW: MID-CHANGE · RED PEN + ERASER · GOAT-BAR PUPILS | 正在变黄：变色到一半 · 红笔加橡皮 · 山羊那样的横条瞳孔 |
| 1-TON IRON BODY · FURNACE EYES · FRAYING ROPE | 一吨重的铁身子 · 炉火般的眼睛 · 快磨断的绳子 |
| BLACK TALONS · SIGNET RING · SHROUD SLEEVE | 黑色利爪 · 图章戒指 · 裹尸布袖子 |
| NO FACE: ONLY RED EYES · EMPTY SLEEVE HOLDS THE GAVEL · RED ROBE, GHOST HEM | 没有脸，只有两只红眼 · 空袖子握着法槌 · 红法袍，下摆是鬼魂的飘带 |
| SAND FACE, DRAINING AWAY · PLATE SHOWS THE DEADLINE FOUND · COBWEB | 沙子堆成的脸，正在流走 · 铭牌上写着找到的期限 · 蜘蛛网 |
| BROKEN OUTLINE: NO CLEAR SHAPE · GRIN · QUESTION-MARK WISP | 断断续续的轮廓：没有清楚的形状 · 咧嘴笑 · 卷成问号的雾丝 |

### Panel captions (enters / reveal / exorcise)
| English | 中文 |
|---|---|
| CHAINS RATTLE IN FROM THE PAPER EDGE | 锁链从纸边哗啦啦伸进来 |
| CHAINS LOCK THE CLAUSE IN, IN THE GAPS AROUND IT | 锁链沿着条款四周的空隙把它锁住 |
| SHACKLE SPRINGS OPEN, THE CHAIN SNAPS | 锁扣弹开，锁链崩断 |
| CRAWLS OUT FROM UNDER THE PAPER | 从纸底下爬出来 |
| DRINKS THE MONEY OUT OF THE FIGURE | 把金额里的钱吸走 |
| PULLED OFF; SPITS THE COINS BACK | 被拔下来，把硬币吐回去 |
| RISES OUT OF THE WORDS AS INK | 化成墨水从字里冒出来 |
| WRITES NEW RULES IN BETWEEN THE LINES | 在行与行之间写进新规则 |
| SPLATS INTO A FLAT BLOT; ITS EDITS FADE | 摊成一滩干墨迹，它改的字褪掉 |
| DROPS FROM ABOVE ON A SNAPPING ROPE | 绳子断了，从上面砸下来 |
| SLAMS DOWN BESIDE THE CLAUSE; THE PAPER CAVES IN | 砸在条款旁边，纸被压凹 |
| CRACKS IN TWO | 裂成两半 |
| REACHES IN OVER THE PAPER EDGE | 从纸边伸手进来 |
| PEELS A COPY OF YOUR WORDS OFF THE LINE | 从那行字上揭走一份复印（原字不动） |
| FINGERS FORCED OPEN; BONES CLATTER DOWN | 手指被掰开，骨头哗啦散落 |
| A SHADOW BEHIND THE SHEET LEANS OUT | 纸背后的影子探出身来 |
| GAVEL BANGS; A CRACK RUNS ALONG THE GAP | 法槌一敲，一道裂缝沿着空隙裂开 |
| GAVEL SNAPS; NOBODY UNDER THE WIG | 法槌折断，假发底下没有人 |
| THE NUMBER CRUMBLES INTO SAND | 期限数字碎成沙子 |
| SAND POURS FROM THE DEADLINE INTO AN HOURGLASS | 沙子从期限那几个字流出来，聚成沙漏 |
| TIPPED ON ITS SIDE: THE SAND STOPS | 沙漏被放倒，沙子不再流 |
| FOG ROLLS IN ALONG THE BOTTOM | 雾从底边飘进来 |
| FOG WRAPS THE VAGUE WORDS; THEY STAY SHARP | 雾裹住含糊的字眼，字本身依然清楚 |
| BLOWN AWAY; THE GRIN GOES LAST | 被吹散，那张笑脸最后消失 |

### SFX words and small texts inside the art
| English | 中文 |
|---|---|
| RATTLE · CLANK! · SNAP! | 哗啦（锁链） · 哐当 · 啪（崩断） |
| SQUISH · SLURRP! · POP! | 咕叽（蠕动） · 吸溜 · 啵（拔下来） |
| BLOOP · SKRITCH! · SPLAT! | 咕嘟（冒墨） · 唰唰（写字） · 啪叽（摊开） |
| WHEEE... · THUD! · CRUNCH! | 呜——（下坠） · 咚（砸下） · 咔嚓（碎裂） |
| CREEP... · SNATCH! · CLATTER! | 悄悄伸进来 · 一把抢走 · 哗啦啦（骨头散落） |
| AHEM. · BANG! · CRACK! | 咳咳（清嗓子） · 砰（法槌） · 咔（折断） |
| CRUMBLE · SSSSS... · THUNK! | 碎成沙 · 沙沙（流沙） · 咚（倒下） |
| WHOOO... · HMMM? · WHOOSH! | 呜呜（雾飘来） · 嗯？（含糊其辞） · 呼（吹散） |
| 1 TON | 一吨 |
| 30 DAYS | 30 天 |
| + $50 PET FEE | 加一条：宠物费 50 美元（变形怪擅自加的规则） |
| + NO GUESTS AFTER 9 PM | 加一条：晚上 9 点后不许有访客（变形怪擅自加的规则） |
| furnishings and belongings | 家具和个人物品（被揭走的那几个字） |

### Overview sheet
| English | 中文 |
|---|---|
| THE EIGHT SPECIES | 八种鬼 |
| ONE GHOST PER TRAP TYPE. NO SHARED EYE, SLIT OR BODY PART: ONLY THE PALETTE AND THE INK STYLE ARE SHARED. | 每类陷阱一种鬼。没有共用的眼睛、裂缝或身体部件，只共用配色和描线画法。 |
| EVERY SPECIES IS EXORCISED THE SAME WAY (PRESS AND HOLD); ONLY WHAT HAPPENS DIFFERS. | 每种鬼都用同一个手势驱除（按住），只是驱完的画面不同。 |
| REVEAL / EXORCISED | 现形 / 驱除后 |
| CHAINS LOCK THE CLAUSE IN / SHACKLE SPRINGS OPEN | 锁链锁住条款 / 锁扣弹开 |
| DRINKS THE MONEY FIGURE DRY / PULLED OFF, COINS SPAT BACK | 把金额吸干 / 被拔下来，硬币吐回去 |
| WRITES NEW RULES IN THE MARGIN / SPLATS INTO A FLAT BLOT | 在页边写新规则 / 摊成一滩墨迹 |
| SLAMS DOWN, THE PAPER CAVES IN / CRACKS IN TWO | 砸下来，纸被压凹 / 裂成两半 |
| PEELS A COPY OF YOUR WORDS / BONES CLATTER, WORDS DROP | 揭走你那几个字的复印 / 骨头散落，字掉回去 |
| GAVEL BANGS, THE PAPER CRACKS / GAVEL SNAPS, EMPTY WIG | 法槌敲下，纸裂开 / 法槌折断，只剩空假发 |
| THE DEADLINE POURS INTO SAND / TIPPED OVER, SAND STOPS | 期限化成流沙 / 被放倒，沙子停了 |
| FOG WRAPS THE VAGUE WORDS / BLOWN AWAY, GRIN LAST | 雾裹住含糊的字眼 / 被吹散，笑脸最后消失 |
| WHERE A GHOST STAYS AFTER ITS REVEAL | 鬼现形之后待在哪里 |
| OPEN DECISION 2 · DIRECTION B ANSWERS: IT ACTS ONLY IN THE GAPS, THEN PERCHES IN THE MARGIN AND LEAVES ITS UNDERLINE. | 待定问题 2 · 方向 B 的答案：现形动作只在空隙里演，之后停在页边，并留下它自己的下划线。 |
| A · REVEAL: ACTS IN THE GAPS ONLY | A · 现形：只在空隙里演 |
| B · THEN PERCHES IN ITS MARGIN BOX | B · 然后停进页边的标记框 |
| C · ITS UNDERLINE TELLS THE TYPE | C · 下划线的样式表明种类 |
| automatically renew · non-refundable · at any time · all repairs · perpetual license · binding arbitration · within 30 days · reasonable times | 自动续约 · 不予退还 · 随时 · 所有维修 · 永久许可 · 有约束力的仲裁 · 30 天内 · 合理的时间（各类陷阱的典型字眼，用来展示 8 种下划线） |
| THE CLAUSE TEXT IS NEVER COVERED OR MOVED · CHECKED IN CODE: 0 PIXELS OF THE FLAGGED CLAUSE'S LETTERS CHANGE IN ANY PANEL | 条款文字从不被遮住或挪动 · 已用代码检查：所有画格里，问题条款的字母像素一个都没变 |
| THE SAMPLE LEASE, LIGHTS ON | 样例租约，开灯状态 |
| THE 9 GHOSTS OF THE SAMPLE LEASE + 1 ON EXAMPLE CLAUSE 11 (THE LEASE HAS NO HIDDEN DEADLINE). TWO MONEY AND TWO RISK GHOSTS SHARE A SPECIES. | 样例租约里的 9 只鬼，加上示例第 11 条上的 1 只（租约里没有暗藏期限的条款）。两只"钱往外流"的鬼共用一种，两只"风险压给你"的鬼也共用一种。 |
| NOT LEGAL ADVICE · SAMPLE LEASE · ALL ART DRAWN IN CODE | 不构成法律意见 · 样例租约 · 所有图都用代码画成 |

### Contract text shown on the sheets (gist)
The lease clauses are the existing sample lease (`mockups/lease.js`). Gist of each flagged one:
- §2 TERM AND RENEWAL: auto-renews for another 12 months unless you give notice 90 days before the end. 不提前 90 天通知就自动续约一年。
- §3 RENT: rent paid after 5 p.m. on the 1st costs $95, plus $25 a day. 1 号下午 5 点后才交租就罚 95 美元，之后每天再加 25 美元。
- §4 SECURITY DEPOSIT: the $4,300 deposit is non-refundable whatever the condition. 4,300 美元押金不管房子什么状况都不退。
- §5 REPAIRS: you pay for all repairs, whatever the cause. 所有维修都由你付，不管是什么原因坏的。
- §6 COMMUNITY RULES: the landlord can change the rules any time, and staying counts as agreeing. 房东随时可以改规则，你继续住就算同意。
- §7 ENTRY: the landlord can enter at "reasonable" times for any purpose. 房东可以在"合理"时间、为任何目的进屋。
- §8 WAIVER: you give up claims, even for the landlord's own negligence. 你放弃索赔，连房东自己的过失也算在内。
- §9 DISPUTES: binding arbitration, no jury, no class action. 有约束力的仲裁，不能找陪审团，不能集体诉讼。
- §10 PHOTOGRAPHS: perpetual, free licence to photograph your home and belongings for ads. 永久、免费地拍你的家和物品做广告。
- §11 BILLING ERRORS (example clause written for this sheet, not in the lease): report a billing error within 30 days or the charge is final. 30 天内不书面报告账单错误，这笔费用就算定了，你也不能再争议（为本图写的示例条款）。

## Known weaknesses
- **Static only.** The reveal and exorcise are shown as single frames. Timing, motion and sound are not designed, as the brief asked.
- **Three species are possessed objects** (padlock, weight, hourglass) and five are creatures. The objects read as "haunted object with a face" more than as a ghost. If the owner wants every species to feel more spectral, the objects could get ghost wisps or a translucent tail.
- **Small sizes:** at actual margin size the Soul Snatcher hand is the weakest read (thin bones, and its grab and idle poses look alike). The remnants of the leech and the fog are tiny in the 116 x 94 box. The lock's hanging chain pokes a little above the box.
- **The Shapeshifter's margin notes** are small (about 8 px on the sheet at 1x). They would need a bigger size in the product.
- **Texture:** hatching appears only in each ghost's deepest shadow band at large sizes, and halftone dots only on the hourglass sand. This is meant to stay inside "comic texture on the ghost only", but the owner rejected heavy hatching before, so he should check it at full size.
- **Underlines:** species-specific underlines replace the lit page's single green line. That is a change to the agreed lit-page marking and needs the owner's OK. At 17 px some styles (sand dots, claw scratches) are quiet.
- **Deadline example:** species 7 sits on a clause I wrote (clause 11), because the sample lease has none.
- **Scope of the pixel check:** it covers the letters of the flagged clause in each story panel. Neighbouring clauses are protected by the same rule (ghosts stay at x ≥ the margin, effects stay in the gaps), but they are not measured. Sheet furniture (panel tags and captions) can overlap faded neighbour text on the sheets; that is not product UI.
- **Depth** comes from drawing only: offset cel bands, stacked extrusion for the lock and the weight, cast shadows. There is no lighting model and no 3D.
- **Names:** one name per species merges the current per-ghost names (see the rationale notes). The owner should decide whether a ghost also gets a personal name.

## Process
- Read the steering files, handoff.md, ideas.md, the v1b code (lib.js, eye.js, scene.js, ui2.js, render.js, marker.js, lit eye.js, ghosts.js, lease.js) and the screenshots. Applied the mid-run course correction (no dark page).
- Built each species on a test page (`test.html`) and checked it at large size, in every pose and at 116 x 94 product size. Reworked several after seeing them. The padlock got more menace. The hand's sleeve read as an eggplant and its joints as bolts. The first fog read as broccoli with legs and was redrawn as one vapour body with a single broken outline.
- Built the sheets and rendered four review rounds (`shots/r1` to `r4`). Added the in-code readability check after round 2 and fixed every panel it flagged.
- Final export: 9 PNGs at 2x. Console: no errors or warnings in the final runs.
- Fonts: only Bangers, Comic Neue and Libre Caslon Text, loaded with `document.fonts.load()` before drawing. All art is drawn in canvas code; no third-party assets.
