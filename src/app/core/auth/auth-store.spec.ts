import { TestBed } from '@angular/core/testing';
import { AuthStore } from './auth-store';
import { FirebaseIdentity } from './firebase-identity';
import { IdentityApi } from './identity-api';

describe('AuthStore session cache', () => {
  const profile = (emailVerified: boolean, onboardingCompleted: boolean) => ({
    uid: 'u-1',
    email: 'yeni@odivon.com',
    displayName: 'Yeni Kullanıcı',
    tenantId: 'ten-1',
    tenant: { name: 'Yeni AŞ', subscriptionEndsAt: null, inGrace: false },
    emailVerified,
    role: 'owner',
    membershipStatus: 'trial',
    trialEndsAt: null,
    onboardingCompleted,
  });
  let current = profile(false, false);
  const user = { displayName: 'Yeni Kullanıcı', email: 'yeni@odivon.com' };

  beforeEach(() => {
    localStorage.clear();
    current = profile(false, false);
    TestBed.configureTestingModule({
      providers: [
        {
          provide: FirebaseIdentity,
          useValue: {
            initialize: async () => undefined,
            user: () => user,
            refreshUser: async () => user,
            logout: async () => undefined,
          },
        },
        { provide: IdentityApi, useValue: { me: async () => current } },
      ],
    });
  });

  it('serves refreshed verification and onboarding state to guards without a reload', async () => {
    const store = TestBed.inject(AuthStore);
    expect((await store.ensureSession())?.emailVerified).toBe(false);

    current = profile(true, false);
    expect(await store.refreshVerification()).toBe(true);
    expect((await store.ensureSession())?.emailVerified).toBe(true);

    current = profile(true, true);
    await store.refreshProfile();
    expect((await store.ensureSession())?.onboardingCompleted).toBe(true);

    store.logout();
    expect(await store.ensureSession()).toBeNull();
  });
});
