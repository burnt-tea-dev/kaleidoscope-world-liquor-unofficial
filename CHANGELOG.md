## 0.1.229 — 2026-12-03

Fix startup warnings for all 16 bar stool colors. Bar stools use placement, interaction and break events, and keep native dismounting. Pair with Tavern 0.6.231 and Grilling 2.8.280.

## 0.1.228 — 2026-12-02

Combine the reviewed main fixes with lazy loading for respawn collision data, fewer freezer and Frost save writes, Java Frost refreezing, and removal of idle bar stool ticks. Retain the paused-chunk Frost checks, drink sprites and original audio, Java alcohol tags, furniture and wall-record interactions, complete record stacks, used-hand freezer containers, and dropped-item motion. Pair with Tavern 0.6.231 and Grilling 2.8.280.

## 0.1.225 — 2026-11-17

Integrate the reviewed source for Frost paused chunks, thrown-drink sprites, 84 Java alcohol base tags, stool and wall-record interaction, complete record stacks, used-hand freezer containers and inventory drop motion. Preserve canonical respawn metadata reuse and all original release history. Pair with delivered Tavern 0.6.231 and Grilling 2.8.280. This source release preparation adds no new gameplay repair or client acceptance; publication and family installation remain disabled.

## 0.1.222 — 2026-11-16

Reuse unchanged validated respawn metadata parsing through a WeakMap keyed by the current Player handle. Read native dynamic properties and personal spawn at the original cadence, invalidate on actual raw/point changes, and return detached records. New handles are cold misses; malformed bytes and absent properties cannot revive earlier facts. Preserve Java respawn declarations, cancellation, anchor handling, UUIDs, saved formats and the exact Tavern 0.6.221 peer.

In an offline 20-player/1,000-tick sample, native property and spawn reads both remain 20,000 while JSON.parse falls from 20,000 to 20. This measures parsing work on stable handles, not native API reduction, memory, TPS or FPS. The existing 41 respawn source/API checks pass. The [current parity matrix](docs/PARITY-MATRIX.md) reassesses 31 feature domains, marks API candidates and keeps existing PR ownership including corrected frost-aging W221. No new tests, fixtures, CI, API upgrade, BDS, player-device or LIVE operation.

## 0.1.209 — 2026-11-10

Group drinks, food and furniture by use in the native creative inventory with short labels and shared icons. Restore the two already-visible green/pink pendant lamps to the catalog; keep every hidden variant and Java drink order. Pair both packs with the exact Tavern 0.6.221 source. Existing gameplay, SDK, item identities and saved formats remain unchanged; no new native/client result is claimed.

## 0.1.208 — 2026-11-09

Allow the reviewed NeoForge Adventure-mode jukebox insertion without admitting Spectator. Preserve the existing one-disc transaction and complete native stack storage. Pair BP/RP with the actual Tavern 0.6.217 manifests; SDK, UUIDs and saved formats are unchanged. Source callback checks do not establish native Adventure input or client audio/rendering.

## 0.1.207 — 2026-11-09

Correct the shared Java inventory owner when Creative has no room: discard the temporary product without a ground drop, while decrementing the freezer batch once. Keep normal insertion/merge priority, Survival drops, ordinary input debit, metadata, UUIDs, saved formats and exact T205/G238 peers. Five source counterexamples fail before the repair and pass afterward; the affected 119 source/API cases pass. [Official vanilla bytecode, scope and limits](docs/JAVA-INVENTORY-SETTLEMENT.md). No new BDS, saved-world, client or LIVE acceptance is claimed.

## 0.1.201 — 2026-11-06

Pair with merged Tavern 0.6.205 so W uses the corrected authoritative recipient-session publisher. This is a dependency-only release: retain W200 gameplay, resources, SDK, UUIDs and saved formats. The existing W200 native results retain their original scope; the changed T205 behavior and family saved-world validation belong to the coordinated candidate.

Highball Creative Flight remains unimplemented. The selected NeoForge expiry rule must preserve independent later grants; the current Native permission getter does not identify grant sources. See [grant contract and bounded capability finding](docs/CREATIVE-FLIGHT-GRANTS.md). No unfinished flight prototype is exported.

## 0.1.200 — 2026-11-06

Creative freezer fluid extraction drains the tank without producing a filled bucket or altering the complete inventory, including when full. Both maintained loader branches keep the original Creative container; current Creative tank-fill already matched them. Preserve W199's unconditional ordinary input debit when fluid transfer fails. Ten source counterexamples now pass within64 affected callback checks. Targeted native Player inventory/component-callback checks pass first13/same-QA restart7, preserving free/full inventories and the saved drained tank; see [scope and resolved QA prerequisites](docs/FREEZER-FLUID-INPUT.md#w200creative成功流體轉移). Paired versions advance together; exact T203/G238 CI inputs, SDK, UUIDs and save formats remain.

