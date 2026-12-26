# 授業前にそろえるもの

## 実施条件　｜　Windows・Unreal Engine 5.9 を想定

Webサイトはゲームの仕組みを解説する教材です。UEプロジェクト本体は別途ご用意ください。部品名と設定値は以下の授業用構成を想定しています。

Chrome または Edge で開きます。URLの末尾に #mission-7 などを付けると該当の章に直接移動します。進捗を保存する機能はありません。各章の図は自動で繰り返し再生され、上部のボタンで一時停止できます。

## 180分の時間配分

| 経過時間 | 内容 |
| --- | --- |
| 0〜8分 | 01　ゲームエンジンの役割 |
| 8〜20分 | 02　移動とジャンプ |
| 20〜30分 | 03　Fab と岩の配置 |
| 30〜40分 | 04　移動・回転・拡大縮小 |
| 40〜55分 | 05　メッシュとコリジョン |
| 55〜85分 | 06　マップの自由制作 |
| 85〜95分 | 休憩 |
| 95〜109分 | 07　Blueprint の実行順序 |
| 109〜121分 | 08　弾の生成と速度 |
| 121〜131分 | 09　衝突と弾の寿命 |
| 131〜140分 | 10　Niagara と炎の表現 |
| 140〜160分 | 11　命中時の条件分岐 |
| 160〜180分 | 12　追跡する敵のAI |

## 01〜02　Third Person の土台

「ゲーム → Third Person → バリアントなし」でひな形を用意します。標準の移動とジャンプを残し、敵や攻撃はまだ登場させません。講師は作成画面を示し、生徒は同じ構成の配布版を開きます。配布版は事前に各PCへ展開し、初回起動を済ませます。

プレイは選択ビューポートを使います。移動・視点・ジャンプ・停止の動作を確認します。既存の攻撃と入力が重複しないように、講師用の完成版と生徒用の開始版を分けます。

## 03〜06　岩と自由制作

Fab の素材ごとに、価格、対応バージョン、必要なプラグイン、取得条件と教室での使用条件を確認します。当日の取得が難しい場合は、利用条件を満たす素材を事前に各PCへ導入します。

平たい岩、木、橋、壁などを用意します。岩は元データを残して複製し、箱判定と調整済みのモデルを分けます。同じメッシュを参照する配置物には、メッシュ側の編集が共通で反映されます。

### 岩の実演手順

Static Mesh Editor で Simple Collision を表示します。複製した岩の単純判定を必要に応じて外し、Add Box Simplified Collision で箱を追加します。足が浮く例を示した後は箱を外して Auto Convex Collision を開きます。Hull Count の上限を変えて Apply し、差を比較して保存します。

岩の判定がプレイヤーを Block することと、上面の高さや傾斜が着地に適していることを確認します。マップには、射撃用の広場とAIが移動できる平地を残します。

## 07〜10　球を飛ばし、炎を重ねる

### 準備しておく部品

プレイヤーの Arrow Component に ShotPoint と名前を付け、キャラクターの衝突範囲の外側、胸の少し前に置きます。授業版の発射方向はプレイヤーの正面とします。

プレイヤー側に ShotPoint → Get World Transform を用意し、出力は未接続にします。BP_Ball は Actor で作成し、Sphere Collision をルートにします。子の Mesh の衝突は無効にします。Projectile Movement の移動対象はルートの球とし、物理シミュレーションをオフにします。

### 生徒が組み立てる発射処理

07　Right Mouse Button の Pressed から Print String（FIRE）に接続します。入力をほかの処理で消費していないか確認します。

08　同じ白線の先に Spawn Actor from Class を追加します。Class は BP_Ball、Spawn Transform は ShotPoint のワールド変換です。初速と最高速を1500、重力倍率を0にします。初速だけを750に下げて比べ、1500に戻します。

09　弾と壁・岩・敵が互いに Block するように設定します。Sphere Collision の On Component Hit に Print String（HIT）をつなぎます。発射直後に自分に当たる場合は、発射位置と衝突の対象を確認します。Event BeginPlay に Set Life Span（Self、2秒）をつなぎます。

10　球判定の子として Niagara コンポーネントを追加し、炎の Niagara System を指定します。Mesh のみ Visible をオフにします。炎が残る場合は、別に生成した演出の寿命と粒子の空間設定を確認します。

> 復帰用　発射、炎、命中の各段階を別のコピーとして保存します。進行が遅れた場合も、最後の追跡と撃破を体験できるようにします。

## 11〜12　敵と追跡AI

### 11　敵の種類に依存しない命中判定

静止用の BP_Enemy は Actor、追跡用の BP_Enemy_Char は Character で用意します。両方の Actor Tags に Enemy を付けます。Component Tags には付けません。BP_Enemy だけへの Cast では継承関係のない Character を判別できないため、今回はタグで共通化します。

BP_Ball の On Component Hit の Other Actor を Actor Has Tag の対象とし、結果を Branch の Condition へ渡します。True では Destroy Actor（Other Actor）の後に Destroy Actor（Self）を実行します。False では Self だけを削除します。

### 12　追跡を準備する

Nav Mesh Bounds Volume を調整し、P で緑の経路を確認します。BP_Enemy_Char は Capsule と Character Movement を持ち、白い箱を子にします。カプセルは弾をブロックします。敵自身のメッシュがナビゲーションを塞いでいないか確認します。

AI Controller Class は AIController、Auto Possess AI は Placed in World or Spawned を想定します。Event BeginPlay → Delay（0.2秒）→ AI MoveTo とつなぎ、Pawn に Self、Target Actor に Get Player Character（0）を指定します。Max Walk Speed は150と300を比較します。

開始時は敵とプレイヤーを離します。到達すると移動命令が終了します。再追跡が必要な場合は On Success または On Fail から短い待機を挟み、追跡用カスタムイベントを呼びます。失敗時は歩行経路とAIによる制御の設定を確認します。

> 終了テスト　空に撃つと2秒で消えます。壁では弾だけがすぐに消えます。敵は静止中も追跡中も弾と一緒に消えます。炎や判定が残らず、停止後にエラーがないことを確認します。

## 参考資料

- [サードパーソンのひな形](https://dev.epicgames.com/documentation/unreal-engine/third-person-template-in-unreal-engine?lang=en-US)
- [Fabの使い方](https://dev.epicgames.com/documentation/en-us/unreal-engine/fab-window-in-unreal-engine)
- [岩の当たり判定](https://dev.epicgames.com/documentation/unreal-engine/setting-up-collisions-with-static-meshes-in-unreal-engine?application_version=5.9)
- [ノードの接続](https://dev.epicgames.com/documentation/unreal-engine/connecting-nodes-in-unreal-engine)
- [Spawn Actor from Class](https://dev.epicgames.com/documentation/en-us/unreal-engine/BlueprintAPI/Game/SpawnActorfromClass)
- [On Component Hit](https://dev.epicgames.com/documentation/en-us/unreal-engine/BlueprintAPI/Collision/OnComponentHit)
- [Set Life Span](https://dev.epicgames.com/documentation/en-us/unreal-engine/BlueprintAPI/Actor/SetLifeSpan)
- [Niagara](https://dev.epicgames.com/documentation/unreal-engine/overview-of-niagara-effects-for-unreal-engine?lang=en-US)
- [ナビゲーション](https://dev.epicgames.com/documentation/en-us/unreal-engine/basic-navigation-in-unreal-engine)
- [AI MoveTo](https://dev.epicgames.com/documentation/en-us/unreal-engine/BlueprintAPI/AI/AIMoveTo)
