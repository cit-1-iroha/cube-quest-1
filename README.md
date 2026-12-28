# ゲーム制作ノート

Unreal Engine 5 の三人称テンプレートから、炎の弾で追跡する敵を倒すアクションを作る大学生向けの解説書です。

[公開版](https://cit-1-iroha.github.io/cube-quest-1/) を開くか、`docs/index.html` をダブルクリックします。教材の閲覧はオフラインでも可能です。ゲームは Unreal Editor で作ります。第1章で岩・建物・木を、第2章で炎と効果音を Fab から追加します。

## 読み方

- オープニングの章一覧から、タイトルやイラストを選んで記事を開きます。右サイドバーのイラストからも各章に移動できます。ヘッダーの「章一覧」でオープニングに戻ります。
- `#top` はオープニング、`#mission-4` は第4章、`#mission-4-part-2` は第4章の第2節です。進捗は保存しません。
- 各章のタイトル下に、これから作る仕組みをペープサート風の挿絵で示しています。挿絵は `docs/images/chapters/章番号.webp`、代替テキストは `src/lessons.json` の `coverAlt` で管理します。
- 「操作ガイド」でキー操作を確認できます。動く図は右下のボタンで停止・再開できます。画面例と配線図はクリックして拡大できます。
- 第1章ではワールドを作り、岩の凹凸、建物の入口、木の幹に合わせて当たり判定を設定します。第2〜8章では発射と飛行の仕組み、標的へのダメージ通知、射程、炎の表現を扱います。第9〜12章では敵、経路探索、効果音、照準を扱います。

## 文章と画像の編集

| 編集したい箇所 | ファイルと項目 |
| --- | --- |
| 章タイトル、導入文 | [src/lessons.json](src/lessons.json) の `title`、`intro`。サイドバーの短い章名は `name` |
| 節の見出し、説明、手順、表 | [src/lessons.json](src/lessons.json) の `sections[].heading`、`body`、`steps[].text`、`rows` |
| 画面例や動く図の説明、章末の確認と対処 | [src/lessons.json](src/lessons.json) の `legend`、`caption`、`check`、`help` |
| トップの紹介文、操作ガイド、ボタンやメニューの表示 | [src/App.vue](src/App.vue) |
| 配線図の補足文とノード名 | [src/blueprints.js](src/blueprints.js) |
| 動く図の中の文字 | [src/MotionPlate.vue](src/MotionPlate.vue) |
| 初期のブラウザータブ名、検索用のページ説明 | [index.html](index.html) の `title`、`meta name="description"` |

`src/lessons.json` の `id` は章番号です。たとえば第4章の文章は `"id": 4` を検索して編集します。

画像は `docs/images/` に置き、`src/lessons.json` の `cover` と `image` に `./images/chapters/1.webp` のような相対パスを記載します。開発中の表示と公開版は同じ画像ファイルを使います。

## 更新と公開

Node.js 24 で `npm ci` を実行し、`npm run dev` で開発用サーバーを起動します。

`npm test` と `npm run build` で検証します。ビルドすると `docs/index.html` と `docs/assets/` が更新されます。オフラインで配布するときは **`docs` フォルダーごと** コピーして、フォルダー内の `index.html` を開きます。GitHub Pages の公開元は GitHub Actions です。main へのプッシュで Publish Cube Quest がソースから再ビルドし、docs を公開します。

## 参考資料

- 第1章の当たり判定については、Epic Games の[スタティックメッシュの衝突設定](https://dev.epicgames.com/documentation/en-us/unreal-engine/setting-up-collisions-with-static-meshes-in-unreal-engine)、[自動凸型コリジョン](https://dev.epicgames.com/documentation/en-us/unreal-engine/add-a-collision-hull-to-a-static-mesh-using-the-auto-convex-collision-tool-in-unreal-engine)、[単純な判定と複雑な判定の違い](https://dev.epicgames.com/documentation/en-us/unreal-engine/simple-versus-complex-collision-in-unreal-engine)を参照できます。

- [ういやまラボ「UE5で弾を撃つ」](https://uhiyama-lab.com/ja/notes/ue/spawn-actor-projectile-guide/) を前半の構成の参考にしました。
- 配線図では必要なピンを抜粋しています。各ノードの入出力は Epic Games の [Apply Damage](https://dev.epicgames.com/documentation/en-us/unreal-engine/BlueprintAPI/Game/Damage/ApplyDamage)、[Event AnyDamage](https://dev.epicgames.com/documentation/unreal-engine/BlueprintAPI/AddEvent/Game/Damage/EventAnyDamage)、[Play Sound at Location](https://dev.epicgames.com/documentation/en-us/unreal-engine/BlueprintAPI/Audio/PlaySoundatLocation) で確認できます。
- [Fab ウィンドウ](https://dev.epicgames.com/documentation/unreal-engine/fab-window-in-unreal-engine)、[発射物の実装](https://dev.epicgames.com/documentation/unreal-engine/implementing-projectiles-in-unreal-engine)、[敵の作成](https://dev.epicgames.com/documentation/unreal-engine/designer-08-create-an-enemy-in-unreal-engine)、[位置を指定した再生](https://dev.epicgames.com/documentation/unreal-engine/API/Runtime/Engine/Kismet/UGameplayStatics/PlaySoundAtLocation/2) は Epic Games の資料を参照できます。
- Fab で探す際の候補は [Free Magic Niagara](https://www.fab.com/listings/d0fe50c4-6ebe-40d5-b78a-56960832f49e) と [Free Modular Magic SFX](https://www.fab.com/listings/f0422e67-33d3-4c6e-b7a1-1059193960de) です。
- 画面例は教材用の録画から抜き出したものです。Vue と Lucide のライセンスは `docs/THIRD-PARTY-NOTICES.txt` に収録しています。