## 0.1.199 — 2026-11-06

Let a filled bucket enter an ordinary freezer input when a full tank rejects fluid transfer, matching both maintained Java branches. Reuse the existing complete native-stack storage and unconditional input debit, including Creative; leave the tank and save format unchanged. Eight source callback counterexamples now pass within the 46-check affected suite; native Player inventory/component-callback and same-QA persisted readback pass first17/restart13. Failed QA prerequisites remain documented and first17 was reused without replay; see [scope](docs/FREEZER-FLUID-INPUT.md). Paired pack/module/guide versions advance together; exact T203/G238 CI pins and SDK remain unchanged.

## 0.1.198 — 2026-11-06

Use the supported normal Player teleport path for Respawn. Both maintained Java clients clear XYZ motion for the author effect’s absolute-position packet; do not pass the unsupported Player keepVelocity option or invent replacement motion. Restore the original consumed-anchor permutation when teleport throws, and only give destination feedback and Hunger after success. Resolver, saved metadata, UUIDs and exact T203/G238 peers remain unchanged. Targeted native Player transport/effect and same-QA anchor reload checks passed (first18/restart5). Source fault coverage verifies anchor recovery on a transport exception. Client packet phases, drink input, heard sound and complete-family deployment remain outside this evidence; see docs/RESPAWN-RUNTIME-SOURCE-ADAPTER.md.

## 0.1.197 — 2026-11-06

Pair W196 native record storage with the final merged T203 and G238 sources. Preserve gameplay, the embedded SDK, UUIDs and saved formats; synchronize paired manifests/modules, guide version and the release baseline. Reuse W196's 25 native ItemStack, replacement-freezer and same-world reload checks at their original frozen peer scope. Acceptance/payment retain source callback coverage; legacy records cannot recover metadata already lost. No new small native cycle or client acceptance is claimed.

## 0.1.196 — 2026-11-06

Preserve the inserted native ItemStack instead of rebuilding a jukebox record from its type ID. Named discs retain lore and public dynamic properties through payment, ejection and storage reload. Record and freezer indexes stay separate when another block replaces the jukebox; failure recovery keeps the original stack and carrier. Legacy plain-ID rows still return a bare disc, with no invented restoration of metadata already lost. See [storage and validation scope](docs/JUKEBOX-REMOVAL.md).

Keep fixed T203/G237, existing UUIDs, carrier identity, original audio and SoundInstance playback. The new narrow native metadata/restart observer is supplied but has not run; previous native evidence retains its original scope. This is separate from the fixed W195/P133 batch.

## 0.1.195 — 2026-11-06

Pair W194 recovery with the fixed merged T203 and G237 sources. Preserve gameplay, the embedded SDK, UUIDs and saved formats; synchronize both manifests, modules, dependencies, guide version and release baseline. Reuse W194's 23 replacement and saved-freezer native checks at their original T202 scope. Complete jukebox ItemStack metadata preservation is a separate follow-up, with no new storage migration in this pair.

## 0.1.194 — 2026-11-06

Return the saved disc when commands or scripts replace a jukebox outside player-break and explosion events. Periodic cleanup now uses the existing disc-ejection owner and preserves a replacement furniture record. Old saved rows and failed-stop retries return a disc once; the existing ten-tick cleanup delay remains. See [source and validation scope](docs/JUKEBOX-REMOVAL.md).

Keep the W193 T202/G237 pair, SDK, save formats and UUIDs. The narrow native replacement/restart observer is supplied but has not run. Existing native evidence retains its original scope; no new native-input or complete jukebox parity claim.

## 0.1.193 — 2026-11-06

Pair the unchanged W192 gameplay with the fixed merged T202 and G237 sources. Keep the embedded SDK, UUIDs and saved formats. Native jukebox I/O passed 14 checks; the separate simulated interaction entry returned false without delivering a before event. The [jukebox scope](docs/JUKEBOX-REMOVAL.md) distinguishes those results. This is not a native-click or client parity claim.

## 0.1.192 — 2026-11-06

Eject a jukebox disc into the world rather than inserting it into the player inventory. Normal held-item interaction can eject from a full inventory; sneaking with an occupied hand leaves native block interaction available. Manual, break and explosion ejection share one owner with the Java drop origin/float spread and recoverable saved state on delivery failure. See [source and validation scope](docs/JUKEBOX-REMOVAL.md).

Save formats, UUIDs, embedded SDK and T201/G234 pairing remain unchanged. The QA-only real interaction observer is supplied for the common slot and has not run. Existing native evidence keeps its original scope.

