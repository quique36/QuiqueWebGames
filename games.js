// ゲーム一覧。games/<id>/build/web/ に Godot の Web エクスポートを置き、ここに1件追加する。
// tools/update_games.py を実行すると games/ を走査して自動で追記される（既存の内容は保持）。
//   id       : games/ 配下のフォルダ名
//   title    : 表示名
//   genre    : ジャンル表記（任意）
//   badge    : タイトル横の小さなラベル（任意。例: "開発中"）
//   download : ブラウザで遊べないゲームのダウンロードページ URL（任意）。
//              指定するとカードのボタンが DOWNLOAD になり、クリックで別タブに開く。games/ にファイルは不要
//   desc     : 一言説明（任意）
//   rating   : オススメ度（1〜5 の数値。★☆ で表示。任意）
//   info     : カードに並べる説明項目（任意。空の項目は表示しない）
//     time     : プレイ時間
//     status   : 遊べる状態
//     future   : 今後の開発予定
//     controls : 操作方法
//     models   : 主な利用モデル
//     comment  : ひとこと
//     updated  : 最終更新日
//     version  : バージョン
//   cover    : カード全面に敷く画像（サイトルートからの相対パス。例: thumbs/xxx.png）任意
//   icon     : カード中央に置くアイコン（build/web からの相対パス）。cover も icon も無ければタイトル文字
//   pixel    : 画像がドット絵なら true（拡大時にぼかさない）
//   accent   : カードの差し色
window.GAMES = [
  {
    id: "retro-2d-action",
    title: "CRIMSON CRESCENT",
    genre: "RETRO ACTION",
    rating: 5,
    info: {
      time: "30〜60分",
      status: "ちゃんと遊べる",
      future: "開発一旦終了。後でどこかに公開するかも。",
      controls: "キーボード、パッドどちらでも",
      models: "Opus 5.5",
    },
    icon: "index.apple-touch-icon.png",
    pixel: true,
    accent: "#e0405a",
  },
  {
    id: "NOCTILE",
    title: "NOCTILE",
    genre: "スレスパライクゲーム",
    rating: 4,
    info: {
      time: "20分〜",
      status: "ちゃんと遊べる（1〜3人プレイ）",
      future: "開発一旦終了。",
      controls: "キーボード、マウス、パッドなんでも",
      models: "Opus 5.5",
      comment: "協力ゲーの試作。Crimson Crescentと同じ世界観のつもり。まだ色々調整不足。スレスパに寄りすぎてると思う。",
    },
    cover: "thumbs/NOCTILE.png",
    icon: null,
    pixel: false,
    accent: "#7f9fd6",
  },
  {
    id: "BEAT_SHOOTER",
    title: "PULSE DIVER",
    genre: "縦シューティングゲーム",
    rating: 5,
    info: {
      time: "20〜30分",
      status: "ちゃんと遊べる",
      future: "開発継続予定なし",
      controls: "キーボード、マウス、パッドなんでも",
      models: "Opus 5.5",
      comment: "なんか作ってみたくなったやつ。タイトルのイラストがAI生成っぽいので直したい",
    },
    cover: "thumbs/BEAT_SHOOTER.png",
    icon: null,
    pixel: false,
    accent: "#ff4fa8",
  },
  {
    id: "rhythm_fight",
    title: "RHYTHM FIGHT",
    genre: "RHYTHM × BATTLE",
    badge: "開発停止中",
    rating: 4,
    info: {
      time: "やりこめば1時間以上",
      status: "ちゃんと遊べる",
      future: "開発停止中。面白いと感じたら今後また再開するかも",
      controls: "キーボード、パッドどちらでも",
      models: "Opus 5, Opus 5.5, Fable 5",
    },
    icon: "index.icon.png",
    pixel: false,
    accent: "#5bb8f0",
  },
  {
    id: "BEAK_AND_BLADE",
    title: "BEAKBLADE",
    genre: "ACTION",
    rating: 5,
    download: "https://drive.google.com/drive/folders/1eReF0cp0ZI5r2HgaNlLwKe05NYcpMarI?usp=drive_link",
    info: {
      time: "かなり遊べる",
      status: "ちゃんと遊べる",
      future: "開発継続予定あり",
      controls: "マウス＆キーボード、パッドどちらでも",
      models: "Opus 5.5",
      comment: "デバッグとバランス調整が間に合ってないです",
      updated: "2026/12/11",
      version: "ver0.1.6",
    },
    cover: "thumbs/BEAK_AND_BLADE.png",
    icon: null,
    pixel: false,
    accent: "#c9a96a",
  },
  {
    id: "hina_action",
    title: "ひなリコイル",
    genre: "ACTION",
    rating: 3,
    info: {
      time: "10〜20分",
      status: "ちゃんと遊べる",
      future: "開発継続予定なし、あとでこのシステムでちゃんとしたやつ作りたい",
      controls: "パッド推奨",
      models: "Opus 5.5",
    },
    icon: "index.apple-touch-icon.png",
    pixel: true,
    accent: "#f2b279",
  },
  {
    id: "escape_from_GUNMA",
    title: "ESCAPE FROM GUNMA",
    genre: "ACTION",
    rating: 3,
    info: {
      time: "15〜30分",
      status: "ちゃんと遊べる",
      future: "開発継続予定なし",
      controls: "キーボード、パッドどちらでも",
      models: "Opus 5.5",
    },
    cover: "thumbs/escape_from_GUNMA.png",
    icon: null,
    pixel: false,
    accent: "#ff7a5c",
  },
  {
    id: "P-PARTY",
    title: "P-PARTY",
    genre: "PARTY GAME",
    rating: 2,
    info: {
      time: "20〜30分",
      status: "ちゃんと遊べる（1〜4人プレイ）",
      future: "開発継続予定なし。あんまりおもしろくない。",
      controls: "キーボード、パッドどちらでも",
      models: "Opus 5.5",
    },
    cover: "thumbs/P-PARTY.png",
    icon: null,
    pixel: false,
    accent: "#a99bff",
  },
  {
    id: "P-LASER",
    title: "P-LASER",
    genre: "ハイスピードレース",
    download: "https://drive.google.com/drive/folders/1lilDnHEVIN4clqny92gyi6rXQQCggFO3?usp=drive_link",
    rating: 4,
    info: {
      time: "5分〜",
      status: "ちゃんと遊べる",
      future: "開発継続予定ほぼなし",
      controls: "キーボード、パッドどちらでも",
      models: "Opus 5.5",
      comment: "Opusの3Dお試しゲー",
    },
    cover: "thumbs/P-LASER.png",
    icon: null,
    pixel: false,
    accent: "#f0a030",
  },
  {
    id: "PenguinRush",
    title: "PENGUIN RUSH",
    genre: "ペンギンレース",
    download: "https://drive.google.com/drive/folders/1dgQ9oLIELDs3elogcZcv4izMylTnQuei?usp=drive_link",
    rating: 4,
    info: {
      time: "5分〜",
      status: "ちゃんと遊べる",
      future: "開発継続するかも",
      controls: "キーボード、パッドどちらでも",
      models: "Opus 5.5",
      comment: "Opusの3Dお試しゲー",
    },
    cover: "thumbs/PenguinRush.png",
    icon: null,
    pixel: false,
    accent: "#7fd4ff",
  },
];
