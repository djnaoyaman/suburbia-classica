# SUBURBIA CLASSICA の行動計測

同意後に共通GTM `GTM-5C8NB8QH` 経由で `G-H8FLV1B8H1` に送信します。作品IDは `suburbia_classica`、分野は `music`。

| 既存イベント | 既存の発火条件 |
| --- | --- |
| music_play / music_pause / music_complete | YouTubeが返した状態と公開item_id。連続する同じ曲/状態の通知は抑制 |
| music_filter | 利用者がファセットを選択。固定filter_groupのみ |
| share | clipboard Promise成功後。失敗時は送らない |
| art_display_open | 利用者がアート表示を開いた時。自動表示では送らない |

送信条件は mina-measure.js に集約しています。曲・年表を開いたときのページ表示は公開用パスで判定します。絞り込み、再生操作、同じ曲の再表示通知では追加のPVを作りません。検索語や任意のURLは送信しません。

計測の設定済みとGAサーバーでの受信確認を区別します。今回、GA管理画面のキーイベント設定や拡張計測設定は変更していません。
