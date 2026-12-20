<script setup>
import { computed, onBeforeUnmount, onMounted, ref } from "vue";

const steps = [
  { target: "card", token: "rounded-2xl" },
  { target: "tag", token: "bg-blue-100" },
  { target: "input", token: "rounded-full" },
  { target: "button", token: "text-lg" },
  { target: "button", token: "rounded-full" },
  { target: "button", token: "bg-emerald-700" },
  { target: "button", token: "w-full" },
];

function emptyApplied() {
  return { card: [], tag: [], input: [], button: [] };
}

const applied = ref(emptyApplied());
const typed = ref("");
const currentStep = ref(null);

let active = false;
let timerId = null;

function wait(ms) {
  return new Promise((resolve) => {
    timerId = window.setTimeout(resolve, ms);
  });
}

function applyStep(step) {
  applied.value = {
    ...applied.value,
    [step.target]: [...applied.value[step.target], step.token],
  };
}

async function runDemo() {
  active = true;
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    const state = emptyApplied();
    for (const step of steps) state[step.target].push(step.token);
    applied.value = state;
    return;
  }

  while (active) {
    applied.value = emptyApplied();
    typed.value = "";
    currentStep.value = null;
    await wait(700);
    if (!active) return;

    for (const step of steps) {
      currentStep.value = step;
      for (let i = 1; i <= step.token.length; i++) {
        if (!active) return;
        typed.value = step.token.slice(0, i);
        await wait(55);
      }
      await wait(200);
      if (!active) return;
      applyStep(step);
      typed.value = "";
      await wait(720);
    }
    currentStep.value = null;
    await wait(1500);
  }
}

onMounted(() => {
  runDemo();
});

onBeforeUnmount(() => {
  active = false;
  if (timerId) window.clearTimeout(timerId);
});

function previewClass(target) {
  return applied.value[target].join(" ");
}

function seg(text, className = "text-slate-300") {
  return { text, className };
}

function classSegments(target, base) {
  const segments = [seg(base, "text-blue-200")];
  for (const token of applied.value[target]) {
    segments.push(seg(" ", "whitespace-pre"), seg(token, "text-amber-200"));
  }
  if (currentStep.value?.target === target) {
    if (typed.value) {
      segments.push(seg(" ", "whitespace-pre"), seg(typed.value, "text-sky-300"));
    }
    segments.push(
      seg(
        "",
        "ml-0.5 inline-block h-[1.15em] w-px animate-pulse bg-sky-400 align-text-bottom motion-reduce:animate-none",
      ),
    );
  }
  return segments;
}

const codeLines = computed(() => {
  const line = (target, ...segments) => ({
    target,
    active: !!currentStep.value && currentStep.value.target === target,
    segments,
  });

  return [
    line(
      "card",
      seg("<div ", "text-sky-300"),
      seg("class", "text-pink-300"),
      seg('="', "text-slate-300"),
      ...classSegments("card", "jumpu-card p-4"),
      seg('">', "text-slate-300"),
    ),
    line(
      null,
      seg("  ", "text-slate-300"),
      seg("<div ", "text-sky-300"),
      seg("class", "text-pink-300"),
      seg('="', "text-slate-300"),
      seg("flex items-center justify-between gap-3", "text-slate-400"),
      seg('">', "text-slate-300"),
    ),
    line(
      null,
      seg("    ", "text-slate-300"),
      seg("<p ", "text-sky-300"),
      seg("class", "text-pink-300"),
      seg('="', "text-slate-300"),
      seg("font-bold", "text-slate-400"),
      seg('">Jumpu UI</p>', "text-slate-300"),
    ),
    line(
      "tag",
      seg("    ", "text-slate-300"),
      seg("<span ", "text-sky-300"),
      seg("class", "text-pink-300"),
      seg('="', "text-slate-300"),
      ...classSegments("tag", "jumpu-tag"),
      seg('">Design System</span>', "text-slate-300"),
    ),
    line(null, seg("  ", "text-slate-300"), seg("</div>", "text-sky-300")),
    line(
      null,
      seg("  ", "text-slate-300"),
      seg("<p ", "text-sky-300"),
      seg("class", "text-pink-300"),
      seg('="', "text-slate-300"),
      seg("text-sm text-gray-600", "text-slate-400"),
      seg('">デザインと実装の判断を揃える。</p>', "text-slate-300"),
    ),
    line(
      "input",
      seg("  ", "text-slate-300"),
      seg("<input ", "text-sky-300"),
      seg("class", "text-pink-300"),
      seg('="', "text-slate-300"),
      ...classSegments("input", "jumpu-input w-full"),
      seg('" placeholder="メールアドレス" />', "text-slate-300"),
    ),
    line(
      "button",
      seg("  ", "text-slate-300"),
      seg("<button ", "text-sky-300"),
      seg("class", "text-pink-300"),
      seg('="', "text-slate-300"),
      ...classSegments("button", "jumpu-button"),
      seg('">はじめる</button>', "text-slate-300"),
    ),
    line(null, seg("</div>", "text-sky-300")),
  ];
});

