

# 要件
- 「＋1」「−1」ボタンで数値を増減できる
- 現在の数値を表示
- 操作履歴をリストで表示（例: `+1 → +1 → -1`）
- 「リセット」ボタンで数値と履歴をクリア

# UI要素
- 数字表示 :int
- +1ボタン :button[type='submit']
- -1ボタン :button[type='submit']

- 操作履歴リスト :ul
  - 操作履歴アイテム :li
    - 操作内容 :span
- リセットボタン :button

# state
現在数値:current_num
  int

操作履歴
  actions: {id: string, add_num: int}

# イベント・結果
例：
+/-ボタン
  state: current_numの値更新、actions新規追加
  UI: 数字表示更新、操作履歴追加
リセットボタン
  state: 操作履歴全削除、current_numを0にする

## 実装計画
- [*] DOMの枠組み
- [*] state設定
- [] イベントハンドラ設定
- [] ID,フック設定
- [] イベントと要素の配線
