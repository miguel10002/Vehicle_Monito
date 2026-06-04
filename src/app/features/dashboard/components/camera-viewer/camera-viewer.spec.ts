import { ComponentFixture, TestBed } from '@angular/core/testing';

import { CameraViewer } from './camera-viewer';

describe('CameraViewer', () => {
  let component: CameraViewer;
  let fixture: ComponentFixture<CameraViewer>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [CameraViewer],
    }).compileComponents();

    fixture = TestBed.createComponent(CameraViewer);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
