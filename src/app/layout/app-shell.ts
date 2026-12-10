import { Component, computed, inject, signal } from '@angular/core';
import { Router, RouterLink, RouterLinkActive, RouterOutlet } from '@angular/router';
import { AuthStore } from '../core/auth/auth-store';
import { I18nStore, SupportedLang, TranslatePipe } from '../core/i18n/i18n';
import { VersionStore } from '../core/version/version-store';
import { PRODUCT_NAVIGATION } from '../domain/domain-navigation';
import { PRODUCT } from '../domain/product-manifest';

const NAV_KEY_MAP: Record<string, string> = {
  machines: 'nav.machines',
  risks: 'nav.risks',
  standards: 'nav.standards',
  'technical-files': 'nav.technicalFiles',
  declarations: 'nav.declarations',
};

@Component({
  selector: 'app-shell',
  imports: [RouterLink, RouterLinkActive, RouterOutlet, TranslatePipe],
  template: `
    <div class="min-h-screen bg-[#f8fafc] text-slate-900 dark:bg-[#0b1120] dark:text-slate-100">
      <a
        href="#main"
        class="sr-only focus:not-sr-only focus:fixed focus:start-4 focus:top-4 focus:z-[80] odv-btn-primary"
        >İçeriğe geç</a
      >
      @if (mobileOpen()) {
        <button
          type="button"
          class="fixed inset-0 z-30 bg-slate-950/60 backdrop-blur-xs lg:hidden"
          aria-label="Menüyü kapat"
          (click)="mobileOpen.set(false)"
        ></button>
      }
      <aside
        class="fixed inset-y-0 start-0 z-40 flex w-64 flex-col border-e border-slate-200/80 bg-white transition-transform duration-200 dark:border-slate-800 dark:bg-slate-900 lg:translate-x-0"
        [class.max-lg:-translate-x-full]="!mobileOpen()"
        [class.max-lg:rtl:translate-x-full]="!mobileOpen()"
        [class.max-lg:shadow-2xl]="mobileOpen()"
      >
        <!-- Brand: same height as the top bar so both borders line up -->
        <div
          class="flex h-16 shrink-0 items-center justify-between gap-2 border-b border-slate-200/80 px-4 dark:border-slate-800"
        >
          <a
            routerLink="/overview"
            class="flex min-w-0 items-center gap-2.5 rounded-lg text-inherit no-underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-500"
          >
            <span
              class="grid size-9 shrink-0 place-items-center rounded-xl bg-gradient-to-br from-indigo-500 to-violet-600 text-white shadow-sm shadow-indigo-500/30"
            >
              <span class="material-symbols-rounded !text-[19px]">precision_manufacturing</span>
            </span>
            <span class="min-w-0 leading-tight">
              <span class="flex items-center gap-1.5">
                <strong
                  class="text-[15px] font-extrabold tracking-tight text-slate-900 dark:text-white"
                  >Odivon</strong
                >
                <span
                  class="rounded bg-indigo-600 px-1 py-px text-[9px] font-extrabold uppercase tracking-wider text-white"
                  >CE</span
                >
              </span>
              <span
                class="block truncate text-[11px] font-medium text-slate-500 dark:text-slate-400"
                >{{ product.name }}</span
              >
            </span>
          </a>
          <button
            type="button"
            class="odv-icon-btn lg:hidden"
            (click)="mobileOpen.set(false)"
            aria-label="Menüyü kapat"
          >
            <span class="material-symbols-rounded">close</span>
          </button>
        </div>

        <!-- Navigation -->
        <nav aria-label="Ana menü" class="custom-scroll flex-1 overflow-y-auto px-3 py-4">
          @for (group of menuGroups; track group.labelKey; let firstGroup = $first) {
            <div [class.mt-6]="!firstGroup">
              <span
                class="mb-1.5 block px-3 text-[10.5px] font-bold uppercase tracking-[0.12em] text-slate-400 dark:text-slate-500"
                >{{ group.labelKey | t }}</span
              >
              <ul class="m-0 list-none space-y-0.5 p-0">
                @for (item of group.items; track item.path) {
                  <li>
                    <a
                      [routerLink]="item.path"
                      routerLinkActive="is-active"
                      ariaCurrentWhenActive="page"
                      class="group relative flex h-10 items-center gap-3 rounded-lg px-3 text-[13.5px] font-semibold text-slate-600 no-underline transition-colors hover:bg-slate-100 hover:text-slate-900 focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-indigo-500 dark:text-slate-400 dark:hover:bg-slate-800/70 dark:hover:text-white [&.is-active]:bg-indigo-50 [&.is-active]:text-indigo-700 dark:[&.is-active]:bg-indigo-500/15 dark:[&.is-active]:text-indigo-200"
                      (click)="mobileOpen.set(false)"
                    >
                      <span
                        class="absolute inset-y-2 -start-3 w-1 rounded-e-full bg-indigo-600 opacity-0 transition-opacity group-[.is-active]:opacity-100 dark:bg-indigo-400"
                        aria-hidden="true"
                      ></span>
                      <span
                        class="material-symbols-rounded shrink-0 !text-[20px] text-slate-400 transition-colors group-hover:text-slate-600 group-[.is-active]:text-indigo-600 dark:text-slate-500 dark:group-hover:text-slate-300 dark:group-[.is-active]:text-indigo-300"
                        aria-hidden="true"
                        >{{ item.icon }}</span
                      >
                      <span class="truncate">{{ item.labelKey | t }}</span>
                    </a>
                  </li>
                }
              </ul>
            </div>
          }
        </nav>

        <!-- Footer: compliance strip + account -->
        <div class="shrink-0 space-y-2 border-t border-slate-200/80 p-3 dark:border-slate-800">
          <div
            class="flex items-center gap-2.5 rounded-lg bg-emerald-50/70 px-3 py-2 text-[11px] dark:bg-emerald-500/10"
            [title]="'shell.auditReady' | t"
          >
            <span
              class="material-symbols-rounded !text-[18px] text-emerald-600 dark:text-emerald-400"
              >verified_user</span
            >
            <span class="min-w-0 flex-1 leading-tight">
              <strong class="block truncate font-bold text-emerald-800 dark:text-emerald-300">{{
                'shell.auditReady' | t
              }}</strong>
              <span class="block truncate text-emerald-700/70 dark:text-emerald-400/70"
                >2006/42/EC · 2023/1230</span
              >
            </span>
            <span
              class="text-[10px] font-semibold tabular-nums text-emerald-700/60 dark:text-emerald-400/60"
              >v{{ version.current.version }}</span
            >
          </div>

          <div class="flex items-center gap-2.5 rounded-lg px-2 py-1.5">
            <span
              class="grid size-9 shrink-0 place-items-center rounded-full bg-gradient-to-br from-indigo-500 to-violet-600 text-xs font-bold text-white"
              aria-hidden="true"
              >{{ initials() }}</span
            >
            <div class="min-w-0 flex-1 leading-tight">
              <strong class="block truncate text-[13px] font-bold text-slate-900 dark:text-white">{{
                auth.session()?.name || 'Yetkili Kullanıcı'
              }}</strong>
              <span class="block truncate text-[11px] text-slate-500 dark:text-slate-400"
                >{{ roleLabel() }} · {{ auth.session()?.tenantName || auth.session()?.email }}</span
              >
            </div>
            <button
              type="button"
              class="odv-icon-btn odv-icon-btn-danger shrink-0"
              [attr.aria-label]="'shell.logout' | t"
              [title]="'shell.logout' | t"
              (click)="logout()"
            >
              <span class="material-symbols-rounded directional-icon !text-[20px]">logout</span>
            </button>
          </div>
        </div>
      </aside>

      <!-- Main Viewport -->
      <div class="flex min-h-screen min-w-0 flex-col lg:ms-64">
        <header
          class="sticky top-0 z-20 flex h-16 items-center justify-between border-b border-slate-200/80 bg-white/85 px-4 backdrop-blur-md dark:border-slate-800/80 dark:bg-slate-900/85 sm:px-6 lg:px-8"
        >
          <div class="flex min-w-0 items-center gap-3">
            <button
              class="odv-icon-btn shrink-0 lg:hidden"
              type="button"
              (click)="mobileOpen.set(true)"
              aria-label="Menüyü aç"
            >
              <span class="material-symbols-rounded">menu</span>
            </button>
            <div class="min-w-0">
              <div class="flex items-center gap-2">
                <strong class="truncate text-sm font-extrabold text-slate-900 dark:text-white">{{
                  product.name
                }}</strong>
                <span
                  class="hidden sm:inline-flex items-center gap-1.5 rounded-full bg-emerald-50 px-2.5 py-0.5 text-[10px] font-bold text-emerald-700 border border-emerald-200 dark:bg-emerald-950/60 dark:text-emerald-300 dark:border-emerald-800/50"
                >
                  <span class="size-1.5 rounded-full bg-emerald-500 animate-pulse"></span>
                  {{ 'shell.liveSync' | t }}
                </span>
              </div>
              <span
                class="hidden text-[11px] font-medium text-slate-500 dark:text-slate-400 sm:block"
                >{{ 'shell.subtitle' | t }}</span
              >
            </div>
          </div>

          <div class="flex shrink-0 items-center gap-2">
            <label class="sr-only" for="language">Dil</label>
            <select
              id="language"
              class="odv-input !w-auto max-w-32 !py-2 !ps-3 !pe-8 !text-xs !font-bold cursor-pointer sm:max-w-none"
              [value]="i18n.currentLang()"
              (change)="setLanguage($any($event.target).value)"
            >
              @for (language of i18n.options; track language.code) {
                <option [value]="language.code">
                  {{ language.flag }} {{ language.nativeName }}
                </option>
              }
            </select>
            <button
              type="button"
              class="odv-icon-btn border border-slate-200/80 dark:border-slate-700/80"
              (click)="toggleTheme()"
              [attr.aria-label]="dark() ? 'Açık temaya geç' : 'Koyu temaya geç'"
            >
              <span class="material-symbols-rounded">{{
                dark() ? 'light_mode' : 'dark_mode'
              }}</span>
            </button>
          </div>
        </header>

        <main id="main" class="w-full min-w-0 max-w-[1920px] flex-1 p-4 sm:p-6 lg:p-8">
          <router-outlet />
        </main>
      </div>
    </div>
  `,
})
export class AppShell {
  readonly product = PRODUCT;
  readonly auth = inject(AuthStore);
  readonly i18n = inject(I18nStore);
  readonly version = inject(VersionStore);
  readonly mobileOpen = signal(false);
  readonly dark = signal(localStorage.getItem('odivon:theme') === 'dark');

