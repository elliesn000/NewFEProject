import { ComponentFixture, TestBed } from '@angular/core/testing';
import { EditArticlePage } from './edit-article-page';

describe('PageEditArticle', () => {
  let component: EditArticlePage;
  let fixture: ComponentFixture<EditArticlePage>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [EditArticlePage],
    }).compileComponents();

    fixture = TestBed.createComponent(EditArticlePage);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
