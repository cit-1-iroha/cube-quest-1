# CUBE QUEST!　白いキューブをねらえ！

Unreal Engine を使う中高生向け3Dゲーム制作体験の生徒用ページ。Vue 3 と JavaScript で構成した、12のミッションを行き来するシングルページアプリ。ゲーム本体と授業用プロジェクトは別途用意する。

## まず試す

docs/index.html をダブルクリックする。画像、フォント、JavaScript、スタイルは埋め込み済み。インターネットに接続しない教室でもこの1ファイルで使える。リポジトリ直下の index.html は開発用。

- 「ミッション開始」で01へ。一覧と上の番号から任意の手順に直接移動できる。
- 授業中はページの末尾に #mission-7 を付けたURLで07に直接入れる。#missions は一覧。
- 上の操作ガイドで編集時とプレイ中のキーを確認する。停止ボタンで演出を止められる。PCでは全画面にも切り替えられる。
- 進捗を端末に保存しません。旧版で保存した値も参照しません。アドレス末尾で閲覧中の章を指定できます。

## 授業前の確認

Third Person を土台にし、ひな形の移動とジャンプを残す。03にある制作中のゲーム画面は参考例。マップには敵をまだ置かない。07で初めてプレイヤーのグラフを開き、右ボタンから文字表示につなぐ。08以降で発射、寿命、炎、命中判定、追跡の順に進める。各図は説明用のループアニメーションです。UEプロジェクト本体は別途用意する。詳しい準備手順は TEACHER.md を参照。

## Windows で GitHub Desktop を使う

1. アプリの File → Options → Accounts でアカウントが cit-1-iroha であることを確認する。
2. 配置した cube-quest フォルダを GitHub Desktop にドラッグ、または File → Add local repository で選択する。新規リポジトリの作成操作は不要。
3. Publish repository で所有者 cit-1-iroha、名前 cube-quest を選ぶ。公開リポジトリとしてよければ Keep this code private を外す。非公開リポジトリで Pages を利用する場合は契約条件を確認する。既に同名のリポジトリが存在する場合は上書きしない。
4. GitHub 上の Settings → Pages → Build and deployment → Source に GitHub Actions を指定する。
5. 初回は Actions → Publish Cube Quest → Run workflow で main を選んで実行。自動実行済みで成功なら再実行不要。deploy のURLを開き、トップと #mission-7 の両方で読み込めることを確認する。

公開先候補は https://cit-1-iroha.github.io/cube-quest/ 。公開の完了は Actions の結果と実際の表示で確認する。別の所有者や別名のリポジトリでは公開ジョブが動かないようにしている。

## 独自サブドメイン

ホスト名は未指定。準備ができたら対象の所有権を確認し、Settings → Pages → Custom domain に決めたホスト名だけを登録する。DNS管理画面でそのサブドメインの CNAME を cit-1-iroha.github.io に向ける。リポジトリ名や https:// はDNSの値に含めない。既存レコードは変更前に確認する。DNSと証明書の準備が済んだら Enforce HTTPS を有効にし、独自ホストの直下と各ミッションを確認する。現在はDNS変更も独自ドメイン予約も行っていない。

## 今後、ChatGPTから編集するとき

GitHub連携で対象リポジトリへのアクセスを有効にする。依頼例は「cit-1-iroha/cube-quest のミッション07に接続前後の画像を加えて。スマホでも確認し、変更をプルリクエストにまとめて」。main に取り込むと、設定済みの Actions が最新版をビルドし、公開する。Windowsでは次の作業前に Fetch origin → Pull origin を実行する。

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
