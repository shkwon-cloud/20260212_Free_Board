# PRD (Product Requirements Document): OpenBoard

## 1. 프로젝트 개요
*   **프로젝트명**: OpenBoard
*   **목적**: 복잡한 가입 절차 없이 누구나 자유롭게 의견을 나누는 텍스트 기반 커뮤니티
*   **핵심 컨셉**: “Minimal & Fast” – 가벼운 텍스트 소통에 최적화

## 2. 기술 스택 (Tech Stack)
*   **Frontend**: React (Vite), Tailwind CSS (UI), React Query (데이터 페칭)
*   **Backend**: FastAPI, SQLAlchemy (ORM), Pydantic (데이터 검증)
*   **Database**: MySQL (AWS RDS 또는 로컬 MySQL)
*   **API 스타일**: RESTful API

## 3. 기능 요구사항 (Functional Requirements)

### 3.1 게시글 관리 (Post Management)
*   **목록 조회**: 최신순 정렬, 페이지네이션(한 페이지당 15개 내외).
*   **글쓰기**: 제목, 작성자(닉네임), 본문, 비밀번호(수정/삭제용) 입력.
*   **상세 보기**: 게시글 내용 출력 및 조회수 실시간 업데이트.
*   **수정/삭제**: 작성 시 입력한 비밀번호가 일치할 때만 권한 부여 (JWT 없이 세션 또는 단순 비교 방식).

### 3.2 댓글 시스템 (Comment System)
*   **댓글 작성**: 게시글 상세 페이지 하단에서 닉네임, 내용, 비밀번호 입력 후 작성.
*   **댓글 삭제**: 작성 시 설정한 비밀번호 확인 후 삭제 가능.

### 3.3 검색 및 필터 (Search & Filter)
*   **검색**: 제목 또는 내용에 특정 키워드가 포함된 글 필터링.

## 4. 데이터베이스 설계 (ER Diagram)

| 테이블명 | 컬럼명 | 데이터 타입 | 제약 조건 | 설명 |
| :--- | :--- | :--- | :--- | :--- |
| **posts** | id | INT | PK, Auto Increment | 게시글 고유 번호 |
| | title | VARCHAR(255) | NOT NULL | 게시글 제목 |
| | content | TEXT | NOT NULL | 게시글 본문 (Markdown 지원 가능) |
| | author | VARCHAR(50) | NOT NULL | 작성자 닉네임 |
| | password | VARCHAR(255) | NOT NULL | 수정/삭제를 위한 암호화된 비번 |
| | view_count | INT | DEFAULT 0 | 게시글 조회수 |
| | created_at | TIMESTAMP | DEFAULT CURRENT_TIMESTAMP | 작성 시간 |
| **comments** | id | INT | PK, Auto Increment | 댓글 고유 번호 |
| | post_id | INT | FK (posts.id) | 소속된 게시글 번호 |
| | author | VARCHAR(50) | NOT NULL | 댓글 작성자 |
| | content | TEXT | NOT NULL | 댓글 내용 |
| | password | VARCHAR(255) | NOT NULL | 삭제용 비번 |
| | created_at | TIMESTAMP | DEFAULT CURRENT_TIMESTAMP | 작성 시간 |

## 5. 핵심 API 명세 (API Endpoints)

| Method | Endpoint | Description |
| :--- | :--- | :--- |
| GET | `/api/v1/posts` | 게시글 목록 조회 (page, search 파라미터 가능) |
| POST | `/api/v1/posts` | 게시글 생성 (Body: title, content, author, password) |
| GET | `/api/v1/posts/{id}` | 특정 게시글 상세 조회 및 조회수 증가 |
| PATCH | `/api/v1/posts/{id}` | 게시글 수정 (Body: title, content, password 확인) |
| DELETE | `/api/v1/posts/{id}` | 게시글 삭제 (Body: password 확인) |
| POST | `/api/v1/posts/{id}/comments` | 댓글 작성 |
| DELETE | `/api/v1/comments/{id}` | 댓글 삭제 |

## 6. 사용자 흐름 (User Flow)
1.  **메인 접속**: 게시글 목록 확인 및 검색.
2.  **글쓰기 클릭**: 로그인 없이 닉네임과 비밀번호를 설정하고 글 작성.
3.  **상세 확인**: 본문 읽기 및 댓글 달기.
4.  **관리**: 본인이 쓴 글/댓글의 삭제 아이콘 클릭 시 비밀번호 입력 창 노출 -> 일치 시 즉시 처리.

## 7. 비기능적 요구사항 (Non-Functional Requirements)
*   **보안**:
    *   비밀번호는 반드시 단방향 해시(bcrypt 등)로 암호화하여 DB 저장.
    *   SQL Injection 방지를 위해 SQLAlchemy의 파라미터 바인딩 사용.
*   **UI/UX**:
    *   Tailwind CSS를 활용하여 모바일에서도 깨지지 않는 **Responsive Design** 구현.
    *   현대적이고 깔끔한 화이트/다크 모드 디자인 지향.
*   **성능**:
    *   React Query를 통한 효율적인 데이터 캐싱 및 로딩 상태 관리.
