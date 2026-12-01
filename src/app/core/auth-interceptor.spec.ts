import { HttpClient, provideHttpClient, withInterceptors } from '@angular/common/http';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { API_URL } from './api';
import { authInterceptor } from './auth-interceptor';
import { erroInterceptor } from './erro-interceptor';

describe('authInterceptor', () => {
  let http: HttpClient;
  let controller: HttpTestingController;

  beforeEach(() => {
    localStorage.clear();
    TestBed.configureTestingModule({
      providers: [
        provideRouter([]),
        provideHttpClient(withInterceptors([authInterceptor])),
        provideHttpClientTesting()
      ]
    });
    http = TestBed.inject(HttpClient);
    controller = TestBed.inject(HttpTestingController);
  });

  afterEach(() => {
    controller.verify();
    localStorage.clear();
  });

  it('manda o token para a nossa API', () => {
    localStorage.setItem('token', 'abc');
    http.get(`${API_URL}/auth/me`).subscribe();

    const req = controller.expectOne(`${API_URL}/auth/me`);
    expect(req.request.headers.get('Authorization')).toBe('Bearer abc');
    req.flush({});
  });

  it('nunca manda o token para outro site (ViaCEP)', () => {
    localStorage.setItem('token', 'abc');
    http.get('https://viacep.com.br/ws/40140110/json/').subscribe();

    const req = controller.expectOne('https://viacep.com.br/ws/40140110/json/');
    expect(req.request.headers.has('Authorization')).toBe(false);
    req.flush({});
  });

  it('sem token, não põe header nenhum', () => {
    http.get(`${API_URL}/auth/me`).subscribe();

    const req = controller.expectOne(`${API_URL}/auth/me`);
    expect(req.request.headers.has('Authorization')).toBe(false);
    req.flush({});
  });
});

describe('erroInterceptor', () => {
  let http: HttpClient;
  let controller: HttpTestingController;

  beforeEach(() => {
    localStorage.clear();
    TestBed.configureTestingModule({
      providers: [
        provideRouter([{ path: 'entrar', children: [] }]),
        provideHttpClient(withInterceptors([authInterceptor, erroInterceptor])),
        provideHttpClientTesting()
      ]
    });
    http = TestBed.inject(HttpClient);
    controller = TestBed.inject(HttpTestingController);
  });

  afterEach(() => {
    controller.verify();
    localStorage.clear();
  });

  it('401 apaga o token e devolve o erro para a tela', () => {
    localStorage.setItem('token', 'inventado');
    let status = 0;
    http.get(`${API_URL}/auth/me`).subscribe({ error: e => (status = e.status) });

    controller.expectOne(`${API_URL}/auth/me`).flush({}, { status: 401, statusText: 'Unauthorized' });

    expect(localStorage.getItem('token')).toBeNull();
    expect(status).toBe(401);
  });

  it('400 (senha errada) não apaga o token', () => {
    localStorage.setItem('token', 'valido');
    http.post(`${API_URL}/auth/login`, {}).subscribe({ error: () => {} });

    controller.expectOne(`${API_URL}/auth/login`).flush({}, { status: 400, statusText: 'Bad Request' });

    expect(localStorage.getItem('token')).toBe('valido');
  });
});