## 0.1.190 — 2026-11-05

Return the stored custom disc when a jukebox is broken in Creative mode or destroyed by an explosion with `doTileDrops=false`. Java returns the container content independently of block-item loot. Both destruction paths now follow that rule, consume the saved disc once and stop only their own sound instance. See [source and validation scope](docs/JUKEBOX-REMOVAL.md).

Saved formats, UUIDs, track selection and existing sound instances are unchanged. No new native run or complete jukebox metadata/automation parity is claimed. Tavern remains 0.6.200.

## 0.1.191 — 2026-11-05

Pair with Tavern 0.6.201 and the fixed G234 source. Refresh the embedded foundation SDK from Tavern PR567 so complete multipart effect snapshots above 32 rows are accepted; per-part bounds, expiry and renewal remain active. Preserve W190 jukebox disc recovery, W189 water-eye precision and all saved formats and UUIDs.

## 0.1.189 — 2026-11-05

Match Java float addition when comparing the water surface to eye height. Eyes exactly at the original surface no longer incorrectly suppress Captain Gift; negative-Y and flowing-water boundaries follow the same rule. The regression calls the real liquid-contact and water-step functions. See [source and evidence scope](docs/CAPTAIN-GIFT.md).

Water-walking geometry and physics, saved formats and UUIDs remain unchanged. Existing W188 native evidence keeps its original scope; no new native run or full movement parity is claimed. Tavern remains 0.6.200.

## 0.1.188 — 2026-11-05

Captain Gift now clips descending movement using the original twelve water-fluid cells, Java float surface heights and inflated entity bounds. This replaces the one-source-block buoyancy shortcut, admits the original LivingEntity recipients, and preserves horizontal motion while composing this pack's jump/reverse-gravity impulses. Ordinary bodies and native Players use their measured liquid-gravity compensation. Targeted source, native source/flow/shore, stop/reacquisition and same-world restart scopes are documented in [Captain Gift](docs/CAPTAIN-GIFT.md); native ground/fallDistance flags and full movement parity remain incomplete.

Paired packs/modules/payload advance together; Tavern remains0.6.200. UUIDs and saved formats stay unchanged. Full-family admission and deployment are separate.

## 0.1.187 — 2026-11-05

Dependency-only pairing with Tavern 0.6.200 and the frozen Grilling 2.8.220 optional source-check peer. Paired manifests, modules, dependencies, generated guide version and release baseline advance together. World Liquor gameplay, recipes, resources, UUIDs and saved data retain 0.1.186 behavior.

Reuse the unchanged targeted death-drop, head/marker and native beheading-entry evidence at its original scope; this release does not rerun or relabel those observations. Complete-family saved-world first-load/restart and deployment are coordinated separately.

## 0.1.186 — 2026-11-05

Beheading now deduplicates against the complete native-plus-Luck cohort. A default skull already added by Luck prevents another beheading skull; renamed/lore-bearing heads remain distinct. The shared death-drop owner consumes the existing marker and preserves its two-tick no-list fallback. The old standalone beheading drop subscriber is removed.

The unspecified Java ordering between two NORMAL LivingDrops listeners remains explicit. When neither the original list nor Luck contains a matching head, the existing adaptation still adds one after the Treasure snapshot. No new persisted keys, formats or identities. See [source, counterexample and validation scope](docs/JAVA-DEATH-DROPS.md). This is a separate batch; W185 stays fixed in its coordinated deployment.

## 0.1.185 — 2026-11-05

Luck-added item types now enter the same death-drop snapshot as the original native items before Treasure Guide copies it. One owner handles both effects, preserves complete stack data and source positions, and consumes the cohort before spawning extras to prevent repeated callbacks from multiplying it again. The old independent Luck subscriber is removed. See [source and validation scope](docs/JAVA-DEATH-DROPS.md).

No persistence format changes. Mining, chest/fishing LootContext, pickup delay, beheading-listener ordering and rendered/audio fidelity remain explicit gaps. Human acceptance is optional; no deferred acceptance registration is required.

## 0.1.180 — 2026-10-30

Pair both packs with Tavern 0.6.194. World Liquor gameplay and translated content remain unchanged. The exact Tavern source pin, family gates and client acceptance remain pending.

## 0.1.179 — 2026-10-30

Pair both packs with Tavern 0.6.193 for its guide and extension startup fixes. World Liquor gameplay and translated content remain unchanged. Full-family native and client acceptance remain separate.

## 0.1.178 — 2026-10-30

Pair both packs with Tavern 0.6.192, which avoids repeated transmission of unchanged guide chapters. World Liquor gameplay and translations are retained. Family deployment and client evidence remain separate.

## 0.1.177

