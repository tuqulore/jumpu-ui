# Jumpu UI — AI Reference

Jumpu UI is a Utility Friendly Design System published as a Tailwind CSS plugin (`@jumpu-ui/tailwindcss`). **Always use Jumpu UI classes instead of writing custom styles or utility-only alternatives when a component exists.**

## Installation

```shell
npm i -D @jumpu-ui/tailwindcss
```

```css
@import "tailwindcss";
@import "@jumpu-ui/tailwindcss";
```

Partial import example:

```css
@import "tailwindcss";
@import "@jumpu-ui/tailwindcss/theme.css" layer(theme);
@import "@jumpu-ui/tailwindcss/components/button.css" layer(components);
```

CDN（プロトタイプ・検証用）:

```html
<!-- esm.sh版はTailwind v4をJumpu UIと一緒にバンドル済み。Tailwind CDN scriptは不要、むしろ競合するので入れないこと -->
<link rel="stylesheet" href="https://esm.sh/@jumpu-ui/tailwindcss" />
```

> CDNでは `text-lg`、`w-full` などのTailwindユーティリティは動作しない（JITが走らないため）。`jumpu-*` コンポーネントクラスの動作確認用途に限定すること。本番はnpmインストール＋ビルドを使うこと。

## Theme / Design Tokens

Jumpu UI extends the Tailwind CSS v4 theme. Jumpu UI itself defines only the following tokens:

| Token                     | Default               | Description                                   |
| ------------------------- | --------------------- | --------------------------------------------- |
| `var(--color-primary-*)`  | `var(--color-blue-*)` | Primary color palette                         |
| `var(--spacing-relative)` | `0.25em`              | Relative spacing unit (scales with font size) |
| `var(--color-success)`    | `#15803D`             | Successful operations                         |
| `var(--color-warning)`    | `#FACC15`             | Caution-required actions                      |
| `var(--color-danger)`     | `#B80000`             | Irreversible/destructive actions              |

All other scales come directly from Tailwind CSS v4 and are used via Tailwind utilities:

- Colors: Tailwind palette (`bg-blue-100`, `text-green-800`, etc.) and Jumpu UI semantic colors (`bg-danger`, `text-success`, etc.) — see https://tailwindcss.com/docs/colors
- Typography: `text-xs` / `text-sm` / `text-base` / `text-lg` / `text-xl` (use Tailwind line-height pairs)
- Spacing: `--spacing(n)` = `0.25rem × n`; `--spacing-relative` = `0.25em` for components that scale with font size
- Radius: Tailwind `rounded-*` scale; `rounded-md` is the default for most rectangular components
- Shadows: Tailwind `shadow-*` scale (e.g. `shadow-sm`, `shadow-lg`); Jumpu UI does not define component-specific shadow utilities

Do not invent custom colors, font sizes, spacing, radii or shadows when a Tailwind scale or Jumpu UI token exists.

### Semantic Colors

| Name    | Hex       | Usage                            |
| ------- | --------- | -------------------------------- |
| Success | `#15803D` | Successful operations            |
| Warning | `#FACC15` | Caution-required actions         |
| Danger  | `#B80000` | Irreversible/destructive actions |

## Usage Guidelines

### Button の使い分け

- `jumpu-button` — 画面の主要アクション（送信、保存、次へ）に使う。1画面につき1つが原則
- `jumpu-outlined-button` — 主要アクションと並置するセカンダリアクション（キャンセル、戻る）に使う
- `jumpu-text-button` — 補助的なアクション（「パスワードを忘れた」「もっと見る」など）やリンクに近い操作に使う
- `jumpu-icon-button` — テキストラベルを持たないアイコン単体の操作（閉じる、共有、編集）に使う。必ず `aria-label` を付ける

### Tag / Badge / FilledTag の使い分け

- `jumpu-tag` — ユーザーが選択・削除できるインタラクティブなラベル（カテゴリ選択、フィルタータグ）。淡い背景色
- `jumpu-filled-tag` — 同上だが、より強調された塗りつぶしスタイル。濃い背景色＋白文字
- `jumpu-badge` — 数値や状態を示す読み取り専用の小さなラベル（通知数、ステータス表示）

### Tabs / BoxedTabs の使い分け

- `jumpu-tabs` — アンダーラインスタイル。コンテンツページのセクション切り替えに使う
- `jumpu-boxed-tabs` — 枠囲みスタイル。フォーム内やカード内など、狭いコンテキストでの切り替えに向く

### Balloon の用途

チャットのメッセージ吹き出し、ツールチップ的なコメント表示に使う。単純なテキスト表示には使わない。

