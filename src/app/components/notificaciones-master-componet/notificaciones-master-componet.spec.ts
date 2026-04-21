import { ComponentFixture, TestBed } from '@angular/core/testing';

import { NotificacionesMasterComponet } from './notificaciones-master-componet';

describe('NotificacionesMasterComponet', () => {
  let component: NotificacionesMasterComponet;
  let fixture: ComponentFixture<NotificacionesMasterComponet>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [NotificacionesMasterComponet]
    })
    .compileComponents();

    fixture = TestBed.createComponent(NotificacionesMasterComponet);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
