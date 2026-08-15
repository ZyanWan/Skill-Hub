# Angular 测试示例

> **说明**：本文件中的示例为教学目的编写的简化示例，用于演示测试模式。
> 真实项目案例请参考 [real-world-examples.md](./real-world-examples.md)

---

## ⚠️ AI使用注意

使用这些示例作为参考时，AI必须注意：

1. **验证API存在性**：确保使用的API在当前版本的Angular Testing中存在
2. **适配项目结构**：根据实际项目调整模块导入和依赖注入
3. **检查Angular版本**：Angular 17+ standalone组件与模块组件的测试方式不同

---

## 示例 3.1：基础组件测试

**输入代码：**
```typescript
import { Component, Input, Output, EventEmitter } from '@angular/core';

@Component({
  selector: 'app-user-card',
  template: `
    <div class="user-card">
      <h2>{{ user?.name }}</h2>
      <p>{{ user?.email }}</p>
      <button (click)="onEdit.emit(user.id)">编辑</button>
    </div>
  `
})
export class UserCardComponent {
  @Input() user: { id: number; name: string; email: string } | null = null;
  @Output() onEdit = new EventEmitter<number>();
}
```

**输出测试：**
```typescript
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { UserCardComponent } from './user-card.component';

describe('UserCardComponent', () => {
  let component: UserCardComponent;
  let fixture: ComponentFixture<UserCardComponent>;

  const mockUser = { id: 1, name: '张三', email: 'test@example.com' };

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [UserCardComponent]
    }).compileComponents();

    fixture = TestBed.createComponent(UserCardComponent);
    component = fixture.componentInstance;
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should render user info', () => {
    component.user = mockUser;
    fixture.detectChanges();

    const compiled = fixture.nativeElement as HTMLElement;
    expect(compiled.querySelector('h2')?.textContent).toContain('张三');
    expect(compiled.querySelector('p')?.textContent).toContain('test@example.com');
  });

  it('should emit onEdit when button clicked', () => {
    component.user = mockUser;
    spyOn(component.onEdit, 'emit');
    fixture.detectChanges();

    fixture.nativeElement.querySelector('button').click();
    expect(component.onEdit.emit).toHaveBeenCalledWith(1);
  });

  it('should handle null user', () => {
    component.user = null;
    fixture.detectChanges();

    const compiled = fixture.nativeElement as HTMLElement;
    expect(compiled.querySelector('h2')?.textContent).toBe('');
  });
});
```

---

## 示例 3.2：表单组件测试

**输入代码：**
```typescript
import { Component } from '@angular/core';
import { FormBuilder, FormGroup, Validators, ReactiveFormsModule } from '@angular/forms';

@Component({
  selector: 'app-login-form',
  template: `
    <form [formGroup]="form" (ngSubmit)="onSubmit()">
      <input formControlName="username" data-testid="username" />
      <div *ngIf="form.get('username')?.errors?.['required']" data-testid="username-error">
        用户名不能为空
      </div>
      <button type="submit" [disabled]="form.invalid">登录</button>
    </form>
  `,
  imports: [ReactiveFormsModule]
})
export class LoginFormComponent {
  form: FormGroup;

  constructor(private fb: FormBuilder) {
    this.form = this.fb.group({
      username: ['', Validators.required]
    });
  }

  @Output() onLogin = new EventEmitter<any>();

  onSubmit() {
    if (this.form.valid) {
      this.onLogin.emit(this.form.value);
    }
  }
}
```

**输出测试：**
```typescript
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { ReactiveFormsModule } from '@angular/forms';
import { LoginFormComponent } from './login-form.component';

describe('LoginFormComponent', () => {
  let component: LoginFormComponent;
  let fixture: ComponentFixture<LoginFormComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [LoginFormComponent],
      imports: [ReactiveFormsModule]
    }).compileComponents();

    fixture = TestBed.createComponent(LoginFormComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create form with username control', () => {
    expect(component.form).toBeDefined();
    expect(component.form.get('username')).toBeDefined();
  });

  it('should show error when submitting empty username', () => {
    component.form.get('username')?.setValue('');
    fixture.detectChanges();

    fixture.nativeElement.querySelector('button').click();
    fixture.detectChanges();

    const errorElement = fixture.nativeElement.querySelector('[data-testid="username-error"]');
    expect(errorElement).toBeTruthy();
  });

  it('should emit onLogin when form is valid', () => {
    spyOn(component.onLogin, 'emit');
    component.form.get('username')?.setValue('testuser');
    fixture.detectChanges();

    fixture.nativeElement.querySelector('button').click();

    expect(component.onLogin.emit).toHaveBeenCalledWith({ username: 'testuser' });
  });
});
```