  readonly initials = computed(() => {
    const name = this.auth.session()?.name || this.auth.session()?.email || 'OD';
    const parts = name.trim().split(/\s+/);
    if (parts.length >= 2) {
      return (parts[0][0] + parts[parts.length - 1][0]).toUpperCase();
    }
    return name.slice(0, 2).toUpperCase();
  });

  readonly roleLabel = computed(() => {
    const role = this.auth.session()?.role;
    return role === 'owner' ? 'Kurucu' : role === 'admin' ? 'Yönetici' : 'Uzman';
  });

  readonly menuGroups = [
    {
      labelKey: 'shell.operations',
      items: [
        { path: '/overview', icon: 'space_dashboard', labelKey: 'nav.overview' },
        ...PRODUCT_NAVIGATION.map((item) => ({
          path: `/${item.path}`,
          icon: item.icon,
          labelKey: NAV_KEY_MAP[item.key] ?? item.label,
        })),
      ],
    },
    {
      labelKey: 'shell.governance',
      items: [
        { path: '/activity', icon: 'history', labelKey: 'nav.activity' },
        { path: '/billing', icon: 'credit_card', labelKey: 'nav.billing' },
        { path: '/settings', icon: 'tune', labelKey: 'nav.settings' },
      ],
    },
  ];

  private readonly router = inject(Router);
  constructor() {
    document.documentElement.classList.toggle('dark', this.dark());
    this.i18n.setLanguage(this.i18n.currentLang());
  }
  setLanguage(value: string): void {
    this.i18n.setLanguage(value as SupportedLang);
  }
  toggleTheme(): void {
    this.dark.update((v) => !v);
    document.documentElement.classList.toggle('dark', this.dark());
    localStorage.setItem('odivon:theme', this.dark() ? 'dark' : 'light');
  }
  logout(): void {
    this.auth.logout();
    void this.router.navigateByUrl('/login');
  }
}
