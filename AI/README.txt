AI 로컬 학습 노트

작성일: 2026-11-19 (Asia/Seoul)
저장 위치: Study/AI공부/AI
시작 페이지: index.html
현재 문서:
- glossary.html / 프로그래머를 위한 AI 용어 30 / 핵심 30개 + 접어서 보는 보충 13개 / 2026-11-23 수정
- prompting-guide.html / 더 좋은 AI 대화를 위한 프롬프트 / 공식 자료·개발자 예시·요청문 재작성·한글 스킬 튜닝 / 2026-11-23 수정
- reasoning-effort.html / Codex 모델과 추론 설정 · Astra·Sol / GPT-6.2 모델 비교와 UE 작업별 추천 조합 / 2026-11-26 수정
- skill-design-spec.html / AI 스킬 설계 · SPEC부터 테스트까지 / Uber 사례와 UE 코인 보상 검증 예시 / 2026-12-01 작성
- resource-tools-2026-11-20.html / 리소스 제작 AI 서비스 가이드 / 2026-11-20 조사
기준: 이 대화에서 정리한 일반적인 자기회귀형 텍스트 LLM의 개념과 보충 용어

사용 방법
1. index.html을 Chrome 또는 Edge에서 엽니다. 별도의 설치나 서버는 필요하지 않습니다.
2. 시작 페이지를 즐겨찾기에 등록하면 나중에 쉽게 꺼내 볼 수 있습니다.
3. 목록에서 문서를 선택하고, 본문 상단 검색으로 한글·영문 용어를 찾습니다.
4. Enter는 첫 검색 결과 이동, Escape는 검색 결과 닫기입니다.
5. 화면 테마 버튼으로 밝은 화면과 어두운 화면을 전환합니다.
6. 인쇄 버튼에서 인쇄하거나 PDF로 저장합니다. 접힌 질문의 답변도 인쇄에 포함됩니다.

파일 구성
- index.html: 문서 목록과 검색을 제공하는 시작 페이지
- glossary.html: 한 줄 뜻과 개발 포인트로 정리한 용어 30개, CLI·GUI를 포함한 보충 용어 13개, 짧은 동작 흐름
- prompting-guide.html: 프롬프트 작성법, ssm-prompt 요약·사용법·한글 스킬 튜닝, 공식 자료·개발자 예시
- reasoning-effort.html: GPT-6.2 Astra·Sol 비교, Extra High·Max·Ultra의 차이, UE 작업별 모델·추론 조합과 복사용 요청문
- skill-design-spec.html: SPEC 명세 양식, SKILL.md 작성 체크리스트, 실패 대응, 평가·팀 운영과 UE 적용 예시
- ssm-prompt/SKILL.md: 직접 읽고 튜닝할 수 있는 한국어 개인 스킬
- ssm-prompt/SKILL.en.md: 번역 전 Prompt Redrafter 영문 원본 보관본
- resource-tools-2026-11-20.html: 이미지·3D·영상·사운드 제작 서비스 비교와 확인한 출처
- assets/catalog.js: 시작 페이지에 표시되는 문서 목록과 검색어
- assets/study.css: 공통 화면 디자인, 작은 화면과 인쇄용 스타일
- assets/glossary.css: 용어집 표와 작은 화면의 세로 읽기 스타일
- assets/prompting.css: 프롬프트 가이드의 자료 카드와 예시 블록 스타일
- assets/study.js: 검색, 테마, 목차, 인쇄 동작

본문 편집
1. glossary.html을 VS Code 등 텍스트 편집기로 엽니다.
2. 찾기 기능으로 용어 제목이나 해당 항목의 id를 찾습니다.
3. 제목, 설명, 예시, 주의점을 수정합니다.
4. UTF-8 with BOM으로 저장하고 브라우저를 새로고침합니다.
5. 항목을 추가하거나 삭제하면 표시된 용어 개수도 맞춰 수정합니다.

용어 추가
- 기존 <tr class="glossary-entry" ...>부터 대응하는 </tr>까지 복사합니다.
- id를 문서 안에서 겹치지 않는 영문 이름으로 지정합니다.
- 용어 제목의 링크 href="#..."를 새 id와 맞춥니다. 핵심 30개와 보충 용어의 개수를 구분해 갱신합니다.
- data-title에 검색 결과용 제목, data-keywords에 한글·영문 별칭을 넣습니다.
- data-search 속성이 있는 항목의 제목·검색어·본문은 검색 대상에 자동 포함됩니다.
- 접힌 보충 용어도 검색되며, 검색 결과나 항목 링크로 이동하면 해당 부분이 펼쳐집니다.

새 문서 추가
- 같은 디자인을 쓰려면 glossary.html을 새 이름으로 복사한 뒤 본문과 목차를 수정합니다.
- assets/catalog.js의 배열에 새 문서의 제목, 경로, 설명, 검색어, 챕터를 추가합니다.
- 새 문서는 목록에 자동 탐색되지 않으며 catalog.js에 등록해야 합니다.
- 문서 안의 id와 목차·챕터의 링크가 일치하는지 확인합니다.

보관 방식
- 본문은 HTML에 직접 저장되며 브라우저 저장소에만 들어 있는 내용은 없습니다.
- 브라우저에서 읽는 화면과 텍스트 편집기로 수정하는 원본은 같은 HTML 파일입니다.
- 검색과 화면 테마, 그림은 로컬 파일만 사용합니다. CDN, 원격 폰트, 외부 API가 필요하지 않습니다.
- 외부 공식 문서, 서비스 사이트, 유튜브 영상을 열 때는 인터넷 연결이 필요합니다.
- 서비스 버전과 순위는 문서에 적힌 조사일의 기록입니다. 새 조사 결과는 확인 날짜를 갱신하거나 별도 날짜의 문서로 보관합니다.
- 테마 선택은 브라우저 저장소가 허용되면 보존되며, 차단되어도 현재 화면의 전환은 가능합니다.
- 공부 노트 홈과 분야 간 이동을 함께 쓰려면 Study/AI공부 폴더 전체를 유지합니다. 개인 설정은 저장소의 Setting/MD에서 따로 관리합니다.
- 모든 텍스트 파일은 UTF-8 with BOM을 사용합니다.

개인 스킬 사용
- 개인 설치 경로는 %USERPROFILE%\.agents\skills\ssm-prompt\SKILL.md입니다. SSM 저장소의 복원용 사본은 Setting/MD/Skills/User/ssm-prompt에 있습니다.
- 실제 사용할 규칙을 튜닝하려면 위 설치본을 편집합니다. 이 폴더의 ssm-prompt는 별도 보관본으로 자동 동기화되지 않습니다.
- Codex 로더가 BOM이 있는 SKILL.md를 거부하므로 개인 설치본은 UTF-8 without BOM을 사용합니다. 이 공부 폴더의 텍스트 파일은 UTF-8 with BOM을 유지합니다.
- $ssm-prompt 다음에 다듬을 초안을 적어 호출합니다. 새 스킬이 목록에 보이지 않으면 Codex를 다시 시작합니다.
- 복원 후 Codex의 스킬 목록에서 ssm-prompt가 활성화되어 있는지 확인합니다.