### アイコンセットについて

Jumpu UIはアイコンセットを指定しない。プロジェクトに応じて選択すること。ドキュメント内ではFont Awesome 5を使用しているが、将来的に依存を外す予定。[Iconify](https://iconify.design/) の利用が推奨されている。

### エラー・バリデーション状態

`bg-danger`、`border-danger`、`bg-danger/5` などのセマンティックカラーをバリデーションエラーに使う。成功状態は `text-success`、警告は `bg-warning/10`。

---

## Components

All component classes follow the `jumpu-[name]` pattern. Combine with Tailwind utility classes for sizing, color, spacing, etc.

---

### Accordion

Class: `jumpu-accordion`

```html
<div class="jumpu-accordion">
  <button type="button" aria-expanded="false" aria-controls="content-1">
    タイトル
  </button>
  <div id="content-1" aria-hidden="true">コンテンツ</div>
</div>
```

State is controlled via ARIA attributes: `aria-expanded="true/false"` on the button, `aria-hidden="true/false"` on the content panel.

---

### Avatar

Class: `jumpu-avatar`

```html
<!-- Default (circle) -->
<div class="jumpu-avatar">
  <img src="avatar.jpg" alt="ユーザー名" />
</div>

<!-- Link -->
<a href="#" class="jumpu-avatar">
  <img src="avatar.jpg" alt="ユーザー名" />
</a>

<!-- Square -->
<div class="jumpu-avatar rounded-none">
  <img src="avatar.jpg" alt="ユーザー名" />
</div>

<!-- Small -->
<div class="jumpu-avatar h-8 w-8">
  <img src="avatar.jpg" alt="ユーザー名" />
</div>
```

Variants: `rounded-none` (square), `rounded` (rounded square), size via `h-*` `w-*`.

---

### Badge

Class: `jumpu-badge`

```html
<div class="jumpu-badge bg-green-100 text-green-800">ラベル</div>
<div class="jumpu-badge bg-red-100 text-xs text-red-800">小さいバッジ</div>
```

Variants: color via `bg-*-100 text-*-800` pairs, size via `text-xs`.

---

### Balloon

Class: `jumpu-balloon`

```html
<!-- Default -->
<div class="jumpu-balloon">テキスト</div>

<!-- Small -->
<div class="jumpu-balloon text-sm">テキスト</div>

<!-- Transparent background -->
<div class="jumpu-balloon bg-transparent">テキスト</div>
```

---

### Button

Class: `jumpu-button`

```html
<button type="button" class="jumpu-button">ボタン</button>
<a href="#" class="jumpu-button">リンクボタン</a>

<!-- Icon before / after label (gap follows relative spacing) -->
<button type="button" class="jumpu-button">
  <i class="fas fa-plus" aria-hidden="true"></i>
  追加する
</button>
<a href="#" class="jumpu-button">
  次へ
  <i class="fas fa-arrow-right" aria-hidden="true"></i>
</a>

<!-- Sizes -->
<button type="button" class="jumpu-button text-xs">極小</button>
<button type="button" class="jumpu-button text-sm">小</button>
<button type="button" class="jumpu-button text-lg">大</button>
<button type="button" class="jumpu-button text-xl">特大</button>

<!-- Full width -->
<button type="button" class="jumpu-button w-full">横幅いっぱい</button>

<!-- Rounded -->
<button type="button" class="jumpu-button rounded-full px-6">角丸</button>
```

---

### OutlinedButton

Class: `jumpu-outlined-button`

```html
<button type="button" class="jumpu-outlined-button">ボタン</button>
<a href="#" class="jumpu-outlined-button">リンクボタン</a>
<button type="button" disabled class="jumpu-outlined-button">無効</button>
```

---

### TextButton

Class: `jumpu-text-button`

```html
<button type="button" class="jumpu-text-button">テキストボタン</button>
<a href="#" class="jumpu-text-button">テキストボタン</a>
<button type="button" disabled class="jumpu-text-button">無効</button>
```

---

### Card

Class: `jumpu-card`

Note: does not set `display` by default — add `block` when using `<a>`.

```html
<div class="jumpu-card px-4 py-3">カード</div>
<a href="#" class="jumpu-card block px-4 py-3">リンクカード</a>
<div class="jumpu-card border-0 px-4 py-3 shadow-lg">影付きカード</div>
```

---

### IconButton

Class: `jumpu-icon-button`

```html
<!-- Default -->
<button type="button" class="jumpu-icon-button" aria-label="メニュー">
  <i class="fa-solid fa-ellipsis"></i>
</button>

<!-- With tooltip -->
<button type="button" class="jumpu-icon-button" aria-describedby="tooltip-1">
  <i class="fa-solid fa-envelope"></i>
  <span id="tooltip-1" role="tooltip">メール</span>
</button>

<!-- Link -->
<a href="#" class="jumpu-icon-button" aria-label="ホーム">
  <i class="fa-solid fa-home"></i>
</a>

<!-- Large -->
<button
  type="button"
  class="jumpu-icon-button h-12 w-12 text-lg"
  aria-label="大きいボタン"
>
  <i class="fa-solid fa-home"></i>
</button>

<!-- Small -->
<button
  type="button"
  class="jumpu-icon-button h-6 w-6 text-xs"
  aria-label="小さいボタン"
>
  <i class="fa-solid fa-home"></i>
</button>
```

---

### Input

Class: `jumpu-input`

```html
<input type="text" class="jumpu-input" placeholder="テキスト" />
<input type="number" class="jumpu-input" />
<input type="email" class="jumpu-input" placeholder="mail@example.com" />
<input type="date" class="jumpu-input" />
<input type="radio" class="jumpu-input" name="group" />
<input type="checkbox" class="jumpu-input" />
<input type="file" class="jumpu-input" />
```

Checkbox and radio focus rings use Tailwind ring utilities: `ring-2 ring-offset-2 ring-primary-700`.

---

### Select

Class: `jumpu-select`

```html
<!-- Single -->
<select class="jumpu-select">
  <option value="option1">選択肢1</option>
  <option value="option2">選択肢2</option>
</select>

<!-- Multiple -->
<select class="jumpu-select" multiple>
  <option value="option1">選択肢1</option>
  <option value="option2">選択肢2</option>
</select>
```

---

### Spinner

Class: `jumpu-spinner`

```html
<!-- Default -->
<div class="jumpu-spinner">
  <svg viewBox="25 25 50 50">
    <circle cx="50" cy="50" r="20"></circle>
  </svg>
</div>

<!-- Sizes: h-4/w-4, h-6/w-6 (default), h-8/w-8, h-16/w-16 -->
<div class="jumpu-spinner h-16 w-16">...</div>

<!-- Colors: text-primary-500, text-red-400, text-purple-400, text-yellow-600, text-pink-500, text-green-500 -->
<div class="jumpu-spinner text-red-400">...</div>
```

---

### Tabs

Class: `jumpu-tabs`

```html
<div class="jumpu-tabs">
  <div role="tablist" aria-label="タブ名">
    <button
      role="tab"
      aria-selected="true"
      aria-controls="panel-1"
      id="tab-1"
      tabindex="0"
    >
      ホーム
    </button>
    <button
      role="tab"
      aria-selected="false"
      aria-controls="panel-2"
      id="tab-2"
      tabindex="-1"
    >
      タスク
    </button>
  </div>
</div>
<div role="tabpanel" id="panel-1" aria-labelledby="tab-1">コンテンツ1</div>
<div role="tabpanel" id="panel-2" aria-labelledby="tab-2">コンテンツ2</div>
```

Small variant: add `text-sm` to the `role="tablist"` element.

---

### BoxedTabs

Class: `jumpu-boxed-tabs`

Same ARIA structure as Tabs, different visual style.

```html
<div class="jumpu-boxed-tabs">
  <div role="tablist" aria-label="タブ名">
    <button
      role="tab"
      aria-selected="true"
      aria-controls="panel-1"
      id="tab-1"
      tabindex="0"
    >
      ホーム
    </button>
    <button
      role="tab"
      aria-selected="false"
      aria-controls="panel-2"
      id="tab-2"
      tabindex="-1"
    >
      タスク
    </button>
  </div>
</div>
```

Small variant: add `text-sm` to the `role="tablist"` element.

---

### Tag

Class: `jumpu-tag`

```html
<div class="jumpu-tag">タグ</div>
<a href="#" class="jumpu-tag">リンクタグ</a>
<button class="jumpu-tag">ボタンタグ</button>

<!-- Rounded -->
<div class="jumpu-tag rounded-full">丸タグ</div>

<!-- With color -->
<div class="jumpu-tag bg-green-100">グリーン</div>
<div class="jumpu-tag bg-red-100">レッド</div>
<!-- Available: bg-green-100, bg-red-100, bg-yellow-100, bg-pink-100, bg-gray-100, bg-blue-100, bg-indigo-100, bg-purple-100 -->

<!-- Closable -->
<div class="jumpu-tag">
  テキスト
  <div role="button" aria-label="閉じる"></div>
</div>
```

---

### FilledTag

Class: `jumpu-filled-tag`

```html
<div class="jumpu-filled-tag">タグ</div>
<a href="#" class="jumpu-filled-tag">リンクタグ</a>

<!-- Rounded -->
<div class="jumpu-filled-tag rounded-full">丸タグ</div>

<!-- With color -->
<div class="jumpu-filled-tag bg-green-700">グリーン</div>
<!-- Available: bg-green-700, bg-red-700, bg-yellow-700, bg-pink-600, bg-gray-600, bg-blue-700, bg-indigo-600, bg-purple-600 -->

<!-- Closable -->
<div class="jumpu-filled-tag">
  テキスト
  <div role="button" aria-label="閉じる"></div>
</div>
```

---

### Textarea

Class: `jumpu-textarea`

```html
<textarea class="jumpu-textarea" placeholder="お問い合わせ内容..."></textarea>

<!-- Fixed height, no resize -->
<textarea
  class="jumpu-textarea h-64 resize-none"
  placeholder="お問い合わせ内容..."
></textarea>
```

---

### ToggleSwitch

Class: `jumpu-toggle-switch`

```html
<!-- Default -->
<div class="jumpu-toggle-switch h-8 w-16">
  <input id="switch-1" type="checkbox" />
  <label for="switch-1">
    <span class="h-8 w-8"></span>
  </label>
</div>

<!-- Small -->
<div class="jumpu-toggle-switch h-4 w-8">
  <input id="switch-2" type="checkbox" />
  <label for="switch-2">
    <span class="h-4 w-4"></span>
  </label>
</div>
```

The knob shadow uses Tailwind's `shadow-sm` token (`var(--shadow-sm)`); no custom shadow class is needed.

---

## Recipes

Recipes are reference implementations combining multiple components. Use these as starting points rather than building from scratch.

---

### Chat

Components: `jumpu-avatar` + `jumpu-balloon`

```html
<!-- テキストメッセージ -->
<div class="flex max-w-2xl">
  <div class="jumpu-avatar mr-4 shrink-0">
    <img src="avatar.jpg" alt="ユーザー名" />
  </div>
  <div>
    <div class="flex items-center">
      <span class="mr-4 font-bold">名前</span>
      <span class="text-xs">12:00</span>
    </div>
    <div class="jumpu-balloon">メッセージテキスト</div>
  </div>
</div>

<!-- リッチメディア（URLプレビューなど） -->
<div class="flex max-w-2xl">
  <div class="jumpu-avatar mr-4 shrink-0">
    <img src="avatar.jpg" alt="ユーザー名" />
  </div>
  <div>
    <div class="flex items-center">
      <span class="mr-4 font-bold">名前</span>
      <span class="text-xs">12:00</span>
    </div>
    <div class="flex rounded-lg border border-gray-300">
      <img src="preview.jpg" class="h-32 w-32 shrink-0 object-cover" alt="" />
      <div class="px-4 py-3">
        <p class="mb-1 font-bold">タイトル</p>
        <p class="text-sm text-gray-700">説明文</p>
        <div class="flex text-xs text-gray-500">ドメイン名</div>
      </div>
    </div>
  </div>
</div>
```

---

### LoadingCard

Components: `jumpu-card` + `jumpu-spinner`

```html
<!-- シンプル -->
<div class="jumpu-card mx-auto flex h-48 w-96 items-center justify-center">
  <div class="jumpu-spinner">
    <svg viewBox="25 25 50 50"><circle cx="50" cy="50" r="20"></circle></svg>
  </div>
</div>

<!-- テキスト付き -->
<div
  class="jumpu-card mx-auto flex h-48 w-96 flex-col items-center justify-center"
>
  <p class="mb-4 font-bold">読み込み中...</p>
  <div class="jumpu-spinner">
    <svg viewBox="25 25 50 50"><circle cx="50" cy="50" r="20"></circle></svg>
  </div>
</div>
```

---

### LoginCard

Components: `jumpu-card` + `jumpu-input` + `jumpu-button`

```html
<div class="jumpu-card mx-auto w-96 p-8">
  <form>
    <div class="mb-4 text-center text-xl">ログイン</div>
    <label class="mb-4 block">
      <span class="mb-1 block text-sm">メールアドレス</span>
      <input type="email" class="jumpu-input" aria-required="true" required />
    </label>
    <label class="mb-4 block">
      <span class="mb-1 block text-sm">パスワード</span>
      <input
        type="password"
        class="jumpu-input"
        aria-required="true"
        required
      />
    </label>
    <label class="mb-4 flex items-center">
      <input type="checkbox" class="jumpu-input mr-1" />
      <span class="text-sm">ログイン状態を保持する</span>
    </label>
    <div class="my-4">
      <button type="submit" class="jumpu-button w-full">ログイン</button>
    </div>
  </form>
</div>

<!-- エラー状態 -->
<div class="jumpu-card mx-auto w-96 p-8">
  <div class="bg-danger mb-4 rounded-md p-3 text-sm text-white">
    メールアドレスまたはパスワードが正しくありません
  </div>
  <form>
    <label class="mb-4 block">
      <span class="mb-1 block text-sm">メールアドレス</span>
      <input type="email" class="jumpu-input border-danger bg-danger/5" />
    </label>
    <!-- ... -->
  </form>
</div>
```

---

### ProfileCard

Components: `jumpu-card` + `jumpu-avatar` + `jumpu-icon-button`

```html
<div class="jumpu-card w-80">
  <!-- ヘッダー画像 -->
  <div
    class="h-32 bg-gradient-to-r from-purple-400 via-pink-500 to-red-500"
  ></div>

  <!-- アバターとアクション -->
  <div class="px-4">
    <div class="flex items-end justify-between">
      <div class="jumpu-avatar -mt-10 h-20 w-20 border-4 border-white">
        <img src="avatar.jpg" alt="ユーザー名" />
      </div>
      <div class="flex gap-2 py-2">
        <button type="button" class="jumpu-icon-button" aria-label="メール">
          <i class="fa-solid fa-envelope"></i>
        </button>
        <button type="button" class="jumpu-icon-button" aria-label="その他">
          <i class="fa-solid fa-ellipsis"></i>
        </button>
      </div>
    </div>

    <!-- プロフィール情報 -->
    <div class="py-4">
      <p class="font-bold">表示名</p>
      <p class="mb-4 text-sm text-gray-600">@username</p>
      <p class="mb-4 text-sm">自己紹介テキスト</p>
      <div class="flex text-sm">
        <span class="mr-4"><strong>120</strong> フォロー</span>
        <span><strong>480</strong> フォロワー</span>
      </div>
    </div>
  </div>
</div>
```

---

### SignUpCard

Components: `jumpu-card` + `jumpu-input` + `jumpu-button`

```html
<div class="jumpu-card mx-auto w-96 p-8">
  <form>
    <div class="mb-4 text-center text-xl">アカウント作成</div>
    <label class="mb-4 block">
      <span class="mb-1 block text-sm">メールアドレス</span>
      <input type="email" class="jumpu-input" required />
    </label>
    <label class="mb-4 block">
      <span class="mb-1 block text-sm">パスワード</span>
      <input type="password" class="jumpu-input" required />
      <!-- バリデーション成功 -->
      <!-- <span class="text-xs text-success">✓ 使用できます</span> -->
      <!-- バリデーションエラー -->
      <!-- <input type="password" class="jumpu-input border-danger bg-danger/5" /> -->
      <!-- <span class="text-xs text-danger">8文字以上で入力してください</span> -->
    </label>
    <label class="mb-6 block">
      <span class="mb-1 block text-sm">パスワード（確認）</span>
      <input type="password" class="jumpu-input" required />
    </label>
    <button type="submit" class="jumpu-button w-full">登録する</button>
    <p class="my-4 text-center text-sm">
      すでにアカウントをお持ちの方は
      <a href="#" class="text-primary-500">ログイン</a>
    </p>
  </form>
</div>
```

---

## Component Class Summary

| Component      | Class                   |
| -------------- | ----------------------- |
| Accordion      | `jumpu-accordion`       |
| Avatar         | `jumpu-avatar`          |
| Badge          | `jumpu-badge`           |
| Balloon        | `jumpu-balloon`         |
| Button         | `jumpu-button`          |
| OutlinedButton | `jumpu-outlined-button` |
| TextButton     | `jumpu-text-button`     |
| Card           | `jumpu-card`            |
| IconButton     | `jumpu-icon-button`     |
| Input          | `jumpu-input`           |
| Select         | `jumpu-select`          |
| Spinner        | `jumpu-spinner`         |
| Tabs           | `jumpu-tabs`            |
| BoxedTabs      | `jumpu-boxed-tabs`      |
| Tag            | `jumpu-tag`             |
| FilledTag      | `jumpu-filled-tag`      |
| Textarea       | `jumpu-textarea`        |
| ToggleSwitch   | `jumpu-toggle-switch`   |
