import { Location } from '@angular/common';
import { HttpClient } from '@angular/common/http';
import { Component, DestroyRef, computed, effect, inject, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { firstValueFrom } from 'rxjs';
import { environment } from '../../../environments/environment';
import { AuthStore } from '../../core/auth/auth-store';
import { I18nStore, LANGUAGES } from '../../core/i18n/i18n';
import { SITE_URL, SeoService } from '../../core/seo/seo';
import { BUILD_INFO } from '../../core/version/build-info';
import {
  LANDING_COPY,
  LANDING_LANGS,
  LANDING_NUMBER_LOCALE,
  LandingLang,
  PlanKey,
  isLandingLang,
  landingLangFor,
  landingLangFromLocale,
} from './landing-copy';

interface PublicPlan {
  id: string;
  name: string;
  monthly: number | null;
  yearly: number | null;
}

interface PublicPricingResponse {
  data?: { currency: string; plans: PublicPlan[] };
  plans?: PublicPlan[];
}

/** Shown until (or if) MainAPI answers; MainAPI is the source of truth for prices. */
const DEFAULT_PLANS: readonly PublicPlan[] = [
  { id: 'starter', name: 'Başlangıç', monthly: 99, yearly: 1100 },
  { id: 'pro', name: 'Profesyonel', monthly: 199, yearly: 2200 },
  { id: 'enterprise', name: 'Kurumsal', monthly: 399, yearly: 3380 },
];

const OG_LOCALE: Record<LandingLang, string> = {
  tr: 'tr_TR',
  en: 'en_GB',
  de: 'de_DE',
  fr: 'fr_FR',
  es: 'es_ES',
  it: 'it_IT',
  ar: 'ar_AE',
};

const MODULE_ICONS = [
  'precision_manufacturing',
  'health_and_safety',
  'rule',
  'folder_managed',
  'verified',
  'auto_awesome',
] as const;
const HIGHLIGHT_ICONS = [
  { icon: 'gavel', tone: 'bg-indigo-50 text-indigo-600 dark:bg-indigo-950/70 dark:text-indigo-400' },
  { icon: 'health_and_safety', tone: 'bg-amber-50 text-amber-600 dark:bg-amber-950/70 dark:text-amber-400' },
  { icon: 'folder_managed', tone: 'bg-emerald-50 text-emerald-600 dark:bg-emerald-950/70 dark:text-emerald-400' },
  { icon: 'admin_panel_settings', tone: 'bg-purple-50 text-purple-600 dark:bg-purple-950/70 dark:text-purple-400' },
] as const;
const STEP_ICONS = ['person_add', 'fact_check', 'verified'] as const;

export function landingUrl(lang: LandingLang): string {
  return lang === 'tr' ? `${SITE_URL}/` : `${SITE_URL}/?lang=${lang}`;
}

@Component({
  selector: 'app-landing-page',
  imports: [RouterLink],
  template: `
    <div class="min-h-screen bg-[#f8fafc] text-slate-900 dark:bg-[#0b1120] dark:text-slate-100">
      <a
        href="#main"
        class="sr-only focus:not-sr-only focus:fixed focus:start-4 focus:top-4 focus:z-[90] odv-btn-primary"
        >{{ c().skip }}</a
      >

      <!-- Sticky top navigation -->
      <header
        class="sticky top-0 z-50 border-b border-slate-200/80 bg-white/85 backdrop-blur-xl dark:border-slate-800/80 dark:bg-slate-900/85"
      >
        <div
          class="mx-auto flex min-h-18 max-w-[1440px] flex-wrap items-center justify-between gap-3 px-4 py-3 sm:px-6 lg:px-8"
        >
          <div class="flex flex-wrap items-center gap-3 sm:gap-4">
            <a routerLink="/" class="flex items-center gap-3 text-inherit no-underline">
              <span
                class="grid size-11 place-items-center rounded-2xl bg-gradient-to-br from-indigo-500 via-violet-600 to-purple-700 text-white shadow-lg shadow-indigo-500/25"
              >
                <span class="material-symbols-rounded" aria-hidden="true">precision_manufacturing</span>
              </span>
              <div>
                <div class="flex items-center gap-1.5">
                  <strong class="text-base font-black tracking-tight text-slate-900 dark:text-white"
                    >ODIVON</strong
                  >
                  <span
                    class="rounded-md bg-indigo-50 px-1.5 py-0.5 text-[10px] font-extrabold uppercase tracking-wider text-indigo-600 dark:bg-indigo-950/80 dark:text-indigo-300"
                    >MachineCE</span
                  >
                </div>
                <span class="block text-[11px] font-medium text-slate-500 dark:text-slate-400">{{
                  c().platform
                }}</span>
              </div>
            </a>

            <div class="hidden h-6 w-px bg-slate-200 sm:block dark:bg-slate-800"></div>

            <div class="flex items-center gap-2">
              @if (auth.isAuthenticated()) {
                <a routerLink="/overview" class="odv-btn-primary !px-4 !py-2 !text-xs">
                  <span class="material-symbols-rounded !text-base" aria-hidden="true">space_dashboard</span>
                  {{ c().goPanel }}
                </a>
              } @else {
                <a routerLink="/login" class="odv-btn-ghost !px-3.5 !py-2 !text-xs">
                  <span class="material-symbols-rounded !text-base" aria-hidden="true">login</span>
                  {{ c().login }}
                </a>
                <a routerLink="/register" class="odv-btn-primary !px-4 !py-2 !text-xs">
                  <span class="material-symbols-rounded !text-base" aria-hidden="true">person_add</span>
                  {{ c().register }}
                </a>
              }
            </div>
          </div>

          <div class="flex items-center gap-2 sm:gap-3">
            <nav [attr.aria-label]="c().nav.label" class="hidden items-center gap-1 xl:flex">
              @for (link of navLinks(); track link.href) {
                <a
                  [href]="link.href"
                  class="rounded-xl px-3 py-2 text-xs font-bold text-slate-600 transition-colors hover:bg-slate-100 hover:text-indigo-600 dark:text-slate-300 dark:hover:bg-slate-800 dark:hover:text-indigo-400"
                  >{{ link.label }}</a
                >
              }
            </nav>

            <label
              class="relative flex items-center rounded-xl border border-slate-200/80 bg-white text-xs font-bold text-slate-700 transition-colors focus-within:ring-2 focus-within:ring-indigo-500/40 hover:border-indigo-300 dark:border-slate-700/80 dark:bg-slate-900 dark:text-slate-200"
            >
              <span class="sr-only">{{ c().language }}</span>
              <span
                class="material-symbols-rounded pointer-events-none absolute start-2.5 !text-lg text-indigo-500"
                aria-hidden="true"
                >language</span
              >
              <select
                class="cursor-pointer appearance-none rounded-xl bg-transparent py-2 ps-9 pe-8 font-bold outline-none"
                [value]="lang()"
                (change)="chooseLanguage($any($event.target).value)"
              >
                @for (option of languages; track option.code) {
                  <option [value]="option.code" [selected]="option.code === lang()">
                    {{ option.nativeName }}
                  </option>
                }
              </select>
              <span
                class="material-symbols-rounded pointer-events-none absolute end-2 !text-base text-slate-400"
                aria-hidden="true"
                >expand_more</span
              >
            </label>

            <button
              type="button"
              class="odv-icon-btn border border-slate-200/80 dark:border-slate-700/80"
              (click)="toggleTheme()"
              [attr.aria-label]="dark() ? c().themeLight : c().themeDark"
            >
              <span class="material-symbols-rounded" aria-hidden="true">{{
                dark() ? 'light_mode' : 'dark_mode'
              }}</span>
            </button>
          </div>
        </div>
      </header>

      <main id="main">
        <!-- HERO -->
        <section
          class="relative overflow-hidden bg-gradient-to-br from-slate-950 via-indigo-950 to-slate-900 pt-16 pb-24 text-white sm:pt-24 sm:pb-32"
        >
          <div
            class="pointer-events-none absolute inset-0 bg-[linear-gradient(to_right,rgba(255,255,255,0.05)_1px,transparent_1px),linear-gradient(to_bottom,rgba(255,255,255,0.05)_1px,transparent_1px)] bg-[size:48px_48px] [mask-image:radial-gradient(ellipse_at_center,black_35%,transparent_75%)]"
            aria-hidden="true"
          ></div>
          <div
            class="pointer-events-none absolute -start-24 top-10 size-96 rounded-full bg-indigo-500/25 blur-3xl"
            aria-hidden="true"
          ></div>
          <div
            class="pointer-events-none absolute end-0 bottom-0 size-96 rounded-full bg-purple-500/25 blur-3xl"
            aria-hidden="true"
          ></div>

          <div
            class="relative mx-auto grid max-w-[1440px] items-center gap-12 px-4 sm:px-6 lg:grid-cols-[1.08fr_0.92fr] lg:px-8"
          >
            <div class="min-w-0">
              <div
                class="inline-flex max-w-full items-center gap-2 rounded-full border border-emerald-400/30 bg-emerald-500/15 px-3.5 py-1.5 text-xs font-bold text-emerald-300"
              >
                <span class="size-2 shrink-0 animate-pulse rounded-full bg-emerald-400"></span>
                {{ c().hero.badge }}
              </div>

              <h1 class="mt-6 text-[2rem] leading-[1.08] font-black tracking-tight break-words hyphens-auto sm:text-5xl xl:text-6xl">
                {{ c().hero.titleA }}
                <span
                  class="bg-gradient-to-r from-indigo-300 via-purple-300 to-emerald-300 bg-clip-text text-transparent"
                  >{{ c().hero.titleB }}</span
                >
              </h1>

              <p class="mt-6 max-w-2xl text-base leading-relaxed text-slate-300 sm:text-lg">
                {{ c().hero.lead }}
              </p>

              <div class="mt-8 flex flex-wrap items-center gap-3.5">
                @if (auth.isAuthenticated()) {
                  <a routerLink="/overview" class="odv-btn-primary !px-6 !py-3.5 !text-sm">
                    <span class="material-symbols-rounded" aria-hidden="true">space_dashboard</span>
                    {{ c().hero.ctaPanel }}
                  </a>
                } @else {
                  <a routerLink="/register" class="odv-btn-primary !px-6 !py-3.5 !text-sm">
                    <span class="material-symbols-rounded" aria-hidden="true">rocket_launch</span>
                    {{ c().hero.ctaTrial }}
                  </a>
                  <a
                    routerLink="/login"
                    class="inline-flex items-center gap-2 rounded-xl border border-white/20 bg-white/10 px-5 py-3.5 text-sm font-bold text-white backdrop-blur-xs transition-all hover:bg-white/15"
                  >
                    <span class="material-symbols-rounded" aria-hidden="true">login</span>
                    {{ c().login }}
                  </a>
                }
                <a
                  href="#paketler"
                  class="inline-flex items-center gap-1.5 px-3 py-2 text-xs font-bold text-indigo-200 hover:text-white"
                >
                  {{ c().hero.ctaPlans }}
                  <span class="material-symbols-rounded !text-base" aria-hidden="true">arrow_downward</span>
                </a>
              </div>

              <ul class="mt-8 flex list-none flex-wrap gap-x-6 gap-y-2 p-0 text-xs font-semibold text-slate-300">
                @for (bullet of c().hero.bullets; track bullet) {
                  <li class="flex items-center gap-1.5">
                    <span class="material-symbols-rounded !text-base text-emerald-400" aria-hidden="true"
                      >check_circle</span
                    >
                    {{ bullet }}
                  </li>
                }
              </ul>

              <dl class="mt-10 grid max-w-lg grid-cols-3 gap-3">
                @for (stat of c().hero.stats; track stat.label) {
                  <div class="rounded-2xl border border-white/10 bg-white/5 px-4 py-3 backdrop-blur-xs">
                    <dt class="sr-only">{{ stat.label }}</dt>
                    <dd class="m-0">
                      <strong class="block text-3xl leading-none font-black tracking-tight text-white">{{
                        stat.value
                      }}</strong>
                      <span class="mt-1 block text-[11px] font-semibold text-slate-400">{{ stat.label }}</span>
                    </dd>
                  </div>
                }
              </dl>
            </div>

            <!-- Live dashboard mock-up -->
            <div class="relative min-w-0">
              <div
                class="pointer-events-none absolute -inset-4 rounded-[2rem] bg-gradient-to-br from-indigo-500/30 via-purple-500/20 to-emerald-400/20 blur-2xl"
                aria-hidden="true"
              ></div>
              <div
                class="relative rounded-2xl border border-white/15 bg-slate-900/90 p-4 shadow-2xl backdrop-blur-xl sm:p-6"
                role="img"
                [attr.aria-label]="c().mock.aria"
              >
                <div class="mb-4 flex items-center justify-between border-b border-slate-800 pb-3 text-xs">
                  <div class="flex items-center gap-2" dir="ltr">
                    <span class="size-2.5 rounded-full bg-rose-500"></span>
                    <span class="size-2.5 rounded-full bg-amber-400"></span>
                    <span class="size-2.5 rounded-full bg-emerald-400"></span>
                    <span class="ms-2 rounded-md bg-slate-800 px-2.5 py-0.5 font-mono text-[11px] text-slate-300"
                      >machinece.odivon.com/overview</span
                    >
                  </div>
                  <span class="odv-badge-success !text-[10px]">{{ c().mock.live }}</span>
                </div>

                <div class="grid grid-cols-3 gap-3">
                  <div class="rounded-xl bg-gradient-to-br from-indigo-600 to-purple-600 p-3.5 text-white">
                    <span class="block text-[10px] font-bold text-indigo-100 uppercase">{{ c().mock.ceReady }}</span>
                    <strong class="mt-1 block text-2xl font-black">{{ percent(0.98) }}</strong>
                    <span class="text-[10px] text-indigo-100">{{ c().mock.fullChain }}</span>
                  </div>
                  <div class="rounded-xl border border-slate-800 bg-slate-800/70 p-3.5">
                    <span class="block text-[10px] font-bold text-slate-400 uppercase">{{ c().mock.machines }}</span>
                    <strong class="mt-1 block text-2xl font-black text-white">148</strong>
                    <span class="text-[10px] text-emerald-400">{{ c().mock.allCurrent }}</span>
                  </div>
                  <div class="rounded-xl border border-slate-800 bg-slate-800/70 p-3.5">
                    <span class="block text-[10px] font-bold text-slate-400 uppercase">{{ c().mock.doc }}</span>
                    <strong class="mt-1 block text-2xl font-black text-emerald-400">64</strong>
                    <span class="text-[10px] text-slate-400">{{ c().mock.signed }}</span>
                  </div>
                </div>

                <div id="risk-matrisi" class="mt-4 scroll-mt-24 space-y-3 rounded-xl border border-slate-800 bg-slate-950/70 p-4">
                  <div class="flex items-center justify-between gap-3 text-xs">
                    <span class="font-bold text-slate-300">{{ c().mock.riskTitle }}</span>
                    <span class="shrink-0 font-mono text-[11px] text-emerald-400">{{ c().mock.verified }}</span>
                  </div>
                  <div class="space-y-2 text-xs">
                    @for (row of riskRows(); track row.label) {
                      <div>
                        <div class="mb-1 flex justify-between gap-3 text-[11px] text-slate-400">
                          <span>{{ row.label }}</span>
                          <strong class="text-white">{{ percent(row.value) }}</strong>
                        </div>
                        <div class="h-2 overflow-hidden rounded-full bg-slate-800">
                          <div class="h-full rounded-full bg-gradient-to-r" [class]="row.bar"></div>
                        </div>
                      </div>
                    }
                  </div>
                </div>

                <div
                  class="mt-3 flex items-center justify-between gap-3 rounded-xl border border-slate-800 bg-slate-800/50 px-3.5 py-2.5 text-xs"
                >
                  <div class="flex items-center gap-2.5">
                    <span class="size-2 shrink-0 rounded-full bg-emerald-400"></span>
                    <span class="font-semibold text-slate-200">{{ c().mock.audit }}</span>
                  </div>
                  <span class="shrink-0 font-mono text-[10px] text-slate-400">{{ c().mock.version }}</span>
                </div>
              </div>
            </div>
          </div>
        </section>

        <!-- HIGHLIGHTS -->
        <section class="relative z-10 mx-auto -mt-12 max-w-[1440px] px-4 sm:px-6 lg:px-8">
          <div class="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            @for (item of highlights(); track item.title) {
              <article class="kpi-card transition-transform hover:-translate-y-0.5">
                <div class="flex items-center gap-3">
                  <span class="grid size-11 shrink-0 place-items-center rounded-xl" [class]="item.tone">
                    <span class="material-symbols-rounded" aria-hidden="true">{{ item.icon }}</span>
                  </span>
                  <div>
                    <strong class="block text-sm font-black">{{ item.title }}</strong>
                    <span class="text-xs text-slate-500 dark:text-slate-400">{{ item.text }}</span>
                  </div>
                </div>
              </article>
            }
          </div>
        </section>

        <!-- MODULES -->
        <section id="moduller" class="mx-auto max-w-[1440px] scroll-mt-20 px-4 py-20 sm:px-6 lg:px-8">
          <div class="mx-auto max-w-2xl text-center">
            <span class="text-xs font-extrabold tracking-[0.16em] text-indigo-600 uppercase dark:text-indigo-400">{{
              c().modules.eyebrow
            }}</span>
            <h2 class="mt-2 text-3xl font-black tracking-tight text-slate-900 sm:text-4xl dark:text-white">
              {{ c().modules.title }}
            </h2>
            <p class="mt-3 text-sm text-slate-500 sm:text-base dark:text-slate-400">{{ c().modules.lead }}</p>
          </div>

          <div class="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            @for (mod of modules(); track mod.title; let i = $index) {
              <article
                class="kpi-card group relative flex flex-col justify-between overflow-hidden p-6 transition-all hover:-translate-y-1 hover:shadow-xl hover:shadow-indigo-500/10"
              >
                <div
                  class="pointer-events-none absolute -end-12 -top-12 size-32 rounded-full bg-indigo-500/5 transition-colors group-hover:bg-indigo-500/10"
                  aria-hidden="true"
                ></div>
                <div class="relative">
                  <div class="flex items-center justify-between">
                    <span
                      class="grid size-12 place-items-center rounded-2xl bg-gradient-to-br from-indigo-500 to-purple-600 text-white shadow-md shadow-indigo-500/25"
                    >
                      <span class="material-symbols-rounded !text-2xl" aria-hidden="true">{{ mod.icon }}</span>
                    </span>
                    <span class="font-mono text-xs font-bold text-slate-300 dark:text-slate-600">0{{ i + 1 }}</span>
                  </div>
                  <h3 class="mt-4 text-lg font-black text-slate-900 dark:text-white">{{ mod.title }}</h3>
                  <p class="mt-2 text-xs leading-relaxed text-slate-500 sm:text-sm dark:text-slate-400">
                    {{ mod.text }}
                  </p>
                </div>
                <ul
                  class="relative mt-5 list-none space-y-2 border-t border-slate-100 p-0 pt-4 text-xs font-semibold text-slate-600 dark:border-slate-800 dark:text-slate-300"
                >
                  @for (pt of mod.points; track pt) {
                    <li class="flex items-start gap-2">
                      <span class="material-symbols-rounded !text-base text-emerald-500" aria-hidden="true"
                        >check_circle</span
                      >
                      <span>{{ pt }}</span>
                    </li>
                  }
                </ul>
              </article>
            }
          </div>
        </section>

        <!-- PRICING -->
        <section
          id="paketler"
          class="scroll-mt-20 border-y border-slate-200/80 bg-white py-20 dark:border-slate-800/80 dark:bg-slate-900/50"
        >
          <div class="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-8">
            <div class="mx-auto max-w-2xl text-center">
              <span class="text-xs font-extrabold tracking-[0.16em] text-indigo-600 uppercase dark:text-indigo-400">{{
                c().pricing.eyebrow
              }}</span>
              <h2 class="mt-2 text-3xl font-black tracking-tight text-slate-900 sm:text-4xl dark:text-white">
                {{ c().pricing.title }}
              </h2>
              <p class="mt-3 text-sm text-slate-500 sm:text-base dark:text-slate-400">{{ c().pricing.lead }}</p>

              <div
                class="mt-7 inline-flex rounded-2xl border border-slate-200/80 bg-slate-100 p-1.5 dark:border-slate-700/80 dark:bg-slate-800"
                role="group"
                [attr.aria-label]="c().pricing.eyebrow"
              >
                <button
                  type="button"
                  class="rounded-xl px-5 py-2.5 text-xs font-extrabold transition-all"
                  [class]="cycle() === 'monthly' ? activeToggle : idleToggle"
                  [attr.aria-pressed]="cycle() === 'monthly'"
                  (click)="cycle.set('monthly')"
                >
                  {{ c().pricing.monthly }}
                </button>
                <button
                  type="button"
                  class="flex items-center gap-2 rounded-xl px-5 py-2.5 text-xs font-extrabold transition-all"
                  [class]="cycle() === 'yearly' ? activeToggle : idleToggle"
                  [attr.aria-pressed]="cycle() === 'yearly'"
                  (click)="cycle.set('yearly')"
                >
                  <span>{{ c().pricing.yearly }}</span>
                  @if (savingsLabel(); as saving) {
                    <span class="odv-badge-success !px-2 !py-0.5 !text-[10px]">{{ saving }}</span>
                  }
                </button>
              </div>
            </div>

            <div class="mt-12 grid items-stretch gap-6 lg:grid-cols-3">
              @for (plan of planCards(); track plan.id) {
                <div
                  class="rounded-[1.6rem] p-px"
                  [class]="
                    plan.featured
                      ? 'bg-gradient-to-b from-indigo-500 via-violet-500 to-purple-600 shadow-2xl shadow-indigo-500/25 lg:-translate-y-3'
                      : 'bg-slate-200/80 dark:bg-slate-800'
                  "
                >
                  <article class="relative flex h-full flex-col justify-between rounded-[1.55rem] bg-white p-7 dark:bg-slate-900">
                    @if (plan.featured) {
                      <span
                        class="absolute -top-3 start-1/2 -translate-x-1/2 rounded-full bg-gradient-to-r from-indigo-600 to-purple-600 px-3 py-1 text-[10px] font-extrabold tracking-wider whitespace-nowrap text-white uppercase shadow-md rtl:translate-x-1/2"
                        >{{ c().pricing.popular }}</span
                      >
                    }
                    <div>
                      <h3 class="m-0 text-2xl font-black text-slate-900 dark:text-white">{{ plan.name }}</h3>
                      <p class="mt-2 min-h-10 text-xs text-slate-500 sm:text-sm dark:text-slate-400">{{ plan.text }}</p>

                      <div class="mt-6 flex flex-wrap items-baseline gap-x-1.5 gap-y-1">
                        <strong
                          class="text-4xl font-black tracking-tight text-slate-900 sm:text-5xl dark:text-white"
                          dir="ltr"
                          >{{ plan.price }}</strong
                        >
                        @if (plan.hasPrice) {
                          <span class="text-xs font-bold text-slate-500">{{ plan.period }} {{ c().pricing.vat }}</span>
                        }
                      </div>
                      <p class="mt-1 mb-0 min-h-5 text-xs font-semibold text-emerald-600 dark:text-emerald-400">
                        {{ plan.equivalent }}
                      </p>

                      <ul
                        class="mt-6 list-none space-y-3 border-t border-slate-100 p-0 pt-5 text-xs sm:text-sm dark:border-slate-800"
                      >
                        @for (feat of plan.features; track feat) {
                          <li class="flex items-start gap-2.5 font-semibold text-slate-700 dark:text-slate-300">
                            <span
                              class="material-symbols-rounded !text-xl"
                              [class]="plan.featured ? 'text-indigo-500' : 'text-emerald-500'"
                              aria-hidden="true"
                              >check_circle</span
                            >
                            <span>{{ feat }}</span>
                          </li>
                        }
                      </ul>
                    </div>

                    <div class="mt-8">
                      @if (auth.isAuthenticated()) {
                        <a
                          routerLink="/billing"
                          class="w-full justify-center"
                          [class]="plan.featured ? 'odv-btn-primary' : 'odv-btn-soft'"
                        >
                          <span class="material-symbols-rounded" aria-hidden="true">credit_card</span>
                          {{ c().pricing.choose }}
                        </a>
                      } @else {
                        <a
                          routerLink="/register"
                          [queryParams]="{ plan: plan.id, cycle: cycle() }"
                          class="w-full justify-center"
                          [class]="plan.featured ? 'odv-btn-primary' : 'odv-btn-soft'"
                        >
                          <span class="material-symbols-rounded" aria-hidden="true">rocket_launch</span>
                          {{ c().pricing.start }}
                        </a>
                      }
                    </div>
                  </article>
                </div>
              }
            </div>

            <ul
              class="mt-10 flex list-none flex-wrap justify-center gap-x-8 gap-y-3 p-0 text-xs font-bold text-slate-500 dark:text-slate-400"
            >
              @for (item of trustItems(); track item.text) {
                <li class="flex items-center gap-2">
                  <span class="material-symbols-rounded !text-lg text-indigo-500" aria-hidden="true">{{ item.icon }}</span>
                  {{ item.text }}
                </li>
              }
            </ul>
          </div>
        </section>

        <!-- HOW IT WORKS -->
        <section id="nasil-calisir" class="mx-auto max-w-[1440px] scroll-mt-20 px-4 py-20 sm:px-6 lg:px-8">
          <div class="mx-auto max-w-2xl text-center">
            <span class="text-xs font-extrabold tracking-[0.16em] text-indigo-600 uppercase dark:text-indigo-400">{{
              c().steps.eyebrow
            }}</span>
            <h2 class="mt-2 text-3xl font-black tracking-tight text-slate-900 sm:text-4xl dark:text-white">
              {{ c().steps.title }}
            </h2>
          </div>

          <div class="relative mt-12">
            <div
              class="pointer-events-none absolute inset-x-[16%] top-[3.25rem] hidden h-0.5 bg-gradient-to-r from-indigo-200 via-purple-300 to-indigo-200 md:block dark:from-indigo-900 dark:via-purple-800 dark:to-indigo-900"
              aria-hidden="true"
            ></div>
          <ol class="relative grid list-none gap-6 p-0 md:grid-cols-3">
            @for (step of steps(); track step.title; let i = $index) {
              <li class="kpi-card relative p-6 text-center">
                <span
                  class="relative mx-auto grid size-14 place-items-center rounded-2xl bg-gradient-to-br from-indigo-500 to-purple-600 text-white shadow-lg shadow-indigo-500/30 ring-8 ring-[#f8fafc] dark:ring-[#0b1120]"
                >
                  <span class="material-symbols-rounded !text-2xl" aria-hidden="true">{{ step.icon }}</span>
                  <span
                    class="absolute -end-2 -top-2 grid size-6 place-items-center rounded-full bg-white text-[11px] font-black text-indigo-600 shadow dark:bg-slate-800 dark:text-indigo-300"
                    >{{ i + 1 }}</span
                  >
                </span>
                <h3 class="mt-5 text-lg font-black text-slate-900 dark:text-white">{{ step.title }}</h3>
                <p class="mt-2 mb-0 text-xs leading-relaxed text-slate-500 sm:text-sm dark:text-slate-400">
                  {{ step.text }}
                </p>
              </li>
            }
          </ol>
          </div>
        </section>

        <!-- FAQ -->
        <section id="sss" class="mx-auto max-w-4xl scroll-mt-20 px-4 pb-20 sm:px-6 lg:px-8">
          <div class="mb-10 text-center">
            <span class="text-xs font-extrabold tracking-[0.16em] text-indigo-600 uppercase dark:text-indigo-400">{{
              c().faq.eyebrow
            }}</span>
            <h2 class="mt-2 text-3xl font-black tracking-tight text-slate-900 dark:text-white">{{ c().faq.title }}</h2>
          </div>

          <div class="space-y-3">
            @for (item of c().faq.items; track item.q; let first = $first) {
              <details
                class="odv-card group p-5 transition-colors open:border-indigo-200 open:shadow-md open:shadow-indigo-500/5 dark:open:border-indigo-900"
                [open]="first"
              >
                <summary
                  class="flex cursor-pointer list-none items-center justify-between gap-4 text-sm font-extrabold text-slate-900 sm:text-base dark:text-white [&::-webkit-details-marker]:hidden"
                >
                  <span class="flex items-center gap-3">
                    <span
                      class="material-symbols-rounded !text-xl text-indigo-500"
                      aria-hidden="true"
                      >help</span
                    >
                    {{ item.q }}
                  </span>
                  <span
                    class="material-symbols-rounded shrink-0 text-indigo-600 transition-transform group-open:rotate-180"
                    aria-hidden="true"
                    >expand_more</span
                  >
                </summary>
                <p class="mt-3 mb-0 ps-8 text-xs leading-relaxed text-slate-500 sm:text-sm dark:text-slate-400">
                  {{ item.a }}
                </p>
              </details>
            }
          </div>
        </section>

        <!-- CTA -->
        <section class="mx-auto max-w-[1440px] px-4 pb-16 sm:px-6 lg:px-8">
          <div
            class="relative overflow-hidden rounded-3xl bg-gradient-to-r from-indigo-600 via-violet-600 to-purple-700 p-8 text-center text-white shadow-2xl sm:p-12"
          >
            <div
              class="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_20%_20%,rgba(255,255,255,0.18),transparent_40%),radial-gradient(circle_at_80%_80%,rgba(16,185,129,0.25),transparent_45%)]"
              aria-hidden="true"
            ></div>
            <div class="relative">
              <h2 class="m-0 text-2xl font-black tracking-tight sm:text-4xl">{{ c().cta.title }}</h2>
              <p class="mx-auto mt-3 max-w-2xl text-sm text-indigo-100 sm:text-base">{{ c().cta.lead }}</p>
              <div class="mt-7 flex flex-wrap justify-center gap-3.5">
                <a
                  routerLink="/register"
                  class="inline-flex items-center gap-2 rounded-xl bg-white px-6 py-3.5 text-sm font-black text-indigo-700 shadow-lg transition-transform hover:-translate-y-0.5"
                >
                  <span class="material-symbols-rounded" aria-hidden="true">person_add</span>
                  {{ c().cta.register }}
                </a>
                <a
                  routerLink="/login"
                  class="inline-flex items-center gap-2 rounded-xl border border-white/30 bg-white/10 px-6 py-3.5 text-sm font-bold text-white backdrop-blur-xs transition-colors hover:bg-white/20"
                >
                  <span class="material-symbols-rounded" aria-hidden="true">login</span>
                  {{ c().cta.login }}
                </a>
              </div>
            </div>
          </div>
        </section>
      </main>

      <footer
        class="border-t border-slate-200/80 bg-white py-10 text-xs text-slate-500 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-400"
      >
        <div
          class="mx-auto flex max-w-[1440px] flex-wrap items-center justify-between gap-6 px-4 sm:px-6 lg:px-8"
        >
          <div>
            <div class="flex items-center gap-2.5">
              <span
                class="grid size-8 place-items-center rounded-lg bg-gradient-to-br from-indigo-500 to-purple-600 text-white"
              >
                <span class="material-symbols-rounded !text-lg" aria-hidden="true">precision_manufacturing</span>
              </span>
              <strong class="text-sm text-slate-900 dark:text-white">Odivon MachineCE</strong>
              <span>· {{ c().footer.version }} v{{ version }}</span>
            </div>
            <p class="mt-2 mb-0">{{ c().footer.tagline }}</p>
          </div>
          <div class="flex flex-wrap items-center gap-4 font-semibold">
            <a routerLink="/legal/terms" class="hover:text-indigo-600">{{ c().footer.terms }}</a>
            <a routerLink="/legal/privacy" class="hover:text-indigo-600">{{ c().footer.privacy }}</a>
            <a routerLink="/login" class="hover:text-indigo-600">{{ c().login }}</a>
            <a routerLink="/register" class="hover:text-indigo-600">{{ c().register }}</a>
          </div>
        </div>
      </footer>
    </div>
  `,
})
export class LandingPage {
  readonly auth = inject(AuthStore);
  private readonly http = inject(HttpClient);
  private readonly i18n = inject(I18nStore);
  private readonly seo = inject(SeoService);
  private readonly location = inject(Location);
  readonly version = BUILD_INFO.version;
  readonly dark = signal(localStorage.getItem('odivon:theme') === 'dark');
  readonly cycle = signal<'monthly' | 'yearly'>('yearly');
  readonly plans = signal<readonly PublicPlan[]>(DEFAULT_PLANS);

  readonly languages = LANGUAGES.filter((option) => isLandingLang(option.code));
  readonly lang = computed<LandingLang>(() => landingLangFor(this.i18n.currentLang()));
  readonly c = computed(() => LANDING_COPY[this.lang()]);

  readonly activeToggle =
    'bg-white text-indigo-600 shadow-xs dark:bg-slate-700 dark:text-indigo-300';
  readonly idleToggle = 'text-slate-600 hover:text-slate-900 dark:text-slate-300 dark:hover:text-white';

  readonly navLinks = computed(() => {
    const nav = this.c().nav;
    return [
      { href: '#moduller', label: nav.modules },
      { href: '#risk-matrisi', label: nav.matrix },
      { href: '#paketler', label: nav.pricing },
      { href: '#nasil-calisir', label: nav.how },
      { href: '#sss', label: nav.faq },
    ];
  });

  readonly highlights = computed(() =>
    this.c().highlights.map((item, i) => ({ ...item, ...HIGHLIGHT_ICONS[i] })),
  );
  readonly modules = computed(() =>
    this.c().modules.items.map((item, i) => ({ ...item, icon: MODULE_ICONS[i] ?? 'verified' })),
  );
  readonly steps = computed(() =>
    this.c().steps.items.map((item, i) => ({ ...item, icon: STEP_ICONS[i] ?? 'check' })),
  );
  readonly riskRows = computed(() => {
    const rows = this.c().mock.rows;
    return [
      { label: rows[0], value: 1, bar: 'w-full from-emerald-500 to-teal-400' },
      { label: rows[1], value: 0.96, bar: 'w-[96%] from-indigo-500 to-purple-500' },
      { label: rows[2], value: 0.94, bar: 'w-[94%] from-sky-400 to-indigo-500' },
    ];
  });
  readonly trustItems = computed(() => {
    const [card, cancel, secure] = this.c().pricing.trust;
    return [
      { icon: 'credit_card_off', text: card },
      { icon: 'event_available', text: cancel },
      { icon: 'lock', text: secure },
    ];
  });

  private readonly money = computed(
    () =>
      new Intl.NumberFormat(LANDING_NUMBER_LOCALE[this.lang()], {
        style: 'currency',
        currency: 'TRY',
        currencyDisplay: 'narrowSymbol',
        maximumFractionDigits: 0,
      }),
  );
  private readonly percentFormat = computed(
    () => new Intl.NumberFormat(LANDING_NUMBER_LOCALE[this.lang()], { style: 'percent', maximumFractionDigits: 0 }),
  );

  /** Largest yearly saving across plans, from the live prices (never a hard-coded claim). */
  readonly savingsLabel = computed(() => {
    const best = Math.max(
      0,
      ...this.plans().map((p) => (p.monthly && p.yearly ? 1 - p.yearly / (p.monthly * 12) : 0)),
    );
    return best >= 0.05 ? this.c().pricing.save.replace('{pct}', this.percent(best)) : '';
  });

  readonly planCards = computed(() => {
    const copy = this.c().pricing;
    const yearly = this.cycle() === 'yearly';
    const list = this.plans();
    return list.map((plan, idx) => {
      const known = copy.plans[plan.id as PlanKey];
      const amount = yearly ? plan.yearly : plan.monthly;
      const hasPrice = typeof amount === 'number' && amount > 0;
      return {
        id: plan.id,
        featured: plan.id === 'pro' || (!list.some((p) => p.id === 'pro') && idx === 1),
        name: known?.name ?? plan.name,
        text: known?.text ?? '',
        features: known?.features ?? [],
        hasPrice,
        price: hasPrice ? this.money().format(amount) : copy.onRequest,
        period: yearly ? copy.perYear : copy.perMonth,
        equivalent:
          yearly && hasPrice
            ? copy.monthlyEquivalent.replace('{price}', this.money().format(Math.round(amount / 12)))
            : '',
      };
    });
  });

  constructor() {
    document.documentElement.classList.toggle('dark', this.dark());
    this.pickInitialLanguage();

    effect(() => {
      const lang = this.lang();
      const copy = this.c();
      this.seo.setLocalized({
        path: '/',
        lang,
        ogLocale: OG_LOCALE[lang],
        title: copy.seo.title,
        description: copy.seo.description,
        canonical: landingUrl(lang),
        alternates: [
          ...LANDING_LANGS.map((code) => ({ hreflang: code, href: landingUrl(code) })),
          { hreflang: 'x-default', href: landingUrl('tr') },
        ],
      });
      this.seo.setJsonLd('ld-faq', {
        '@context': 'https://schema.org',
        '@type': 'FAQPage',
        inLanguage: lang,
        url: landingUrl(lang),
        mainEntity: copy.faq.items.map((item) => ({
          '@type': 'Question',
          name: item.q,
          acceptedAnswer: { '@type': 'Answer', text: item.a },
        })),
      });
    });

    inject(DestroyRef).onDestroy(() => {
      this.seo.removeJsonLd('ld-faq');
      this.seo.setLocalized(null);
    });
    void this.loadLivePricing();
  }

  chooseLanguage(code: string): void {
    if (!isLandingLang(code)) return;
    this.i18n.setLanguage(code);
    this.location.replaceState('/', code === 'tr' ? '' : `lang=${code}`, this.location.getState());
  }

  percent(value: number): string {
    return this.percentFormat().format(value);
  }

  async loadLivePricing(): Promise<void> {
    try {
      const res = await firstValueFrom(
        this.http.get<PublicPricingResponse>(`${environment.apiBaseUrl}/public/saas-pricing?product=machine-ce`),
      );
      const list = res.data?.plans ?? res.plans;
      if (Array.isArray(list) && list.length > 0) {
        this.plans.set(list.filter((p) => p && typeof p.id === 'string'));
      }
    } catch {
      // Keep DEFAULT_PLANS
    }
  }

  toggleTheme(): void {
    this.dark.update((v) => !v);
    document.documentElement.classList.toggle('dark', this.dark());
    localStorage.setItem('odivon:theme', this.dark() ? 'dark' : 'light');
  }

  /** `?lang=` wins (shared links, hreflang), then a stored choice, then the browser language. */
  private pickInitialLanguage(): void {
    const fromUrl = new URLSearchParams(window.location.search).get('lang');
    if (isLandingLang(fromUrl)) {
      if (fromUrl !== this.i18n.currentLang()) this.i18n.setLanguage(fromUrl, false);
      return;
    }
    if (this.i18n.hasStoredPreference()) return;
    const detected = landingLangFromLocale(navigator.language);
    if (detected && detected !== this.i18n.currentLang()) this.i18n.setLanguage(detected, false);
  }
}
