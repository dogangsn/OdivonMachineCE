import { Component, inject, signal } from '@angular/core';
import { Router, RouterLink } from '@angular/router';
import { AuthStore } from '../../core/auth/auth-store';
import { PasswordLinks, passwordErrorStatus } from '../../core/auth/password-links';

/** Opened by the password links in our e-mails: `/sifre-belirle?kod=…`. */
@Component({
  selector: 'app-set-password-page',
  imports: [RouterLink],
  template: `
    <main class="grid min-h-screen place-items-center bg-[#f8fafc] p-5 dark:bg-[#0b1120]">
      <section class="odv-card w-full max-w-md p-8 sm:p-10" aria-labelledby="password-title">
        @switch (state()) {
          @case ('loading') {
            <p class="mb-6 text-xs sm:text-sm leading-6 text-slate-500" role="status">
              Bağlantınız kontrol ediliyor…
            </p>
          }
          @case ('form') {
            <span
              class="grid size-14 place-items-center rounded-2xl bg-indigo-50 text-indigo-600 dark:bg-indigo-950/70 dark:text-indigo-400"
              ><span class="material-symbols-rounded !text-3xl" aria-hidden="true">key</span></span
            >
            <h1
              id="password-title"
              class="mb-2 mt-5 text-2xl sm:text-3xl font-black text-slate-900 dark:text-white"
            >
              @if (purpose() === 'setup') {
                Şifrenizi belirleyin
              } @else {
                Yeni şifrenizi belirleyin
              }
            </h1>
            <p class="mb-6 text-xs sm:text-sm leading-6 text-slate-500">
              @if (purpose() === 'setup') {
                Hesabınızı kullanmaya başlamak için bir şifre belirleyin.
              } @else {
                Yeni şifrenizi yazın, kaldığınız yerden devam edin.
              }
            </p>
            <form class="space-y-4" (submit)="save($event)" novalidate>
              <div>
                <label
                  class="mb-1.5 block text-xs font-bold uppercase tracking-wider text-slate-600 dark:text-slate-300"
                  for="account"
                  >Hesabınız</label
                >
                <input
                  id="account"
                  class="odv-input opacity-70"
                  type="email"
                  autocomplete="username"
                  readonly
                  [value]="email()"
                />
              </div>
              <div>
                <label
                  class="mb-1.5 block text-xs font-bold uppercase tracking-wider text-slate-600 dark:text-slate-300"
                  for="new-password"
                  >Yeni şifre</label
                >
                <div class="relative">
                  <input
                    #field
                    id="new-password"
                    class="odv-input pe-12"
                    [type]="visible() ? 'text' : 'password'"
                    autocomplete="new-password"
                    maxlength="128"
                    aria-describedby="password-hint"
                    [attr.aria-invalid]="tooShort() ? 'true' : null"
                    [value]="password()"
                    (input)="password.set(field.value)"
                  />
                  <button
                    type="button"
                    class="odv-icon-btn absolute end-1 top-1/2 -translate-y-1/2"
                    [attr.aria-label]="visible() ? 'Şifreyi gizle' : 'Şifreyi göster'"
                    [attr.aria-pressed]="visible()"
                    (click)="visible.set(!visible())"
                  >
                    <span class="material-symbols-rounded !text-[20px]" aria-hidden="true">{{
                      visible() ? 'visibility_off' : 'visibility'
                    }}</span>
                  </button>
                </div>
                <p
                  id="password-hint"
                  class="mt-1.5 text-xs text-slate-500 dark:text-slate-400"
                  [class.text-rose-600]="tooShort()"
                >
                  En az 8 karakter kullanın.
                </p>
              </div>
              @if (error()) {
                <div
                  role="alert"
                  class="rounded-xl bg-rose-50 p-3 text-xs font-semibold text-rose-700"
                >
                  {{ error() }}
                </div>
              }
              <button
                class="odv-btn-primary w-full justify-center"
                type="submit"
                [disabled]="busy()"
              >
                {{ busy() ? 'Kaydediliyor…' : 'Kaydet ve giriş yap' }}
              </button>
              @if (purpose() === 'reset') {
                <p class="mt-1.5 text-xs text-slate-500 dark:text-slate-400">
                  Bu e-postayla girdiğiniz diğer Odivon ürünlerinde de yeni şifreniz geçerli olur.
                </p>
              }
            </form>
          }
          @case ('invalid') {
            <span
              class="grid size-14 place-items-center rounded-2xl bg-indigo-50 text-indigo-600 dark:bg-indigo-950/70 dark:text-indigo-400"
              ><span class="material-symbols-rounded !text-3xl" aria-hidden="true"
                >link_off</span
              ></span
            >
            <div role="alert">
              <h1
                id="password-title"
                class="mb-2 mt-5 text-2xl sm:text-3xl font-black text-slate-900 dark:text-white"
              >
                Bu bağlantı artık geçerli değil
              </h1>
              <p class="mb-6 text-xs sm:text-sm leading-6 text-slate-500">
                Süresi dolmuş veya daha önce kullanılmış. Şifrenizi zaten belirlediyseniz giriş
                yapabilirsiniz.
              </p>
            </div>
            <a class="odv-btn-primary w-full justify-center" routerLink="/forgot-password"
              >Yeni bağlantı iste</a
            >
            <a
              class="mt-4 block text-center text-xs sm:text-sm font-bold text-indigo-600 dark:text-indigo-400"
              routerLink="/login"
              >Giriş yap</a
            >
          }
          @case ('failed') {
            <span
              class="grid size-14 place-items-center rounded-2xl bg-indigo-50 text-indigo-600 dark:bg-indigo-950/70 dark:text-indigo-400"
              ><span class="material-symbols-rounded !text-3xl" aria-hidden="true"
                >wifi_off</span
              ></span
            >
            <div role="alert">
              <h1
                id="password-title"
                class="mb-2 mt-5 text-2xl sm:text-3xl font-black text-slate-900 dark:text-white"
              >
                Bağlantı kontrol edilemedi
              </h1>
              <p class="mb-6 text-xs sm:text-sm leading-6 text-slate-500">
                İnternet bağlantınızı kontrol edip tekrar deneyin.
              </p>
            </div>
            <button class="odv-btn-primary w-full justify-center" type="button" (click)="load()">
              Tekrar dene
            </button>
          }
          @case ('done') {
            <span
              class="grid size-14 place-items-center rounded-2xl bg-indigo-50 text-indigo-600 dark:bg-indigo-950/70 dark:text-indigo-400"
              ><span class="material-symbols-rounded !text-3xl" aria-hidden="true"
                >check_circle</span
              ></span
            >
            <div role="status">
              <h1
                id="password-title"
                class="mb-2 mt-5 text-2xl sm:text-3xl font-black text-slate-900 dark:text-white"
              >
                Şifreniz hazır
              </h1>
              <p class="mb-6 text-xs sm:text-sm leading-6 text-slate-500">
                Yeni şifrenizle giriş yapabilirsiniz.
              </p>
            </div>
            <a class="odv-btn-primary w-full justify-center" routerLink="/login">Giriş yap</a>
          }
        }
      </section>
    </main>
  `,
})
export class SetPasswordPage {
  private readonly links = inject(PasswordLinks);
  private readonly auth = inject(AuthStore);
  private readonly router = inject(Router);

