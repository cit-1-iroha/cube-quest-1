# ゲーム制作ノート

Unreal Engine 5 の三人称テンプレートから、炎の弾で追跡する敵を倒すアクションを作る大学生向けの解説書です。

[公開版](https://cit-1-iroha.github.io/cube-quest-1/) を開くか、`docs/index.html` をダブルクリックします。教材の閲覧はオフラインでも可能です。ゲームは Unreal Editor で作ります。追加の岩、炎、効果音は第1章で Fab からまとめてプロジェクトに追加します。

## 読み方

- 「章一覧」から記事を選びます。`#mission-4` は第4章、`#mission-4-part-2` は第4章の第2節です。進捗は保存しません。
- 各章のタイトル下に、これから作る仕組みをペープサート風の挿絵で示しています。挿絵は `src/assets/chapters/章番号.webp`、代替テキストは `src/lessons.json` の `coverAlt` で管理します。
- 「操作ガイド」でキー操作を確認できます。動く図は右下のボタンで停止・再開できます。画面例と配線図はクリックして拡大できます。
- 第1〜6章では標的へのダメージ通知、球の衝突、発射と命中を個別に検証します。第7〜8章では炎と中庭、第9〜12章では敵、経路探索、効果音、照準を扱います。

## 更新と公開

Node.js 24 で `npm ci` を実行し、`npm run dev` で開発用サーバーを起動します。本文は `src/lessons.json`、動く図は `src/MotionPlate.vue`、配線図は `src/blueprints.js` と `src/Blueprint.vue`、画面例は `src/assets` と `src/images.js` で管理します。

`npm test` と `npm run build` で検証し、生成した `docs/index.html` を教室用に使えます。GitHub Pages の公開元は GitHub Actions です。main へのプッシュで Publish Cube Quest がソースから再ビルドし、docs を公開します。

## 参考資料

- [ういやまラボ「UE5で弾を撃つ」](https://uhiyama-lab.com/ja/notes/ue/spawn-actor-projectile-guide/) を前半の構成の参考にしました。
- 配線図では必要なピンを抜粋しています。各ノードの入出力は Epic Games の [Apply Damage](https://dev.epicgames.com/documentation/en-us/unreal-engine/BlueprintAPI/Game/Damage/ApplyDamage)、[Event AnyDamage](https://dev.epicgames.com/documentation/unreal-engine/BlueprintAPI/AddEvent/Game/Damage/EventAnyDamage)、[Play Sound at Location](https://dev.epicgames.com/documentation/en-us/unreal-engine/BlueprintAPI/Audio/PlaySoundatLocation) で確認できます。
- [Fab ウィンドウ](https://dev.epicgames.com/documentation/unreal-engine/fab-window-in-unreal-engine)、[発射物の実装](https://dev.epicgames.com/documentation/unreal-engine/implementing-projectiles-in-unreal-engine)、[敵の作成](https://dev.epicgames.com/documentation/unreal-engine/designer-08-create-an-enemy-in-unreal-engine)、[位置を指定した再生](https://dev.epicgames.com/documentation/unreal-engine/API/Runtime/Engine/Kismet/UGameplayStatics/PlaySoundAtLocation/2) は Epic Games の資料を参照できます。
- Fab で探す際の候補は [Free Magic Niagara](https://www.fab.com/listings/d0fe50c4-6ebe-40d5-b78a-56960832f49e) と [Free Modular Magic SFX](https://www.fab.com/listings/f0422e67-33d3-4c6e-b7a1-1059193960de) です。
- 画面例は教材用の録画から抜き出したものです。Vue と Lucide のライセンスは生成時に HTML に含めます。