const audiences = [
  {
    title: "少人数のプロダクトチーム",
    body: "デザイン専任がいなくても、よく知られたパターンとアクセシブルなマークアップで、画面ごとのばらつきを抑えられます。",
  },
  {
    title: "デザイン・開発会社",
    body: "Figma とコードが同じトークン・同じルールでつながるので、受け渡しやレビューの手戻りを減らせます。",
  },
  {
    title: "デザインと実装を行き来する人",
    body: "Tailwind の知識のまま調整でき、@theme でプロジェクトのブランドに合わせられます。",
  },
];

const values = [
  {
    number: "01",
    title: "迷わない",
    body: "よく知られた UI パターン、セマンティックな HTML、アクセシビリティの最低線。判断の土台を揃えます。",
  },
  {
    number: "02",
    title: "縛らない",
    body: "コンポーネントにバリアントを増やさず、Tailwind のユーティリティで組み立てます。アイコンセットも固定しません。",
  },
  {
    number: "03",
    title: "長く保つ",
    body: "小さな CSS とクラス。トークンは @theme で上書きでき、Figma とコードを同じ言葉で保てます。",
  },
];

const notDoing = [
  {
    label: "Variants",
    title: "バリアントを増やさない",
    body: "サイズ違いや色違いをコンポーネントのバリアントで抱え込まず、Tailwind のユーティリティで調整します。組み合わせが増えても、管理する部品は 1 つのままです。",
  },
  {
    label: "Icons",
    title: "アイコンセットを固定しない",
    body: "アイコンはプロジェクトごとに選べるようにし、Jumpu UI は配置や間隔だけを担当します。Iconify など、現場に合うセットをそのまま使えます。",
  },
  {
    label: "Theme",
    title: "色やフォントをロックしない",
    body: "既定値はあくまで出発点です。色・文字・余白は @theme でブランドに合わせて差し替えられます。ルールを保ったまま、見た目は自由に変えられます。",
  },
];

const recipes = [
  {
    title: "Login",
    body: "入力欄、エラー状態、主要アクションの組み合わせ。",
    href: "/recipes/login",
    image: "/landing/recipe-login.png",
  },
  {
    title: "Chat",
    body: "アバターと吹き出しで、会話の流れを組み立てる。",
    href: "/recipes/chat",
    image: "/landing/recipe-chat.png",
  },
  {
    title: "Profile",
    body: "カード、アバター、アイコンボタンの組み合わせ。",
    href: "/recipes/profile",
    image: "/landing/recipe-profile.png",
  },
];

const linkCardClass =
  "jumpu-card group flex flex-col transition-colors hover:border-gray-400 focus-visible:ring-2 focus-visible:ring-brand focus-visible:ring-offset-2 focus-visible:outline-none dark:border-slate-700 dark:bg-slate-900 dark:hover:border-slate-600 dark:focus-visible:ring-offset-slate-900";
