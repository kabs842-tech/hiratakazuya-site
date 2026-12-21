# 平田和也｜ホームページ制作・AI活用研修 サイト

HTML / CSS / JavaScript だけで作った静的サイトです。ビルドは不要です。

## ファイル構成

```
index.html          … トップページ（ホームページ制作。メインのサービス）
ai.html             … AI活用研修講師のページ（料金・研修内容・よくある質問）
css/style.css       … デザイン（色は先頭の :root で変更可能）
js/main.js          … スマホメニュー、スクロール演出など
images/profile.jpg  … トップの写真（背景ぼかし済み）
images/profile-face.jpg … プロフィールの写真
images/hero/        … トップのスライドショー写真（Unsplash・2秒ごとに切り替え）
images/works-*.jpg  … 作成例の欄のサムネイル画像
works/              … ホームページ作成例（架空の会社・店舗）
  factory.html        作成例1：中小の工場
  cake.html           作成例2：ケーキ屋さん
  manufacturer.html   作成例3：製造業
  sample.css          作成例ページ上部の「作成例です」バー
  img/                作成例で使っている写真（Unsplash）
favicon.svg         … ブラウザのタブに出るアイコン
robots.txt / sitemap.xml … 検索エンジン向けの設定（ドメイン：kazuyahirata.win）
```

## よく変更する箇所

- **文章**: `index.html`（ホームページ制作）または `ai.html`（AI活用研修講師）を開き、変えたい文章を検索して書き換えます。
- **色**: `css/style.css` 冒頭の `--primary`（青）と `--accent`（オレンジ）を変えます。
- **料金プラン**: `index.html` の `<!-- ===== Price ===== -->` の中を書き換えます。
- **スライドショーの写真**: `images/hero/` の画像を同じ名前で差し替えます（横長 1920×1080 推奨）。
- **作成例**: `index.html` の `<!-- ===== Works ===== -->` の中身を差し替えます。お客さまのサイトができたら、架空の作成例と入れ替えるか追加してください。

## お問い合わせフォームの設定（Web3Forms・無料）

フォームの内容は、無料サービス「Web3Forms」を通してメールで届きます。最初に一度だけ設定が必要です。

1. https://web3forms.com/ を開き、「Create your Access Key」に受信したいメールアドレス（ka.bs.8.42@gmail.com）を入力します。
2. 届いたメールに書かれている **Access Key**（英数字の長い文字列）をコピーします。
3. `index.html` の `value="YOUR_ACCESS_KEY"` の `YOUR_ACCESS_KEY` を、コピーしたキーに書き換えます。
4. 公開後、自分でフォームから試しに送信し、メールが届くか確認します。

キーを入れる前は、フォームで送信しようとすると「メールでお問い合わせください」と表示されます。
※ 迷惑メール対策として、送信者に見えない入力欄（botcheck）を入れてあります。

## 公開手順（GitHub ＋ Cloudflare Pages）

1. GitHub で新しいリポジトリを作り、このフォルダの中身をすべてアップロードします。
2. Cloudflare のダッシュボードで「Workers & Pages」→「作成」→「Pages」→「Git に接続」を選びます。
3. 作ったリポジトリを選び、ビルド設定は次のようにします。
   - フレームワーク プリセット: なし
   - ビルドコマンド: 空欄
   - ビルド出力ディレクトリ: `/`
4. 「保存してデプロイ」で公開されます（`xxx.pages.dev` のURLが発行されます）。
5. 独自ドメイン（kazuyahirata.win）は、Pages プロジェクトの「カスタムドメイン」から追加します。
   - ドメインを Cloudflare 以外で買った場合は、先に Cloudflare に「サイトを追加」し、購入先でネームサーバーを Cloudflare 指定のものに変更します（反映に数時間〜最大1日ほどかかります）。
   - `kazuyahirata.win` と `www.kazuyahirata.win` の両方を追加しておくと、どちらで入力しても表示されます。

以降は GitHub にファイルを更新するたびに、自動でサイトに反映されます。

## 作成例の写真について

`works/img/` と `images/hero/` の写真は [Unsplash](https://unsplash.com/) から取得したものです。
Unsplash License により、商用利用を含めて無料で使用でき、クレジット表記も不要です（写真そのものを素材として販売・配布することは禁止されています）。
お客様のサイトを実際に作るときは、お客様ご自身の写真に差し替えるのがおすすめです。