---

## 示例 3.3：服务依赖测试

**输入代码：**
```typescript
import { Component, OnInit } from '@angular/core';
import { UserService } from './user.service';

@Component({
  selector: 'app-user-list',
  template: `
    <div *ngIf="loading" data-testid="loading">加载中...</div>
    <div *ngFor="let user of users" data-testid="user">{{ user.name }}</div>
  `
})
export class UserListComponent implements OnInit {
  users: User[] = [];
  loading = true;
  error: string | null = null;

  constructor(private userService: UserService) {}

  ngOnInit() {
    this.userService.getUsers()
      .subscribe({
        next: (users) => {
          this.users = users;
          this.loading = false;
        },
        error: (err) => {
          this.error = err.message;
          this.loading = false;
        }
      });
  }
}
```

**输出测试：**
```typescript
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { of, throwError } from 'rxjs';
import { UserListComponent } from './user-list.component';
import { UserService } from './user.service';

describe('UserListComponent', () => {
  let component: UserListComponent;
  let fixture: ComponentFixture<UserListComponent>;
  let userService: jasmine.SpyObj<UserService>;

  const mockUsers = [
    { id: 1, name: '张三' },
    { id: 2, name: '李四' }
  ];

  beforeEach(async () => {
    const spy = jasmine.createSpyObj('UserService', ['getUsers']);

    await TestBed.configureTestingModule({
      declarations: [UserListComponent],
      providers: [{ provide: UserService, useValue: spy }]
    }).compileComponents();

    userService = TestBed.inject(UserService) as jasmine.SpyObj<UserService>;
    fixture = TestBed.createComponent(UserListComponent);
    component = fixture.componentInstance;
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should load users on init', () => {
    userService.getUsers.and.returnValue(of(mockUsers));
    fixture.detectChanges();

    expect(component.users).toEqual(mockUsers);
    expect(component.loading).toBeFalse();
  });

  it('should handle error', () => {
    userService.getUsers.and.returnValue(throwError(() => new Error('加载失败')));
    fixture.detectChanges();

    expect(component.error).toBe('加载失败');
    expect(component.loading).toBeFalse();
  });
});
```

---

## 示例 3.4：HTTP 拦截器测试

**输入代码：**
```typescript
import { Injectable } from '@angular/core';
import { HttpInterceptor, HttpRequest, HttpHandler } from '@angular/common/http';

@Injectable()
export class AuthInterceptor implements HttpInterceptor {
  intercept(req: HttpRequest<any>, next: HttpHandler) {
    const token = localStorage.getItem('token');
    const authReq = token
      ? req.clone({ setHeaders: { Authorization: `Bearer ${token}` } })
      : req;
    return next.handle(authReq);
  }
}
```

**输出测试：**
```typescript
import { TestBed } from '@angular/core/testing';
import { HttpRequest, HttpHandler, HttpEvent, HTTP_INTERCEPTORS } from '@angular/common/http';
import { AuthInterceptor } from './auth.interceptor';
import { of } from 'rxjs';

describe('AuthInterceptor', () => {
  let interceptor: AuthInterceptor;

  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [
        AuthInterceptor,
        { provide: HTTP_INTERCEPTORS, useExisting: AuthInterceptor, multi: true }
      ]
    });
    interceptor = TestBed.inject(AuthInterceptor);
  });

  it('should add authorization header when token exists', () => {
    spyOn(localStorage, 'getItem').and.returnValue('test-token');

    const req = new HttpRequest('GET', '/api/users');
    const handler: HttpHandler = {
      handle: (req: HttpRequest<any>) => of({} as HttpEvent<any>)
    };

    spyOn(handler, 'handle').and.callThrough();
    interceptor.intercept(req, handler);

    expect(handler.handle).toHaveBeenCalled();
    const capturedReq = (handler.handle as jasmine.Spy)..calls.argsFor(0)[0];
    expect(capturedReq.headers.get('Authorization')).toBe('Bearer test-token');
  });

  it('should not add header when no token', () => {
    spyOn(localStorage, 'getItem').and.returnValue(null);

    const req = new HttpRequest('GET', '/api/users');
    const handler: HttpHandler = {
      handle: (req: HttpRequest<any>) => of({} as HttpEvent<any>)
    };

    spyOn(handler, 'handle').and.callThrough();
    interceptor.intercept(req, handler);

    expect(handler.handle).toHaveBeenCalled();
  });
});
```
