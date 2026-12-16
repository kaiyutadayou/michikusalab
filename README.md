# 道草ラボ公式サイト

宮崎で、学校と家以外のほっとできる場所を育てる道草ラボの公式サイトです。

公開URL：https://kaiyutadayou.github.io/michikusalab/

代表・甲斐優太公式サイト：https://kaiyutadayou.github.io/kaiyuta/

## ページ構成

- `index.html`：ホーム
- `home.html`：`index.html` へ自動で移動
- `news.html`：ニュース
- `events.html`：イベント予告
- `past-events.html`：過去イベント
- `about.html`：過去の変遷・道草ラボとは（年表付き）

## イベントの追加方法

イベント情報は `assets/events-data.js` の `MICHIKUSA_EVENTS` に1件追加するだけで、ホーム、ニュース、イベント予告、過去イベントへ自動で表示されます。

```js
{
  id: "2027-01-10-example",
  status: "upcoming", // 終了後は "past" に変更
  title: "イベント名",
  date: "2027-01-10",
  dateLabel: "2027年1月10日",
  categories: ["dialogue"],
  categoryLabel: "対話",
  summary: "イベントの説明",
  venue: "会場",
  fee: "無料",
  image: "assets/images/events/example.jpg",
  imageAlt: "イベント画像の説明",
  instagram: "https://www.instagram.com/p/投稿ID/"
}
```

- `image` を省略すると、道草ラボのアイコンが自動で表示されます。
- `instagram` を省略すると、公式Instagramアカウントへのリンクが自動で入ります。
- 画像とInstagramリンクは、各イベントカードへ自動で貼り付けられます。
- 開催が終わったら `status` を `upcoming` から `past` に変えるだけで、過去イベントへ移ります。

## 公開

`main` ブランチへ push すると、GitHub Actions の `Deploy GitHub Pages` ワークフローがサイトを公開します。

## Instagram

https://www.instagram.com/michikusa_lab.miyazaki/
