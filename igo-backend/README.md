# IGO 웹사이트 리뉴얼 - Spring Boot 백엔드

테이블설계서 + 메뉴구조도 + API 검토표를 기준으로 작성한 Spring Boot 3.3 / Java 17 프로젝트입니다.
"회사 소개 사이트 규모에 맞게 단순하게" 라는 방향에 맞춰 다음과 같이 의도적으로 단순화했습니다.

- **인증**: JWT 없이 세션 기반. `AuthController`가 로그인 성공 시 `HttpSession`에 관리자ID를 저장하고,
  `AdminSessionInterceptor`가 `/api/admin/**` 요청마다 세션 존재만 확인합니다.
- **게시판**: 공지사항/보도자료/자료실은 테이블(BOARD)도, API도 하나로 통합(`boardCode` path variable로 구분).
- **채용공고 STATUS**: DB에 저장하지 않고 `Recruit.computeStatus()`에서 조회 시점마다 END_DATE 기준으로 계산합니다 (배치 불필요).
- **다건 삭제**: 모든 관리자 목록 API에 `DELETE` (body: `{ids:[...]}`) 를 공용 `BulkDeleteRequest`로 제공합니다.
- **파일 저장**: S3 등 외부 스토리지 없이 로컬(또는 마운트 볼륨) 디스크에 저장합니다.

## 실행 방법

```bash
./mvnw spring-boot:run   # 기본 프로필(local) = 인메모리 H2, 별도 DB 설치 없이 바로 구동
```

배포 시에는 `SPRING_PROFILES_ACTIVE=prod` + `DB_HOST/DB_NAME/DB_USERNAME/DB_PASSWORD` 환경변수로 MySQL 연결.

## ⚠️ 빌드 검증 관련 안내

이 작업환경은 Maven Central(`repo.maven.apache.org`)에 접근할 수 없어 `mvn compile`을 직접 실행해
검증하지 못했습니다. 대신 아래 두 가지를 기계적으로 검증했습니다.

1. 전체 76개 `.java` 파일의 `package` 선언과 실제 디렉토리 경로 일치 여부
2. 전체 파일의 중괄호(`{`/`}`) 짝 개수 일치 여부

두 검증 모두 통과했지만, 오타나 시그니처 불일치 같은 컴파일 에러는 **로컬에서 `mvn compile` 한 번은
꼭 실행해서 확인**해주세요. (십중팔구 바로 빌드되겠지만, "검증 없이 그냥 믿어라"라고 말씀드리진 않겠습니다.)

## 패키지 구조

```
com.igo.web
├── IgoWebApplication.java
├── config/          SecurityConfig, WebMvcConfig, AdminSessionInterceptor, JpaAuditingConfig
├── common/          ApiResponse, BusinessException, GlobalExceptionHandler, BulkDeleteRequest, BaseTimeEntity
├── auth/            AuthController, AuthService, LoginRequest/Response, SessionKeys
└── domain/
    ├── admin/       AdminUser (관리자 계정)
    ├── board/       Board(공지/보도자료/자료실 공용) + BoardCategory(자료실 분류)
    ├── performance/ 사업실적
    ├── recruit/     채용공고 (STATUS 조회시 계산)
    ├── faq/         FAQ
    ├── history/     연혁 (관리자 화면은 팝업 모달 기준 - 상세 API 없음)
    ├── partner/     협력사 (상세 API 없음)
    ├── inquiry/     문의하기 (공개 등록 + 관리자 처리)
    └── file/        AttachFile (첨부파일 업로드/다운로드)
```

각 도메인은 `Entity → Repository → Service → Admin/Public Controller` 4단 구조를 동일하게 따릅니다.

## 아직 안 되어 있는 것 (다음 단계)

- **DB 마이그레이션 스크립트 없음** — 지금은 `ddl-auto: create-drop`(local)으로 매번 새로 만듭니다.
  운영 배포 전에 Flyway/Liquibase든 수동 DDL이든 마이그레이션 스크립트가 필요합니다.
- **관리자 계정 초기 데이터 없음** — `AdminUser`를 하나도 안 넣어놨습니다. 최초 관리자 계정을
  직접 INSERT하거나 `CommandLineRunner`로 시드 데이터를 넣어야 로그인 테스트가 가능합니다.
- **프론트(Next.js) 연동 미검증** — 이전에 만든 프론트 프로젝트(`igo-website-nextjs.zip`)의 각 컴포넌트가
  아직 이 API를 호출하도록 연결되어 있지 않습니다. `fetch`/`axios` 클라이언트 레이어를 붙이고
  CORS 오리진(`SecurityConfig`의 `allowedOriginPatterns`)을 실제 프론트 배포 주소로 맞춰야 합니다.
- **테스트 코드 없음**
- **API 문서화 없음** — springdoc-openapi 의존성을 추가하면 `/swagger-ui.html`이 바로 생기니,
  필요하시면 다음에 추가해드릴 수 있습니다.