  readonly state = signal<'loading' | 'form' | 'invalid' | 'failed' | 'done'>('loading');
  readonly purpose = signal<'setup' | 'reset'>('reset');
  readonly email = signal('');
  readonly password = signal('');
  readonly visible = signal(false);
  readonly busy = signal(false);
  readonly tooShort = signal(false);
  readonly error = signal('');

  constructor() {
    void this.load();
  }

  async load(): Promise<void> {
    const code = this.links.code();
    if (!code) {
      this.state.set('invalid');
      return;
    }
    this.state.set('loading');
    try {
      const link = await this.links.check(code);
      if (!link.valid) {
        this.reject();
        return;
      }
      this.purpose.set(link.purpose);
      this.email.set(link.email);
      this.state.set('form');
    } catch {
      this.state.set('failed');
    }
  }

  async save(event: Event): Promise<void> {
    event.preventDefault();
    if (this.busy()) return;
    const password = this.password();
    this.error.set('');
    this.tooShort.set(password.length < 8);
    if (this.tooShort()) return;

    this.busy.set(true);
    try {
      const { email } = await this.links.complete(this.links.code(), password);
      this.links.forget();
      await this.enter(email, password);
    } catch (error) {
      const status = passwordErrorStatus(error);
      if (status === 410) this.reject();
      else
        this.error.set(
          status === 429
            ? 'Çok fazla deneme yapıldı. Biraz sonra tekrar deneyin.'
            : 'Şifre kaydedilemedi. Bağlantınızı kontrol edip tekrar deneyin.',
        );
    } finally {
      this.busy.set(false);
    }
  }

  private reject(): void {
    this.links.forget();
    this.state.set('invalid');
  }

  /** The password is saved by now: a failed sign-in must not look like a failed save. */
  private async enter(email: string, password: string): Promise<void> {
    try {
      await this.auth.signIn(email, password);
      await this.router.navigateByUrl('/overview', { replaceUrl: true });
    } catch {
      this.state.set('done');
    }
  }
}
