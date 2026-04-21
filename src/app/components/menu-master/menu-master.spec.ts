import { ComponentFixture, TestBed } from '@angular/core/testing';

import { MenuMasterComponent } from './menu-master.component';

describe('MenuMasterComponent', () => {
  let component: MenuMaster;
  let fixture: ComponentFixture<MenuMaster>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [MenuMasterComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(MenuMasterComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