- Pair both packs with Tavern 0.6.191 for the T191 family catalog dependency.
- No World Liquor gameplay or translation changes.
- BDS, saved-world migration, deployment, and client acceptance remain unverified for this candidate.

## 0.1.176 — 2026-10-29

Restore English, Simplified Chinese and Traditional Chinese tooltip names for the guaranteed Crazy, Explosion, Respawn and Level Boost cocktail effects. Preserve the author's original names, including flavor text. The existing mixology check now exercises the actual shared Tavern tooltip and verifies every emitted World Liquor effect key in all three locales. No effect mechanics, recipes, item identities or dependencies change; full-family deployment and rendered-client acceptance remain pending.

## 0.1.175

Dependency-only pairing with Tavern 0.6.190; gameplay unchanged from 0.1.174.

## 0.1.174 — 2026-10-29

Treasure Guide mob drops follow Java `onLivingDrops`: the damage source's owner (the shooter, not the arrow) with the effect rolls once per death against 0.15 + 0.05 × amplifier, and on success every entry of the native `entityItemDrop` list is copied at that item's position from a snapshot of the list. This replaces the one-tick nearby-item scan that could duplicate unrelated drops or thrown items. No other gameplay, recipes, resources or identities change.

## 0.1.173 — 2026-10-29

Beheading follows Java `EventHandlers.onLivingIncomingDamage` / `onLivingDropsBeheading` more closely: the beheaded marker is a persistent entity property instead of a per-session map, a blocked kill falls back to set-1 / hurt-2 / set-0 with the attacker attributed and re-entry suppressed, the head is deduplicated against the native death-drop list (an entity without drops gets it two ticks later), and a player head carries its owner as name and lore. The hit itself is unchanged (attacker-attributed 10000 on the direct hit, bosses tag, chance 0.04 + 0.03 × amplifier). No other gameplay, recipes, resources or identities change.

## 0.1.172 — 2026-10-29

Pudding remainder follows Java `CompatFoodItem.finishUsingItem`: after the effects and the native debit, an emptied used slot receives the new bowl in hand, while remaining servings or Creative spawn one bowl at the player instead of inserting it into the inventory. The branch is read from the used slot one tick after completion, so it does not depend on the native debit/callback order; a slot the player changed in that tick goes through Java `Inventory.add`. No other gameplay, recipes, resources or identities change. Native debit order and real-player acceptance remain open.

## 0.1.170 — 2026-10-28

