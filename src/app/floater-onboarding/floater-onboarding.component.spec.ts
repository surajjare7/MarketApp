import { ComponentFixture, TestBed } from '@angular/core/testing';

import { FloaterOnboardingComponent } from './floater-onboarding.component';

describe('FloaterOnboardingComponent', () => {
  let component: FloaterOnboardingComponent;
  let fixture: ComponentFixture<FloaterOnboardingComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [FloaterOnboardingComponent]
    })
    .compileComponents();
    
    fixture = TestBed.createComponent(FloaterOnboardingComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
