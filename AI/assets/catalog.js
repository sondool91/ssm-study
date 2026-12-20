window.AI_STUDY_CATALOG = [
  {
    title: "용어집 · 프로그래머를 위한 AI 용어 30",
    path: "glossary.html",
    category: "LLM BASICS",
    date: "2026-11-23",
    label: "핵심 30개 + 보충 13개",
    description: "30개 용어를 개발 예시와 함께 정리했습니다. RAG 실습에서 검색한 문서 버전에 따라 답변의 근거가 어떻게 달라지는지 비교해 보세요.",
    keywords: "AI 인공지능 ML 머신러닝 DL 딥러닝 생성형 LLM 용어집 프로그래머 개발자 모델 model parameter weight 파라미터 가중치 training pretraining 학습 사전학습 finetuning fine-tuning 미세조정 token tokenizer 토큰 토큰화 embedding 임베딩 prompt 프롬프트 엔지니어링 system 시스템 persona 페르소나 챗봇 context 컨텍스트 문맥 context window transformer 트랜스포머 attention 어텐션 inference reasoning 추론 autoregressive 자기회귀 hallucination 환각 편향 bias alignment 정렬 guardrails 가드레일 deepfake 딥페이크 multimodal 멀티모달 agent 에이전트 RAG 검색 증강 생성 오픈소스 open weights AI 리터러시 학교용 AI 기본법 생성물 표시 워터마크 vibe coding 바이브코딩 DB 데이터베이스 메모리 memory CLI Command-Line Interface 명령줄 GUI Graphical User Interface 터미널 셸 Codex 코덱스 Fork",
    chapters: [
      { title: "기본 개념", hash: "basics" },
      { title: "학습과 모델", hash: "training" },
      { title: "프롬프트", hash: "input" },
      { title: "에이전트·RAG", hash: "generation" },
      { title: "개발자 보충", hash: "supplement" },
      { title: "CLI·GUI", hash: "cli" },
      { title: "동작 흐름", hash: "flows" },
      { title: "RAG 실습", hash: "rag-lab" }
    ]
  },
  {
    title: "프롬프트 · 더 좋은 AI 대화 만들기",
    path: "prompting-guide.html",
    category: "PROMPTING & CONVERSATION",
    date: "2026-11-23",
    label: "추천 자료 + 요청문 다듬기·개발자 예시",
    description: "목표·상황·제약·완료 기준으로 요청을 구체화하는 방법. 공식 자료와 개발자 예시, 개인 스킬 ssm-prompt의 요약·사용법·한글 튜닝을 정리했습니다.",
    keywords: "프레임 분석 stat unit 50.34 실습 프롬프트 prompt prompting 엔지니어링 명령 질문 대화 컨텍스트 context 피드백 후속 요청 유튜브 YouTube 영상 문서 Google OpenAI ChatGPT Anthropic Claude 클로드 Gemini GitHub Copilot VS Code 개발자 프로그래머 학습 공부 디버깅 debugging 버그 코드 리뷰 review diff 템플릿 예시 ssm-prompt ssm prompt-redrafter redraft rewrite 리드래프터 리드래프팅 개선 재작성 스킬 skill 한글 번역 튜닝 설치 사용 호출",
    chapters: [
      { title: "핵심 작성법", hash: "start" },
      { title: "요청문 다듬기", hash: "redrafting" },
      { title: "ssm-prompt 사용법", hash: "skill-usage" },
      { title: "추천 문서", hash: "documents" },
      { title: "추천 영상", hash: "videos" },
      { title: "개발자 예시", hash: "templates" },
      { title: "후속 대화", hash: "followup" },
      { title: "프레임 분석 연습", hash: "practice" }
    ]
  },
  {
    title: "Codex 모델과 추론 설정 · Astra·Sol",
    path: "reasoning-effort.html",
    category: "CODEX / REASONING",
    date: "2026-11-26",
    label: "GPT-6.2 모델 비교 + UE 작업별 추천 조합",
    description: "2026년 11월의 모델·추론 설정을 기록했습니다. 같은 저장 로그를 읽고 쓴 두 답변을 비교해 증거가 충분한지 판단해 봅니다.",
    keywords: "Codex GPT GPT-6.2 gpt-6.2-astra gpt-6.2-sol Astra 아스트라 Sol 솔 Light Low Medium High Extra High ExtraHigh xhigh Max Ultra reasoning effort 추론 강도 설정 모델 조합 컨텍스트 크레딧 Unreal 언리얼 UE GAS Local Predicted 발사체 표적 코인 보상 저장 복원 회귀 테스트 SampleGame PIE 서브에이전트 subagent",
    chapters: [
      { title: "Astra와 Sol 비교", hash: "models" },
      { title: "UE 작업별 추천", hash: "ue-combinations" },
      { title: "추론 강도 비교", hash: "compare" },
      { title: "Extra High", hash: "extra-high" },
      { title: "Max", hash: "max" },
      { title: "Ultra", hash: "ultra" },
      { title: "선택 기준", hash: "choose" },
      { title: "로그 답변 비교", hash: "evidence" }
    ]
  },
  {
    title: "AI 스킬 설계 · SPEC부터 테스트까지",
    path: "skill-design-spec.html",
    category: "AGENT SKILLS",
    date: "2026-12-01",
    label: "SPEC 양식 · 실패 대응표 · 평가",
    description: "Uber 사례를 바탕으로 스킬의 명세와 실행 절차를 나누고, 오류 복구와 평가로 개선하는 방법을 정리했습니다. UE 코인 보상 회귀 검사 예시를 담았습니다.",
    keywords: "Uber 우버 Notion AI SPEC SPEC.md SKILL.md 스킬 설계 명세 체크리스트 린터 실패와 해결책 오류 복구 eval evals 평가 ablation 테스트 회귀 UE Unreal SampleGame 코인 보상 토큰 비용 CI 팀 공유",
    chapters: [
      { title: "폴더 구성", hash: "structure" },
      { title: "SPEC 양식", hash: "spec" },
      { title: "작성 체크리스트", hash: "checklist" },
      { title: "실패 대응", hash: "recovery" },
      { title: "평가", hash: "evals" },
      { title: "팀 운영", hash: "operation" },
      { title: "UE 예시", hash: "ue-example" },
      { title: "중복 지급 판정", hash: "reward-check" }
    ]
  },
  {
    title: "리소스 제작 AI 서비스 가이드",
    path: "resource-tools-2026-11-20.html",
    category: "CREATIVE AI TOOLS",
    date: "2026-11-20",
    label: "이미지 · 3D · 영상 · 사운드",
    description: "이미지·3D·영상·사운드 제작 도구를 2026년 11월 기준으로 정리했습니다. 상자 정면도로 폭과 높이, 비율을 검수하는 방법도 연습합니다.",
    keywords: "AI 서비스 툴 도구 추천 이미지 image 3D 모델링 modeling 영상 video 사운드 sound 음악 music BGM 음성 voice 효과음 SFX OpenAI ChatGPT GPT Image 2.6 Gemini Nano Banana Midjourney Meshy Tripo Hyper3D Rodin Seedance Dreamina Wan Kling Runway Flow Veo ElevenLabs Suno Stable Audio 최근 트렌드 리소스 에셋 asset",
    chapters: [
      { title: "이미지", hash: "images" },
      { title: "3D 모델링", hash: "models" },
      { title: "영상", hash: "video" },
      { title: "사운드", hash: "audio" },
      { title: "추천 제작 흐름", hash: "workflow" },
      { title: "3D 소품 검수", hash: "asset-check" }
    ]
  }
];
