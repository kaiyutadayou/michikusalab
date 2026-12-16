# 道草ラボ公式サイト

宮崎を拠点に、学校でも家でもない「第三の場所（サードプレイス）」を育てる道草ラボの公式サイトです。

## ページ構成

- `index.html`：サイトの入口
- `home.html`：ホーム
- `news.html`：ニュース
- `events.html`：イベント予告
- `past-events.html`：過去イベント
- `about.html`：過去の変遷・道草ラボとは（年表付き）

## 公開

`main` ブランチへ push すると、GitHub Actions の `Deploy GitHub Pages` ワークフローがサイトを公開します。

初回公開で Pages が有効化されない場合は、GitHub リポジトリの **Settings → Pages → Build and deployment → Source** で **GitHub Actions** を選択し、Actions からワークフローを再実行してください。

## 更新メモ

- 最新イベントは `events.html` と `home.html` の両方を更新します。
- 開催が終わったイベントは `past-events.html` へ移し、必要に応じて `news.html` と `about.html` の年表にも追加します。
- Instagram の最新情報：https://www.instagram.com/michikusa_lab.miyazaki/
