# hello-nest 프로젝트 분석

## 프로젝트 개요

NestJS 기반의 백엔드 API 서버 프로젝트 (스캐폴딩 단계).

## 기술 스택

- **프레임워크**: NestJS 11.0.1
- **언어**: TypeScript 5.7.3 (target: ES2023)
- **모듈 시스템**: NodeNext (nodenext moduleResolution)
- **런타임**: Node.js
- **HTTP 서버**: Express (`@nestjs/platform-express`)
- **ORM**: TypeORM 0.3.28 (설치됨, 미설정)
- **테스트**: Jest 30 + Supertest 7
- **코드 품질**: ESLint 9 + Prettier 3

## 프로젝트 구조

```
src/
├── main.ts                     # 애플리케이션 진입점 (포트: 3000)
├── app.module.ts               # 루트 모듈 (UsersModule import)
├── app.controller.ts           # 루트 컨트롤러 (GET /)
├── app.controller.spec.ts      # 컨트롤러 단위 테스트
├── app.service.ts              # 루트 서비스 ("Hello World!" 반환)
└── users/                      # Users CRUD 모듈 (nest g resource users로 생성)
    ├── users.module.ts         # Users 모듈 정의
    ├── users.controller.ts     # Users CRUD 컨트롤러 (POST/GET/PATCH/DELETE /users)
    ├── users.controller.spec.ts # 컨트롤러 단위 테스트
    ├── users.service.ts        # Users 서비스 (placeholder 문자열 반환)
    ├── users.service.spec.ts   # 서비스 단위 테스트
    ├── dto/
    │   ├── create-user.dto.ts  # 빈 클래스 (필드 정의 필요)
    │   └── update-user.dto.ts  # PartialType<CreateUserDto>
    └── entities/
        └── users.entity.ts      # 빈 Entity (필드 정의 필요)
test/
├── app.e2e-spec.ts             # E2E 테스트 (GET / → 200 "Hello World!")
└── jest-e2e.json               # E2E Jest 설정
```

## 현재 상태

### ✅ 완료
- 기본 프로젝트 스캐폴딩
- Users CRUD 모듈 구조 생성 (컨트롤러, 서비스, DTO, Entity)
- 단위/ E2E 테스트 기본 설정

### ⚠️ 미완료/설정 필요
- **TypeORM 데이터베이스 연결**: `TypeOrmModule.forRoot()` 미설정
- **User Entity 필드**: id, name, email 등 필드 정의 없음
- **UsersService 실제 구현**: 현재 placeholder 문자열만 반환
- **DTO 검증**: `class-validator` 데코레이터 미적용
- **환경 변수 설정**: `.env` 파일 미존재

## 주요 엔드포인트

| Method | Endpoint | 설명 | 상태 |
|--------|----------|------|------|
| GET | `/` | Hello World 응답 | ✅ 동작 |
| POST | `/users` | 사용자 생성 | ⚠️ placeholder |
| GET | `/users` | 전체 사용자 조회 | ⚠️ placeholder |
| GET | `/users/:id` | 단일 사용자 조회 | ⚠️ placeholder |
| PATCH | `/users/:id` | 사용자 수정 | ⚠️ placeholder |
| DELETE | `/users/:id` | 사용자 삭제 | ⚠️ placeholder |

## 주요 명령어

```bash
# 개발 서버 실행 (파일 변경 감지)
npm run start:dev

# 프로덕션 빌드
npm run build

# 프로덕션 서버 실행
npm run start:prod

# 단위 테스트
npm test

# E2E 테스트
npm run test:e2e

# 테스트 커버리지
npm run test:cov

# 코드 포맷팅
npm run format

# 린트 (자동 수정 포함)
npm run lint
```

## TypeScript 설정 특징

- `strictNullChecks`: ✅ 활성화
- `noImplicitAny`: ❌ 비활성화
- `emitDecoratorMetadata`: ✅ 활성화 (NestJS/TypeORM 필수)
- `experimentalDecorators`: ✅ 활성화

## 개발 가이드라인

- 새 모듈은 `nest generate module <이름>` 명령으로 생성
- 새 컨트롤러는 `nest generate controller <이름>` 명령으로 생성
- 새 서비스는 `nest generate service <이름>` 명령으로 생성
- 모든 비즈니스 로직은 서비스 레이어에 위치
- 컨트롤러는 HTTP 요청/응답 처리만 담당
- DTO에는 `class-validator` 데코레이터 추가 권장

## 다음 단계 제안

1. TypeORM 데이터베이스 연결 설정 (SQLite/PostgreSQL 등)
2. User Entity 필드 정의 (`@PrimaryGeneratedColumn`, `@Column` 등)
3. UsersService에 실제 데이터베이스 쿼리 구현
4. DTO에 validation 데코레이터 추가 (`@IsString`, `@IsEmail` 등)
5. `ValidationPipe` 글로벌 설정
6. 환경 변수 관리 (`@nestjs/config`)
