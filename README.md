# FontSubstGenerator

`FontSubstGenerator` は、YAML で定義したフォント置換ルールから Windows のレジストリファイル (`.reg`) を生成するツールです。

`config/config.yaml` に書かれたルールを読み込み、`output/output.reg` に `Windows Registry Editor Version 5.00` 形式のファイルを出力します。出力先レジストリは `HKEY_LOCAL_MACHINE\SOFTWARE\Microsoft\Windows NT\CurrentVersion\FontSubstitutes` です。

## できること

- 複数のフォント名を 1 つの置換先にまとめて変換する
- 日本語フォント名や英字フォント名をまとめて管理する
- Windows でそのまま取り込める `.reg` ファイルを生成する

## 必要環境

- Bun 1.3 系以上
- TypeScript 実行環境として Bun が使えること

## セットアップ

```bash
bun install
```

## 実行方法

```bash
bun run start
```

または直接実行できます。

```bash
bun run index.ts
```

実行すると、次の処理が行われます。

1. `config/config.yaml` を読み込む
2. `rules` 配列を検証する
3. 各 `keys` を `value` に対応づけた `.reg` ファイルを生成する
4. `output/output.reg` に書き出す


一度`HKEY_LOCAL_MACHINE\SOFTWARE\Microsoft\Windows NT\CurrentVersion\FontSubstitutes`のフォルダを削除し、`regs/FontSubstitutes.original.reg`実行後、`output/output.reg`を実行する。

## 設定ファイル

設定は `config/config.yaml` に記述します。スキーマは次の通りです。

```yaml
rules:
  - description: 説明用ラベル
    keys:
      - 置換元フォント名1
      - 置換元フォント名2
    value: 置換先フォント名
```

### フィールド

- `rules`: 置換ルールの配列
- `description`: ルールの説明。出力には使われません
- `keys`: 置換元として登録したいフォント名の配列
- `value`: 置換先フォント名

## 出力形式

生成される `.reg` ファイルは次の内容になります。

- 先頭に BOM 付きで出力される
- `Windows Registry Editor Version 5.00` で始まる
- `FontSubstitutes` キーに `"元の名前"="置換先"` 形式で書き込まれる

現在の実装では、出力先は `output/output.reg` に固定されています。別の入力・出力先にしたい場合は [`index.ts`](index.ts) の `main()` 呼び出しを変更してください。

## 参考

- 実装本体: [`index.ts`](index.ts)
- 設定型定義: [`src/types/config.ts`](src/types/config.ts)
- サンプル設定: [`config/config.yaml`](config/config.yaml)
