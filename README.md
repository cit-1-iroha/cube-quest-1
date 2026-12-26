# CUBE QUEST!　白いキューブをねらえ！

Unreal Engine を使う中高生向け3Dゲーム制作体験の生徒用ページ。Vue 3 と JavaScript で構成した、12のミッションを行き来するシングルページアプリ。ゲーム本体と授業用プロジェクトは別途用意する。

## まず試す

教室のPCでは、`docs/index.html` をダブルクリックしてブラウザで開きます。画像、フォント、JavaScript、スタイルが入っているので、この1ファイルをコピーすればオフラインでも使えます。公開後は [GitHub Pages](https://cit-1-iroha.github.io/cube-quest-1/) からも開けます。

- 「ミッション開始」で01へ。一覧と上の番号から任意の手順に直接移動できる。
- 授業中はページの末尾に #mission-7 を付けたURLで07に直接入れる。#missions は一覧。
- 上の操作ガイドで編集時とプレイ中のキーを確認する。停止ボタンで演出を止められる。PCでは全画面にも切り替えられる。
- 進捗を端末に保存しません。旧版で保存した値も参照しません。アドレス末尾で閲覧中の章を指定できます。

## 授業前の確認

Third Person を土台にし、ひな形の移動とジャンプを残す。03にある制作中のゲーム画面は参考例。マップには敵をまだ置かない。07で初めてプレイヤーのグラフを開き、右ボタンから文字表示につなぐ。08以降で発射、寿命、炎、命中判定、追跡の順に進める。各図は説明用のループアニメーションです。UEプロジェクト本体は別途用意する。詳しい準備手順は TEACHER.md を参照。

## GitHub Pages で公開する

1. `cit-1-iroha/cube-quest-1` の Settings → Pages → Build and deployment → Source で GitHub Actions を選びます。
2. `main` に変更をプッシュすると、Publish Cube Quest がソースをテストしてビルドし、生成した `docs` を公開します。手動で実行するときは Actions → Publish Cube Quest → Run workflow で `main` を選びます。
3. deploy が成功したら、表示された公開URLでトップを開きます。URLの末尾に `#mission-7` を付けると、ミッション07が直接表示されます。

## 独自サブドメイン

ホスト名は未指定。準備ができたら対象の所有権を確認し、Settings → Pages → Custom domain に決めたホスト名だけを登録する。DNS管理画面でそのサブドメインの CNAME を cit-1-iroha.github.io に向ける。リポジトリ名や https:// はDNSの値に含めない。既存レコードは変更前に確認する。DNSと証明書の準備が済んだら Enforce HTTPS を有効にし、独自ホストの直下と各ミッションを確認する。現在はDNS変更も独自ドメイン予約も行っていない。

## 今後、ChatGPTから編集するとき

GitHub連携で対象リポジトリへのアクセスを有効にします。依頼例は「cit-1-iroha/cube-quest-1 のミッション07に接続前後の画像を加えて。スマホでも確認し、変更をプルリクエストにまとめて」です。`main` に取り込むと、設定済みの Actions が最新版をビルドして公開します。GitHub Desktop を使う場合は、次の作業前に Fetch origin → Pull origin を実行します。

| 変更内容 | 編集先 |
| --- | --- |
| 授業の説明、手順、ヒント、所要時間、画像名 | src/lessons.json |
| トップ、画面遷移、演出 | src/App.vue |
| 章ごとのHTML・CSSアニメーション | src/MotionPlate.vue |
| 配色、スマホ、背景やバッジの動き | src/style.css |
| 画像 | src/assets/ と src/images.js |
| URLのハッシュ解析 | src/state.js |
| 公開先とビルド設定 | .github/workflows/pages.yml と vite.config.js |

## 開発と教室用ファイルの再作成

Node.js 24 と npm を使用。プロジェクトのルートで実行する。

```powershell
npm ci
npm run dev
```

開発サーバーは Ctrl + C で止める。変更後は verify.bat でテストとビルドを実行できます。手動での確認方法は以下の通りです。

```powershell
npm test
npm run build
npm run preview
```

docs/index.html は生成物。直接修正せず、再ビルドする。GitHub Actions は公開のたびにソースから生成し、リポジトリのファイルは書き換えない。教室用コピーも更新する際はローカルでビルドし直す。カスタムドメイン設定は GitHub で管理する。

## 使用素材

Vue、Anime.js、GSAP、canvas-confetti、Lucide、Dela Gothic One、Barlow Condensed を利用。各ライセンスの表示はビルドの際にHTMLに含める。ゲーム画面1枚と授業用イラストはプロジェクト内の教材。外部の配信サービスから読み込む素材はない。

- [GitHub Desktop で既存のプロジェクトを公開する](https://docs.github.com/en/desktop/adding-and-cloning-repositories/adding-an-existing-project-to-github-using-github-desktop)
- [Pages 向けのワークフロー](https://docs.github.com/en/pages/getting-started-with-github-pages/using-custom-workflows-with-github-pages)
- [サブドメインの設定](https://docs.github.com/en/pages/configuring-a-custom-domain-for-your-github-pages-site/managing-a-custom-domain-for-your-github-pages-site)
