import { provideHttpClient } from '@angular/common/http';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import { TestBed } from '@angular/core/testing';
import { provideRouter, Router } from '@angular/router';
import { environment } from '../../../environments/environment';
import { AuthStore } from '../../core/auth/auth-store';
import { OnboardingPage } from './onboarding-page';

describe('OnboardingPage', () => {
  it('completes without a phone number and goes to the overview', async () => {
    let refreshed = false;
    await TestBed.configureTestingModule({
      imports: [OnboardingPage],
      providers: [
        provideHttpClient(),
        provideHttpClientTesting(),
        provideRouter([]),
        {
          provide: AuthStore,
          useValue: {
            session: () => ({ name: 'Doğan', email: 'dogan@odivon.com', tenantName: 'Odivon' }),
            refreshProfile: async () => {
              refreshed = true;
              return null;
            },
          },
        },
      ],
    }).compileComponents();
    const http = TestBed.inject(HttpTestingController);
    const router = TestBed.inject(Router);
    const navigate = vi.spyOn(router, 'navigateByUrl').mockResolvedValue(true);
    const fixture = TestBed.createComponent(OnboardingPage);
    const page = fixture.componentInstance;
    page.model.update((m) => ({ ...m, productionSite: 'Gebze Fabrika' }));
    fixture.detectChanges();

    page.complete(new Event('submit'));
    await new Promise((r) => setTimeout(r));
    const req = http.expectOne(`${environment.apiBaseUrl}/machine-ce/onboarding/complete`);
    expect(req.request.body).not.toHaveProperty('regulatoryContactPhone');
    expect(req.request.body).not.toHaveProperty('taxNumber');
    expect(req.request.body).not.toHaveProperty('targetMarketsText');
    expect(req.request.body.targetMarkets).toEqual(['TR', 'EU']);
    req.flush({ data: { onboardingCompleted: true } });
    await new Promise((r) => setTimeout(r));
    expect(refreshed).toBe(true);
    expect(navigate).toHaveBeenCalledWith('/overview', { replaceUrl: true });
    http.verify();
  });
});