const ctaClass =
  "mt-4 inline-flex items-center gap-1.5 self-start text-sm font-bold text-brand-deep transition-all duration-150 group-hover:gap-2.5 dark:text-sky-300";
</script>

<template>
  <div
    class="vp-raw mx-auto max-w-6xl px-6 pt-6 pb-12 text-slate-900 dark:text-slate-100"
  >
    <section class="pt-11">
      <div class="mx-auto max-w-4xl text-center">
        <p
          class="m-0 inline-flex items-center justify-center gap-2.5 text-xs font-bold tracking-[0.12em] text-slate-600 uppercase dark:text-slate-300"
        >
          <span class="block h-0.5 w-7 bg-brand" aria-hidden="true"></span>
          Jumpu UI — Utility Friendly Design System
        </p>
        <h1
          class="mt-4 mb-5 text-3xl leading-tight font-bold tracking-tight text-slate-900 sm:text-5xl lg:text-6xl dark:text-slate-50"
        >
          <span class="block">そのまま書ける。</span>
          <span class="block">
            <span class="whitespace-nowrap">でも、</span>
            <span class="whitespace-nowrap">バラバラにならない。</span>
          </span>
        </h1>
        <p
          class="mx-auto m-0 max-w-3xl text-base leading-8 text-pretty text-slate-600 dark:text-slate-300"
        >
          <strong
            class="mb-2 block text-lg font-bold text-brand-deep dark:text-sky-300"
            >Tailwind に、ちょうどいい作法を。</strong
          >
          Jumpu UI は Tailwind CSS の自由度を保ったまま、デザインと実装の判断を揃える小さなデザインシステムです。
        </p>
        <div class="mt-7 flex flex-wrap justify-center gap-3">
          <a class="jumpu-button" href="/introduction">はじめる</a>
          <a
            class="jumpu-outlined-button"
            href="https://www.figma.com/community/file/1042706969451783914"
          >
            Figma ライブラリを見る
          </a>
        </div>
        <p
          class="mt-4 mb-0 text-center text-xs text-slate-500 dark:text-slate-400"
        >
          Tailwind CSS v4 対応 ・ CSS のみ ・ トークンは @theme で上書き可能
        </p>
      </div>

      <div
        class="mt-11 grid min-h-[28rem] overflow-hidden rounded-2xl border border-gray-200 bg-white shadow-2xl lg:grid-cols-2 dark:border-slate-700 dark:bg-slate-900"
        aria-label="Jumpu UI コンポーネントと Tailwind ユーティリティのライブデモ"
      >
        <div class="flex min-w-0 flex-col bg-slate-950">
          <div
            class="flex h-11 items-center gap-2.5 border-b border-white/10 px-4 text-xs text-slate-400"
          >
            <span class="inline-flex gap-1.5" aria-hidden="true">
              <span class="block h-2 w-2 rounded-full bg-slate-600"></span>
              <span class="block h-2 w-2 rounded-full bg-slate-600"></span>
              <span class="block h-2 w-2 rounded-full bg-slate-600"></span>
            </span>
            <span class="font-mono text-slate-300">example.html</span>
          </div>
          <div
            class="flex-1 overflow-x-auto py-4 font-mono text-xs leading-6 text-slate-200"
          >
            <div
              v-for="(line, index) in codeLines"
              :key="index"
              class="flex gap-3 border-l-2 border-transparent py-0.5 pr-4 pl-2.5 transition-colors"
              :class="line.active ? 'border-sky-400 bg-sky-400/10' : ''"
            >
              <span
                class="w-5 shrink-0 text-right text-slate-500 select-none"
                >{{ index + 1 }}</span
              >
              <code class="font-mono break-all whitespace-pre-wrap"><span v-for="(segment, segmentIndex) in line.segments" :key="segmentIndex" :class="segment.className">{{ segment.text }}</span></code>
            </div>
          </div>
        </div>

        <div class="flex min-w-0 flex-col bg-white dark:bg-slate-900">
          <div
            class="flex h-11 items-center justify-between border-b border-gray-200 bg-slate-50 px-4 text-xs dark:border-slate-700 dark:bg-slate-800"
          >
            <span class="font-bold text-slate-900 dark:text-slate-100"
              >Preview</span
            >
            <span
              class="hidden font-mono text-slate-500 sm:inline dark:text-slate-400"
              >Jumpu UI + Tailwind utilities</span
            >
          </div>
          <div
            class="flex flex-1 items-center justify-center bg-gradient-to-br from-slate-50 via-white to-emerald-50 p-5 sm:p-9 dark:from-slate-900 dark:via-slate-900 dark:to-slate-800"
          >
            <div
              class="jumpu-card flex w-full max-w-md flex-col gap-3 p-4 text-slate-900 transition-all duration-300 ease-out [interpolate-size:allow-keywords] motion-reduce:transition-none"
              :class="previewClass('card')"
            >
              <div class="flex items-center justify-between gap-3">
                <p
                  class="m-0 text-base leading-normal font-bold text-slate-900"
                >
                  Jumpu UI
                </p>
                <span
                  class="jumpu-tag transition-all duration-300 motion-reduce:transition-none"
                  :class="previewClass('tag')"
                >
                  Design System
                </span>
              </div>
              <p class="m-0 text-sm leading-relaxed text-slate-600">
                デザインと実装の判断を揃える。
              </p>
              <input
                class="jumpu-input w-full transition-all duration-300 motion-reduce:transition-none"
                :class="previewClass('input')"
                placeholder="メールアドレス"
                aria-label="メールアドレス"
              />
              <button
                type="button"
                class="jumpu-button transition-all duration-300 ease-out [interpolate-size:allow-keywords] motion-reduce:transition-none"
                :class="previewClass('button')"
              >
                はじめる
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>

    <section class="pt-20">
      <div class="mb-7 max-w-4xl">
        <p
          class="m-0 text-xs font-bold tracking-[0.12em] text-brand-deep uppercase dark:text-sky-300"
        >
          FOR TEAMS
        </p>
        <h2
          class="mt-2.5 mb-3 text-3xl font-bold tracking-tight text-slate-900 dark:text-slate-50"
        >
          こんなチームのために。
        </h2>
        <p
          class="m-0 max-w-4xl text-base leading-8 text-pretty text-slate-600 dark:text-slate-300"
        >
          Tailwind CSS を使っているけれど、画面ごとに判断がばらつく。そんな現場の「ちょっとした迷い」を減らします。
        </p>
      </div>
      <div class="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        <article
          v-for="item in audiences"
          :key="item.title"
          class="jumpu-card p-6 dark:border-gray-700 dark:bg-gray-900"
        >
          <h3 class="mb-2 text-base font-bold text-gray-900 dark:text-gray-100">
            {{ item.title }}
          </h3>
          <p class="m-0 text-sm leading-7 text-gray-600 dark:text-gray-300">
            {{ item.body }}
          </p>
        </article>
      </div>
    </section>

    <section class="pt-20">
      <div class="mb-7 max-w-4xl">
        <p
          class="m-0 text-xs font-bold tracking-[0.12em] text-brand-deep uppercase dark:text-sky-300"
        >
          WHAT WE VALUE
        </p>
        <h2
          class="mt-2.5 mb-3 text-3xl font-bold tracking-tight text-slate-900 dark:text-slate-50"
        >
          Jumpu UI が届けるもの。
        </h2>
      </div>
      <div class="grid gap-8 md:grid-cols-3">
        <article
          v-for="item in values"
          :key="item.number"
          class="border-t border-gray-200 pt-4 dark:border-slate-700"
        >
          <span
            class="mb-2.5 block text-xs font-bold tracking-widest text-brand-deep dark:text-sky-300"
            >{{ item.number }}</span
          >
          <h3 class="mb-2 text-base font-bold text-slate-900 dark:text-slate-50">
            {{ item.title }}
          </h3>
          <p class="m-0 text-sm leading-7 text-slate-600 dark:text-slate-300">
            {{ item.body }}
          </p>
        </article>
      </div>
      <div
        class="mt-12 border-t border-gray-200 pt-8 dark:border-slate-700"
      >
        <div class="mb-6">
          <p
            class="m-0 text-xs font-bold tracking-[0.12em] text-brand-deep uppercase dark:text-sky-300"
          >
            WHAT WE DON'T DO
          </p>
          <h3
            class="mt-2 text-xl font-bold tracking-tight text-slate-900 dark:text-slate-50"
          >
            やらないこと。
          </h3>
        </div>
        <div class="grid gap-8 md:grid-cols-3">
          <div v-for="item in notDoing" :key="item.title">
            <span
              class="mb-2 block text-xs font-bold tracking-widest text-brand-deep uppercase dark:text-sky-300"
              >{{ item.label }}</span
            >
            <h4
              class="mb-2 text-base font-bold text-slate-900 dark:text-slate-50"
            >
              {{ item.title }}
            </h4>
            <p class="m-0 text-sm leading-7 text-slate-600 dark:text-slate-300">
              {{ item.body }}
            </p>
          </div>
        </div>
      </div>
    </section>

    <section id="ai" class="pt-24">
      <div
        class="rounded-3xl border border-sky-100 bg-gradient-to-br from-sky-50 via-white to-emerald-50 p-6 sm:p-11 dark:border-slate-700 dark:from-slate-900 dark:via-slate-900 dark:to-slate-800"
      >
        <p
          class="m-0 text-xs font-bold tracking-[0.12em] text-slate-600 uppercase dark:text-slate-300"
        >
          AI ERA
        </p>
        <h2
          class="mt-2.5 mb-3 text-3xl font-bold tracking-tight text-slate-900 dark:text-slate-50"
        >
          AI とつくるための、共通言語。
        </h2>
        <p
          class="mb-8 max-w-2xl text-base leading-8 text-slate-600 dark:text-slate-300"
        >
          Figma のトークン、Tailwind のクラス、AI が読めるリファレンス。ルールが小さく明快だから、人にも AI にも渡しやすい。
        </p>

        <div class="mb-6 grid gap-4 md:grid-cols-3" aria-hidden="true">
          <div class="jumpu-card p-5 dark:border-slate-700 dark:bg-slate-900">
            <div class="mb-4 flex items-center justify-between gap-2.5">
              <span
                class="text-sm font-bold text-slate-900 dark:text-slate-100"
                >Color</span
              >
              <code
                class="font-mono text-xs text-brand-deep dark:text-sky-300"
                >bg-primary-700</code
              >
            </div>
            <div class="grid grid-cols-3 gap-2">
              <span
                class="block h-10 rounded-lg bg-primary-700 ring-1 ring-black/5"
              ></span>
              <span
                class="block h-10 rounded-lg bg-primary-400 ring-1 ring-black/5"
              ></span>
              <span
                class="block h-10 rounded-lg bg-success ring-1 ring-black/5"
              ></span>
              <span
                class="block h-10 rounded-lg bg-warning ring-1 ring-black/5"
              ></span>
              <span
                class="block h-10 rounded-lg bg-danger ring-1 ring-black/5"
              ></span>
              <span
                class="block h-10 rounded-lg bg-gray-400 ring-1 ring-black/5"
              ></span>
            </div>
            <p
              class="mt-3 mb-0 text-sm leading-relaxed text-slate-600 dark:text-slate-300"
            >
              色を、変数で揃える。
            </p>
          </div>

          <div class="jumpu-card p-5 dark:border-slate-700 dark:bg-slate-900">
            <div class="mb-4 flex items-center justify-between gap-2.5">
              <span
                class="text-sm font-bold text-slate-900 dark:text-slate-100"
                >Scale</span
              >
              <code
                class="font-mono text-xs text-brand-deep dark:text-sky-300"
                >spacing-4 / rounded-md</code
              >
            </div>
            <div class="flex flex-col gap-2 py-2 pb-3">
              <span
                class="block h-2.5 w-1/4 rounded-full bg-gradient-to-r from-brand to-sky-300"
              ></span>
              <span
                class="block h-2.5 w-1/3 rounded-full bg-gradient-to-r from-brand to-sky-300"
              ></span>
              <span
                class="block h-2.5 w-1/2 rounded-full bg-gradient-to-r from-brand to-sky-300"
              ></span>
              <span
                class="block h-2.5 w-3/4 rounded-full bg-gradient-to-r from-brand to-sky-300"
              ></span>
              <span
                class="block h-2.5 w-full rounded-full bg-gradient-to-r from-brand to-sky-300"
              ></span>
            </div>
            <p
              class="mt-3 mb-0 text-sm leading-relaxed text-slate-600 dark:text-slate-300"
            >
              余白と角丸を、尺度で揃える。
            </p>
          </div>

          <div class="jumpu-card p-5 dark:border-slate-700 dark:bg-slate-900">
            <div class="mb-4 flex items-center justify-between gap-2.5">
              <span
                class="text-sm font-bold text-slate-900 dark:text-slate-100"
                >Type</span
              >
              <code
                class="font-mono text-xs text-brand-deep dark:text-sky-300"
                >text-lg</code
              >
            </div>
            <div
              class="flex items-baseline gap-2.5 py-2 pb-3 font-bold text-slate-900 dark:text-slate-100"
            >
              <span class="text-xs">Aa</span>
              <span class="text-sm">Aa</span>
              <span class="text-base">Aa</span>
              <span class="text-lg">Aa</span>
              <span class="text-xl">Aa</span>
            </div>
            <p
              class="mt-3 mb-0 text-sm leading-relaxed text-slate-600 dark:text-slate-300"
            >
              大きさと行高を揃える。
            </p>
          </div>
        </div>

        <div class="grid gap-6 md:grid-cols-3">
          <div
            class="border-t border-sky-100 pt-4 dark:border-sky-400/20"
          >
            <h3
              class="mb-2 text-base font-bold text-slate-900 dark:text-slate-50"
            >
              Figma のトークン
            </h3>
            <p class="m-0 text-sm leading-7 text-slate-600 dark:text-slate-300">
              色・文字・余白の判断を変数に固定し、近い色や近いサイズを探さない。
            </p>
          </div>
          <div
            class="border-t border-sky-100 pt-4 dark:border-sky-400/20"
          >
            <h3
              class="mb-2 text-base font-bold text-slate-900 dark:text-slate-50"
            >
              Tailwind のクラス
            </h3>
            <p class="m-0 text-sm leading-7 text-slate-600 dark:text-slate-300">
              実装はいつものユーティリティで組み立て、コンポーネントの肥大化を防ぐ。
            </p>
          </div>
          <div
            class="border-t border-sky-100 pt-4 dark:border-sky-400/20"
          >
            <h3
              class="mb-2 text-base font-bold text-slate-900 dark:text-slate-50"
            >
              AI が読めるリファレンス
            </h3>
            <p class="m-0 text-sm leading-7 text-slate-600 dark:text-slate-300">
              小さなルールと照らし合わせられるリファレンスで、生成とレビューを揃える。
            </p>
          </div>
        </div>
      </div>
    </section>

    <section class="pt-20">
      <div class="mb-7 max-w-4xl">
        <p
          class="m-0 text-xs font-bold tracking-[0.12em] text-brand-deep uppercase dark:text-sky-300"
        >
          RECIPES
        </p>
        <h2
          class="mt-2.5 mb-3 text-3xl font-bold tracking-tight text-slate-900 dark:text-slate-50"
        >
          実例から見る。
        </h2>
        <p
          class="m-0 max-w-4xl text-base leading-8 text-pretty text-slate-600 dark:text-slate-300"
        >
          コンポーネントを組み合わせて、実際の画面をどう作るか。レシピから Jumpu UI の使い方を確かめられます。
        </p>
      </div>
      <div class="grid gap-5 md:grid-cols-3">
        <a
          v-for="item in recipes"
          :key="item.title"
          :class="[linkCardClass, 'overflow-hidden']"
          :href="item.href"
        >
          <div
            class="aspect-[3/2] overflow-hidden border-b border-gray-200 bg-white dark:border-slate-700"
          >
            <img
              class="block h-full w-full object-cover"
              :src="item.image"
              :alt="`${item.title} のレシピ例`"
              loading="lazy"
            />
          </div>
          <div class="flex flex-1 flex-col p-5 pb-6">
            <h3
              class="mb-1.5 text-base font-bold text-slate-900 dark:text-slate-100"
            >
              {{ item.title }}
            </h3>
            <p class="m-0 text-sm leading-7 text-slate-600 dark:text-slate-300">
              {{ item.body }}
            </p>
            <span :class="ctaClass"
              >レシピを見る <span aria-hidden="true">→</span></span
            >
          </div>
        </a>
      </div>
    </section>

    <section class="pt-20">
      <div class="mb-7 max-w-4xl">
        <p
          class="m-0 text-xs font-bold tracking-[0.12em] text-brand-deep uppercase dark:text-sky-300"
        >
          START HERE
        </p>
        <h2
          class="mt-2.5 mb-3 text-3xl font-bold tracking-tight text-slate-900 dark:text-slate-50"
        >
          読みたいところから。
        </h2>
      </div>
      <div class="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
        <a :class="[linkCardClass, 'p-6']" href="/introduction">
          <span
            class="mb-4 inline-flex h-10 w-10 items-center justify-center rounded-xl border border-brand/20 bg-brand/10 text-brand-deep dark:border-sky-400/20 dark:text-sky-300"
            aria-hidden="true"
          >
            <svg
              class="block h-5 w-5"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              stroke-width="1.6"
              stroke-linecap="round"
              stroke-linejoin="round"
            >
              <path
                d="M12 3.2c-3.7 1.5-6.2 4.6-6.2 8.5 0 3 1.8 5.6 4.5 6.5L12 20.8l1.7-2.6c2.7-.9 4.5-3.5 4.5-6.5 0-3.9-2.5-7-6.2-8.5Z"
              />
              <path d="m8.7 10.5 3.3 4.4 3.3-4.4" />
            </svg>
          </span>
          <h3
            class="mb-1.5 text-base font-bold text-slate-900 dark:text-slate-100"
          >
            はじめて使う
          </h3>
          <p
            class="m-0 flex-1 text-sm leading-7 text-slate-600 dark:text-slate-300"
          >
            Jumpu UI の考え方と導入方法。
          </p>
          <span :class="ctaClass">読む <span aria-hidden="true">→</span></span>
        </a>
        <a
          :class="[linkCardClass, 'p-6']"
          href="https://www.figma.com/community/file/1042706969451783914"
        >
          <span
            class="mb-4 inline-flex h-10 w-10 items-center justify-center rounded-xl border border-brand/20 bg-brand/10 text-brand-deep dark:border-sky-400/20 dark:text-sky-300"
            aria-hidden="true"
          >
            <svg
              class="block h-5 w-5"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              stroke-width="1.5"
              stroke-linejoin="round"
            >
              <path d="M9 3h3v6H9a3 3 0 0 1 0-6Z" />
              <path d="M12 3h3a3 3 0 0 1 0 6h-3V3Z" />
              <path d="M9 9h3v6H9a3 3 0 0 1 0-6Z" />
              <circle cx="15" cy="12" r="3" />
              <path d="M9 15h3v3a3 3 0 1 1-3-3Z" />
            </svg>
          </span>
          <h3
            class="mb-1.5 text-base font-bold text-slate-900 dark:text-slate-100"
          >
            Figma でデザインする
          </h3>
          <p
            class="m-0 flex-1 text-sm leading-7 text-slate-600 dark:text-slate-300"
          >
            トークンとコンポーネントのライブラリ。
          </p>
          <span :class="ctaClass">開く <span aria-hidden="true">→</span></span>
        </a>
        <a :class="[linkCardClass, 'p-6']" href="/components/button">
          <span
            class="mb-4 inline-flex h-10 w-10 items-center justify-center rounded-xl border border-brand/20 bg-brand/10 text-brand-deep dark:border-sky-400/20 dark:text-sky-300"
            aria-hidden="true"
          >
            <svg class="block h-5 w-5" viewBox="0 0 24 24" fill="currentColor">
              <path
                d="M12.001 4.8c-3.2 0-5.2 1.6-6 4.8 1.2-1.6 2.6-2.2 4.2-1.8.913.228 1.565.89 2.288 1.624C13.666 10.618 15.027 12 18.001 12c3.2 0 5.2-1.6 6-4.8-1.2 1.6-2.6 2.2-4.2 1.8-.913-.228-1.565-.89-2.288-1.624C16.337 6.182 14.976 4.8 12.001 4.8Zm-6 7.2c-3.2 0-5.2 1.6-6 4.8 1.2-1.6 2.6-2.2 4.2-1.8.913.228 1.565.89 2.288 1.624 1.177 1.194 2.538 2.576 5.512 2.576 3.2 0 5.2-1.6 6-4.8-1.2 1.6-2.6 2.2-4.2 1.8-.913-.228-1.565-.89-2.288-1.624C10.337 13.382 8.976 12 6.001 12Z"
              />
            </svg>
          </span>
          <h3
            class="mb-1.5 text-base font-bold text-slate-900 dark:text-slate-100"
          >
            Tailwind で実装する
          </h3>
          <p
            class="m-0 flex-1 text-sm leading-7 text-slate-600 dark:text-slate-300"
          >
            コンポーネントの使いどころとクラス。
          </p>
          <span :class="ctaClass">読む <span aria-hidden="true">→</span></span>
        </a>
        <a :class="[linkCardClass, 'p-6']" href="#ai">
          <span
            class="mb-4 inline-flex h-10 w-10 items-center justify-center rounded-xl border border-brand/20 bg-brand/10 text-brand-deep dark:border-sky-400/20 dark:text-sky-300"
            aria-hidden="true"
          >
            <svg
              class="block h-5 w-5"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              stroke-width="1.5"
              stroke-linecap="round"
              stroke-linejoin="round"
            >
              <rect x="6" y="6" width="12" height="12" rx="2.5" />
              <path
                d="M9 2.5V6M12 2.5V6M15 2.5V6M9 18v3.5M12 18v3.5M15 18v3.5M2.5 9H6M2.5 12H6M2.5 15H6M18 9h3.5M18 12h3.5M18 15h3.5"
              />
              <path d="M9.5 12h5M12 9.5v5" />
            </svg>
          </span>
          <h3
            class="mb-1.5 text-base font-bold text-slate-900 dark:text-slate-100"
          >
            AI とつくる
          </h3>
          <p
            class="m-0 flex-1 text-sm leading-7 text-slate-600 dark:text-slate-300"
          >
            ルールとリファレンスを共通言語にする。
          </p>
          <span :class="ctaClass">読む <span aria-hidden="true">→</span></span>
        </a>
      </div>
    </section>
  </div>
</template>