Complete the current Java content adoption with native waterlogged-eye detection. Preserve the frozen W169 identity as an unpublished predecessor; all adopted lamps, cabinets, Luck+ and current effects carry forward. See [the final release scope](https://github.com/burnt-tea-dev/kaleidoscope-world-liquor-unofficial/blob/98012b796845857825dfb76dc7e6935fa526725e/docs/RELEASE-NOTES-0.1.170.md).

## 0.1.169 — 2026-10-28

Adopt NeoForge1.1.12 / Forge1.1.13 pendant lamps, dye recipes, cabinet models/textures, Dassai custom Luck+, Explosion power, underwater CaptainGift exclusion and air-jump velocity. Luck currently rerolls emitted native mob-death loot, adding only previously absent types and preserving full ItemStack metadata; mining/chest/fishing/global Java context and TreasureSense outlines remain open. Requires BDS1.26.60, server2.12.0-beta and Beta APIs experiment. Actual native drops pass in isolated QA; full-family admission and human rendering/audio/gameplay acceptance remain separate.

## 0.1.168 — 2026-10-27

Replace the finite 32-alias jukebox audio bank and global stop commands with individual engine SoundInstance handles. Preserve original audio, legacy/current saved discs and wall-record ownership; expire playback against the selected Java song duration. Declare Script API 2.10.0 and retain canonical T187/G181 pairing. An isolated BDS 1.26.52.3 first load/restart verifies 40 handles and three saved-disc rows. Native custom records still fail the tested engine's parser with Beta APIs and remain a separate reproducible diagnostic. Full native redstone/hopper semantics, actual client sound and complete-family admission remain open. See [the release scope](docs/RELEASE-NOTES-0.1.168.md).

## 0.1.167 — 2026-10-27

Adopt the Maotai effect table shared by NeoForge1.1.12 CF9217896 and Forge1.1.13 CF9217901 for direct drinks and signature cocktails. All other current source repairs and save identities remain intact. New pendant lamps, custom Luck/global loot, changed cabinet assets and remaining branch changes are reviewed but not implemented in this scoped release.

## 0.1.166

Dependency-only pairing with Tavern 0.6.186. Advance World Liquor's paired BP/RP identity, guide payload version and exact Tavern dependencies; preserve all other gameplay, recipes, resources and creative membership. Existing W165 evidence is not transferred to this candidate. Canonical CI and complete-family initialization, saved-world and rendered-client acceptance remain pending.

# Change history

## 0.1.165

Skip native personal-spawn queries for players without confirmed World Liquor respawn metadata. Confirmed records keep their one-tick check, late declarations become active immediately, and a changed native point still retires stale metadata before that point can be reused. A direct four-player, twenty-callback comparison of the real old/new modules records 80→0 native queries without records and 80→20 with one record. This measures source API work only; CPU, TPS, FPS and rendered-client improvement remain unmeasured. The P70 complete-family update subsequently passed static admission, consistent stopped-world backup, first load/restart of the same saved-world copy, installation and exact readback; see the [dated deployment observation](docs/evidence/family-w165-deployment-20261027.json). Its sample had no custom container inventory or native freezer input container and does not establish container UI, arbitrary ItemStack or human acceptance. Startup warnings remain. W165 was subsequently published through the [verified manual workflow](https://github.com/burnt-tea-dev/kaleidoscope-world-liquor-unofficial/actions/runs/40451637457); the [current download](README.md#current-maintained-source) contains only owned BP/RP and does not include separate private family author repairs.

## 0.1.164

Restore the original freezer renderer's position/slot-seeded ingredient placement, independent yaw and dry/wet ordinary-item heights for the existing snowball, blue-dye and slime-ball sprites. Preserve sparse native slot identity, authoritative item storage, result/fluid surfaces and no-repeat movement refresh. Retire this display owner's historical source projections; current behavior is checked against recorded execution of the original Java method. Generic full-stack rendering, block-item models, absolute UV orientation and rendered-client acceptance remain open. Pair with canonical Tavern 0.6.185 and Grilling 2.8.157.

## 0.1.163

Pair both packs with Tavern 0.6.185 after its Java Mead success-feedback correction. Only paired release/module/dependency and generated guide payload version identities change; World Liquor gameplay, recipes, effects, resources, UUIDs and saved data retain W161/W162 bytes. The W162 source and release-history entry remain preserved. Grilling 2.8.157 is the target optional source-check peer. Final canonical peer pins, complete-family fresh-world first-load/restart and client acceptance remain pending.

## 0.1.162

Pair both packs with Tavern 0.6.184 for the fresh-world family source, with Grilling 2.8.157 as the target optional source-check peer. Only paired release/module/dependency and generated guide payload version identities change; all World Liquor gameplay, recipes, effects, resources, UUIDs and saved data retain W161 bytes. The runtime anchor was frozen before Tavern's canonical merge to avoid a source-pin cycle. The metadata follow-up now pins canonical T184 `79ac1fb82e06ddd07993cf7b9140dfbf1cfd09fc` and G157 `2e3ef63839e38f84b4a0109957077ac00a140697`, preserving the frozen W162 runtime, baseline, release history and archive digest. Current canonical CI, complete-family fresh-world first-load/restart, saved-world admission and client acceptance remain pending. The later W163/T185 source branch is separate and is not promoted by this pairing.

## 0.1.161

Pair both packs with Tavern 0.6.183 for consolidated placed-bottle facing and owner reads. Only release/module/dependency and guide payload version identities change in World Liquor; recipes, effects, resources, UUIDs and saved data retain W160 behavior. Grilling 2.8.155 remains the optional source-check peer with its reviewed current canonical tools. Complete-family saved-world gates and rendered-client acceptance remain separate and pending.

## 0.1.160

Pair both packs with Tavern 0.6.182 for its shared guide settings navigation and active-language labels. Only release/module/dependency and guide payload version identities change in World Liquor; recipes, effects, resources, UUIDs and saved data retain W159 behavior. Grilling 2.8.155 remains the optional source-check peer. Complete-family saved-world gates and rendered-client acceptance remain separate and pending.

## 0.1.159

Bound foundation retries after NACK/timeouts, replace queued snapshots with current data, deduplicate acknowledged background snapshots and recover the original native owner when it loads. Retain native inventory authority and clear legacy data only after its exact successful ACK. Pair both packs with frozen Tavern 0.6.181; full-family saved-world, LIVE performance and client acceptance remain pending.

## 0.1.158

Pair both packs with Tavern 0.6.180 for its shared potion-bottle liquid tint repair. Retain W157 gameplay, resources, storage identities and the optional Grilling 2.8.155 source-check peer. Only release, module, dependency and guide payload version identities change; complete-family and client acceptance remain pending.

## 0.1.157

Bind deferred furniture interactions to the accepted hand and block context, and move observable potion identity into the shared captured-item comparison used by furniture, freezer storage and drink callbacks. Restore the exact official Minecraft 1.21.1 blue-dye sprite. The affected furniture, captured-item and sprite domains now use current behavior and Java resource contracts; their superseded inverse-source projections are retired. Pair with Tavern 0.6.179 and retain optional Grilling 2.8.155 source checks. Pack/module UUIDs and saved data keys remain unchanged. See [validation, preserved candidate history and limits](docs/PARITY-MATRIX.md) and the [remaining freezer visual plan](docs/audit/FREEZER-VISUAL-REVIEW-20261024.md).

## 0.1.156

Superseded unmerged pairing candidate: preserve W155 functional runtime and change only package/module/dependency and payload identities for Tavern 0.6.179. Its immutable claim and release-history record remain unchanged. W157 consolidates the shared captured-item implementation and affected validation domains; see [current scope](docs/PARITY-MATRIX.md).

## 0.1.155

Superseded unmerged candidate: add deferred furniture continuity guards and correct the freezer blue-dye sprite, paired with Tavern 0.6.178. All four World Liquor source CI jobs passed, but the T178 companion failed effect-track retirement, so the pair was not merged. T179 corrects empty-effect track re-creation. The original claims, history and results retain their scope; see [current validation and limits](docs/PARITY-MATRIX.md).

## 0.1.153

Pair both packs with Tavern0.6.176 and optional Grilling2.8.154 source checks. Change only package/module/dependency and payload-version identities from W152, preserving the W151 gameplay, collision and freezer material repairs. Exact successor peer commits, freeze, canonical CI and publication remain pending. New Java Forge1.20.1 file9217901, NeoForge1.21.1 file9217896 and separate26.1.2 file9087098 remain adaptation pending; this pairing does not change their recipes or effects. Native/saved-world checks and human-client acceptance require their own results. See [scope](docs/RELEASE-NOTES-0.1.153.md).

## 0.1.152

Pair both packs exactly with Tavern 0.6.175 and update their release/module identities plus the payload version. Preserve all functional W151 payload data and every other non-manifest runtime byte. The optional source-check peer is Grilling 2.8.153; final canonical T175/G153 commit pins are recorded in a metadata-only follow-up. The frozen runtime/archive is unchanged. Local exact-peer checks and canonical CI remain distinct from publication readiness. W151 and earlier release histories remain unchanged. Complete-family native/saved-world gates and human client acceptance remain separate and pending. See [pairing scope](https://github.com/burnt-tea-dev/kaleidoscope-world-liquor-unofficial/blob/98012b796845857825dfb76dc7e6935fa526725e/docs/RELEASE-NOTES-0.1.152.md).

## 0.1.148

Pair with Tavern 0.6.170 using exact BP/RP dependencies and synchronized release/guide versions. Preserve World Liquor pack/module UUIDs and all gameplay, recipes, storage and presentation. The optional Grilling 2.8.144 source-check peer is unchanged. No Elbow or Treasure gameplay repair is included. Full family and client acceptance remain pending.

## 0.1.147

Move the existing animated freezer material definitions to the standard `materials/entity.material` entry and verify every World Liquor entity/render-controller material alias against its registry and builtin parent. Preserve texture pixels, alpha, UV animation, recipes and storage; pair with Tavern 0.6.169 and retain the optional Grilling 2.8.144 source-check peer. [Source evidence](https://github.com/burnt-tea-dev/kaleidoscope-world-liquor-unofficial/blob/98012b796845857825dfb76dc7e6935fa526725e/docs/evidence/freezer-material-registry-20261015.md) records the client failure and source checks; actual restored client rendering remains pending.

## 0.1.146

Visit fresh effect recipients instead of polling all players each tick, avoid velocity reads for passive effects, and skip unchanged freezer-display teleports while preserving repair and result-height updates. Snapshot revocation/expiry, per-tick gameplay, saved progress and item ownership remain intact. Pair with Tavern 0.6.168 and Grilling 2.8.144; see the [focused evidence](docs/evidence/performance-20261015.md). Actual client latency/FPS acceptance remains pending.

## 0.1.144

Pair with Tavern 0.6.166 and Grilling 2.8.142 for ignored-state HUD pruning and bounded shaker preview caching. World Liquor changes only release and paired dependency identities; gameplay, saved ownership and assets remain unchanged. Client latency and performance acceptance remain pending.

## 0.1.143

Pair with Tavern 0.6.165 and Grilling 2.8.141 for source-backed Java shaker coordinates and remaining-use eating HUD synchronization. Only package, module, payload identity and paired dependencies change here. Existing gameplay, saved ownership and assets remain unchanged; rendered-client acceptance remains pending.

## 0.1.142

Pair both packs with Tavern 0.6.164 and Grilling 2.8.140 for the formal family HUD layout, touch and native-token-filter repair. World Liquor gameplay, saved ownership and assets are preserved. Existing beta publication remains supported; this release uses the exact version tag and baseline1 artifacts. Client rendering and full Java parity remain unverified.

## 0.1.131

Filter unrelated script events before foundation payload byte counting/parsing, and mirror the allocation-reduced UTF-8 counter from Tavern. Supported channel validation, transport packets, scheduling and W gameplay remain unchanged; pair with Tavern T154 and Grilling G132. See [release scope](docs/RELEASE-NOTES-0.1.131.md). Native watchdog and human acceptance require this candidate’s own evidence.

## 0.1.126

Prepare complete registration packets in bounded startup batches before BEGIN; preserve protocol bytes, recipes, timing, assets and storage semantics. Pair with Tavern T149 and Grilling G130. See [release scope](https://github.com/burnt-tea-dev/kaleidoscope-world-liquor-unofficial/blob/98012b796845857825dfb76dc7e6935fa526725e/docs/RELEASE-NOTES-0.1.126.md). Native performance and human acceptance remain separately tracked.

## 0.1.124

Draft-only exact pairing with Tavern T147 (HUD200). Preserve all W123 gameplay, guide data, recipes and assets; update only package, module, dependency and payload identities with an append-only freeze. See [candidate scope](https://github.com/burnt-tea-dev/kaleidoscope-world-liquor-unofficial/blob/98012b796845857825dfb76dc7e6935fa526725e/docs/RELEASE-NOTES-0.1.124.md).

## 0.1.122

Pair both packs with Tavern T145 and keep the current G125 integration peer. Preserve all W121 gameplay, guide data and assets; see [release scope](https://github.com/burnt-tea-dev/kaleidoscope-world-liquor-unofficial/blob/98012b796845857825dfb76dc7e6935fa526725e/docs/RELEASE-NOTES-0.1.122.md).

## 0.1.121

Pair both packs with Tavern T144 and pin the current G125 integration peer. Preserve all W120 gameplay, guide data and assets; see [release scope](https://github.com/burnt-tea-dev/kaleidoscope-world-liquor-unofficial/blob/98012b796845857825dfb76dc7e6935fa526725e/docs/RELEASE-NOTES-0.1.121.md).

## 0.1.120

Fix direct LivingEntity admission for beheading and elbow feedback while preserving ground-crit filters, all W119 gameplay data and shared guide content. Consolidate current gap and verification indexes; complete beheading phases/head ownership and other native gaps remain open. See [source scope](docs/RELEASE-NOTES-0.1.120.md).

## 0.1.119

保留 canonical W118 魚類 LivingEntity 效果入口、確認重生錨與全部指南，只同步身份及 Tavern T142 相依。 見[本版說明](https://github.com/burnt-tea-dev/kaleidoscope-world-liquor-unofficial/blob/98012b796845857825dfb76dc7e6935fa526725e/docs/RELEASE-NOTES-0.1.119.md)。

## 0.1.118

承接已發布 W117 `0ebf77ed7d302f453e75d9c56cc603e709ed226d` 的 67 個三語指南條目與配套四個 AMW 頁面修正，配對 T141／G122。以 84 類 LivingEntity gate 補回魚類效果與 accepted hurt 歸屬；保留來源／API 26 案例與交叉審查 8 案例的原證據。舊 trial 原生 21／22 不改名，新配對原生首次 21／重啟 22 與嚴格 recorder 已通過；見 [本版說明](docs/RELEASE-NOTES-0.1.118.md)。

## 0.1.117

保留 W116 全部 67 個三語指南條目、配方、作者資源及已確認重生錨修補，只同步新身份與 Tavern T140 相依。T140 補齊完整安裝家族四頁指南；公開配對仍為 223 條目。見 [本版說明](docs/RELEASE-NOTES-0.1.117.md)。

## 0.1.116

保留已發布主線 67 個三語指南條目，整合確認下界重生錨修補，配對 Tavern T139／Grilling G122；保存舊 trial 與已發布 W113 的各自來源及歷史。 見 [本版說明](https://github.com/burnt-tea-dev/kaleidoscope-world-liquor-unofficial/blob/98012b796845857825dfb76dc7e6935fa526725e/docs/RELEASE-NOTES-0.1.116.md)。

## 0.1.113

Rewrite all 67 product and furniture guide entries with brief uses, complete preparation data and accurate platform limits. Pair with Tavern 0.6.136 while retaining W112 gameplay, data, assets and saved identities; see [release scope](docs/RELEASE-NOTES-0.1.113.md).
## 0.1.115

- Pair exactly with Tavern T138 while preserving the confirmed-anchor implementation and all current author data, assets and gameplay.
- Retain prior and parallel source histories; current native/CI/client/private LIVE scopes remain distinct.

## 0.1.114

- 保留 W113 全部重生錨／作者適配，僅同步 identity 與 Tavern 0.6.137 宿主相依。
- [本版驗證與限制](https://github.com/burnt-tea-dev/kaleidoscope-world-liquor-unofficial/blob/98012b796845857825dfb76dc7e6935fa526725e/docs/RELEASE-NOTES-0.1.114.md)。


## 0.1.113

- 確認原生下界重生錨的新出生點 metadata，保留 repeat／取消／重生／離線邊界，配對 T136 與已審查 G120 helper。
- 詳細範圍及驗收限制見 [本版說明](docs/RELEASE-NOTES-0.1.113.md)。

## 0.1.112

Update the exact Tavern dependency to 0.6.135 with a fresh package identity. All W111 World Liquor gameplay, data and artwork remain unchanged, and W111/W110 histories are preserved. The reviewed T135 peer is pinned; new paired CI and native/client acceptance remain pending; see [release scope](https://github.com/burnt-tea-dev/kaleidoscope-world-liquor-unofficial/blob/98012b796845857825dfb76dc7e6935fa526725e/docs/RELEASE-NOTES-0.1.112.md).

## 0.1.111

Pair both packs with Tavern 0.6.134 while preserving the current-author Dassai correction, four cocktail models and source-art checks from W110. The reviewed T134 source is pinned; final paired CI and native/client acceptance remain pending; see [release scope](https://github.com/burnt-tea-dev/kaleidoscope-world-liquor-unofficial/blob/98012b796845857825dfb76dc7e6935fa526725e/docs/RELEASE-NOTES-0.1.111.md).

## 0.1.110

Restore current-author Dassai Q3–Q6 Luck amplifiers1/3/5/7 and four coupled cocktail models/atlases plus two authored inventory sprites. Retain reviewed T132/G119 pairing and original W109 histories; see [release scope](https://github.com/burnt-tea-dev/kaleidoscope-world-liquor-unofficial/blob/98012b796845857825dfb76dc7e6935fa526725e/docs/RELEASE-NOTES-0.1.110.md).

## 0.1.109

Pair both packs with Tavern 0.6.132 for its shared splash dispatch, shaker input/rollback, living-recipient and presentation repairs. World Liquor gameplay, recipes and guide data retain their existing content; [release scope](https://github.com/burnt-tea-dev/kaleidoscope-world-liquor-unofficial/blob/98012b796845857825dfb76dc7e6935fa526725e/docs/RELEASE-NOTES-0.1.109.md) separates exact pairing from native/client/live acceptance.

## 0.1.108 candidate

Prepare both packs for Tavern 0.6.131 and recognize Grilling 2.8.118's two additional zero-collision displays in shared Respawn checks. Unknown helpers remain rejected. Release freeze and native/client/live verification are pending; see [candidate scope](https://github.com/burnt-tea-dev/kaleidoscope-world-liquor-unofficial/blob/98012b796845857825dfb76dc7e6935fa526725e/docs/RELEASE-NOTES-0.1.108.md).

## 0.1.107

Pair both packs with Tavern 0.6.130 for its native-label routing and storage-display maintenance repairs. World Liquor gameplay and the shared seven-section guide data remain unchanged; see [release scope](https://github.com/burnt-tea-dev/kaleidoscope-world-liquor-unofficial/blob/98012b796845857825dfb76dc7e6935fa526725e/docs/RELEASE-NOTES-0.1.107.md).

## 0.1.106

Pair both packs with Tavern 0.6.129 for its cocktail interaction, placed shaker preservation, presentation and supported-effect repairs. World Liquor recipes and the shared guide projection remain on the existing API; see [release scope](https://github.com/burnt-tea-dev/kaleidoscope-world-liquor-unofficial/blob/98012b796845857825dfb76dc7e6935fa526725e/docs/RELEASE-NOTES-0.1.106.md).

The maintained version is declared in [baseline.json](baseline.json). Append-only package identities are recorded in [release-history.json](release-history.json); source changes and their scoped verification are in the matching `docs/RELEASE-NOTES-<version>.md` and [GitHub Releases](https://github.com/casama233/kaleidoscope-world-liquor-unofficial/releases).

The mixed historical installation, build and regression descriptions formerly on the homepage are preserved in [the archived README](https://github.com/burnt-tea-dev/kaleidoscope-world-liquor-unofficial/blob/98012b796845857825dfb76dc7e6935fa526725e/docs/archive/README-before-current-build-20261008.md). Its 0.1.16/0.1.37, Tavern 0.6.53 and Cookery 1.0.6 instructions are historical, not the current package contract.
