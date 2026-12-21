window.UE_STUDY_CATALOG = [
  {
    title: "렌더링 실습실",
    path: "rendering-workshop.html",
    category: "RENDERING LAB",
    version: "UE 5.9 · Direct3D 12",
    date: "2026-12-16",
    description: "50.34 ms 프레임의 원인 후보를 좁히고, 두 금속 구와 그림자 캐시를 비교합니다. 렌더 스레드에서 GPU까지 명령을 따라가 보세요.",
    keywords: "렌더링 면접 실습 stat unit 50.34 지연 GPU Draws RHIT RHI Render Thread CPU EMA 프레임 제한 대기 원시값 PBR GGX ORM sRGB Roughness 거칠기 노출 Exposure Wetness 아티스트 TA VSM Shadow Depths Projection WPO 그림자 무효화 캐시 성능 A/B 중앙값 p95 실측 비교 계산기 DirectX DX12 D3D12 Vulkan OpenGL RDG PIX Frame Barrier Fence Compute Shader Dispatch numthreads Wave 그룹 스레드",
    chapters: [
      { title: "프레임 시간", hash: "timing" },
      { title: "거칠기와 노출", hash: "material" },
      { title: "그림자 캐시", hash: "shadow" },
      { title: "A/B 측정표", hash: "compare" },
      { title: "렌더 명령", hash: "commands" },
      { title: "GPU 스레드", hash: "dispatch" }
    ]
  },
  {
    title: "최적화",
    path: "optimization.html",
    category: "PERFORMANCE",
    version: "UE 5.9",
    date: "2026-12-18",
    updatedAt: "2026-12-18T16:40:30+09:00",
    description: "게임 스레드와 렌더 스레드, GPU 시간을 나눠 병목을 찾고 두 가지 장면에서 개선 효과를 확인합니다.",
    keywords: "성능 최적화 performance optimization 병목 프레임 비용 stat unit",
    chapters: [],
    children: [
      {
        title: "최적화-캐릭터",
        path: "optimization-character.html",
        category: "CHARACTER OPTIMIZATION",
        version: "UE 5.9.0",
        date: "2026-12-18",
        updatedAt: "2026-12-18T16:16:43+09:00",
        updatedChapter: "characters",
        updateSummary: "근접 2명과 원거리 28명의 애니메이션 작업을 나누는 예시에 Epic 애니메이션 최적화 원문을 연결했습니다.",
        description: "몽타주와 시퀀스 플레이어의 실행 스레드를 비교합니다. 병사 30명의 포즈 공유, 플레이어 장비 병합과 몬스터 120마리의 원거리 표시·근접 전투 전환을 실습합니다.",
        keywords: "Epic 공식 문서 Animation Optimization 캐릭터 최적화 애니메이션 애님 몽타주 몽타쥬 시퀀스 시퀸스 스레드 쓰레드 멀티스레드 병렬 워커 게임 스레드 Anim AnimInstance AnimSequence AnimMontage Montage MontageAdvance MontageUpdateWeight PlaySlotAnimationAsDynamicMontage Sequence Player Slot Animation Blueprint AnimBP AnimGraph Game Thread Worker Thread Thread Safe Update NativeThreadSafeUpdateAnimation Property Access Fast Path NeedsImmediateUpdate ParallelAnimUpdate ParallelAnimEvaluation BlockOnParallelEvaluationTask Root Motion CMC 분기점 Branching Point Notify Visibility Based Anim Tick Option URO Update Rate Optimizations Animation Budget Allocator ABA IK LOD Leader Pose Animation Sharing 군중 렌더링 Mass Characters Mass Representation UInstancedSkinnedMeshComponent Instanced Skinned Mesh 인스턴싱 스킨드 메시 대규모 NPC 드로우 콜 Significance Manager 중요도 관리자 시그니피컨스 매니저 60Hz FPS 주사율 포즈 공유 걷기 발 타이밍 발걸음 발 디딤 시점 애니메이션 공유 애님 셰어링 쉐어링 Num Randomized Instances PermutationTimeOffset MMORPG MMO RPG 온라인 게임 공성전 마을 광장 몬스터 3종 4종 5종 3~5종 120마리 사냥터 Pawn 폰 Mass Character Component ACharacter UMassCharacterComponent AI 서버 비용 근거리 전투 전환 교체 복귀 어그로 원거리 마법사 늑대 로딩 지연 피격 시전 공격 예고 선택적 복제 예산 서버 AI MassEntity Iris MassCharacterGrid Simulation LOD 서버 AI Pawn 없이 추격 순찰 귀환 위협도 Threat Table MassCrowd Server Representation LOD Mass Agent UMassAgentComponent Puppet MassAgentComponent MassCharacterComponent 엔티티 중복 생성 A와 B 클라이언트 연결 복제 관전자 Mass Replication 외부 Actor bForceActorRepresentationForExternalActors 이동 StateTree Behavior Tree Blackboard 행동 트리 블랙보드 AIController SignificanceCalculator NetID DumpState 런타임 병합 장비 조합 복장 메쉬 합치기 메시 머지 Skeletal Mesh Merge Meshes FSkeletalMeshMerge MeshSectionMappings 렌더 섹션 머티리얼 재질 텍스처 텍스쳐 아틀라스 Texture Atlas Mutable Draw Call 캐시 상의 바지 몸통 소매 팔꿈치 다중 본 스킨 웨이트 Skin Weight 스키닝 리더 포즈 Leader Pose Component 의상 옷 MetaHuman Crowd 메타휴먼 군중 Animation Sequence List 장비 염색 투구 헬멧 방어구 파츠 메쉬 플레이어 커스터마이징 Per Instance Custom Data PerInstanceCustomData3Vector SetInstanceBoneAttachment SetCustomData 염색 마스크 Dye Mask 병사 30명 28명 근접전 공유 트랙 개별 트랙 GPU Instancing Hardware Instancing 하드웨어 인스턴싱 Draw Call Batching 드로우콜 배칭 Dynamic Instancing DrawIndexedInstanced 애니메이션 인덱스 AnimationIndex Transform Provider Optimize for Instancing SetInstanceAnimationIndex stat AnimSequenceTransformProvider Active Tracks stat RHI 히스테리시스 Hysteresis LODToFrameSkipMap stat anim Unreal Insights Animation Insights",
        chapters: [
          { title: "한 프레임 추적", hash: "threads" },
          { title: "몽타주와 시퀀스", hash: "playback" },
          { title: "병렬 처리 조건", hash: "parallel" },
          { title: "거리와 중요도", hash: "characters" },
          { title: "병사 30명 · Mass Characters와 인스턴싱", hash: "crowd" },
          { title: "URO와 ABA 설정", hash: "crowd-rates" },
          { title: "중요도 관리", hash: "significance" },
          { title: "60Hz와 60FPS", hash: "animation-hz" },
          { title: "병사 30명의 발은 함께 움직일까?", hash: "pose-sharing" },
          { title: "MMORPG 병사 30명 · 포즈 공유와 인스턴싱", hash: "mmorpg" },
          { title: "GPU 인스턴싱과 배칭", hash: "gpu-instancing" },
          { title: "공유 트랙 3개 설정", hash: "shared-tracks" },
          { title: "플레이어 28명의 염색과 장비 · GPU 인스턴싱", hash: "gear-instancing" },
          { title: "몸통·상의·바지의 포즈와 스키닝", hash: "outfit-pose" },
          { title: "장비 조합과 Skeletal Mesh Merge · Draw Call 비교", hash: "mesh-merge" },
          { title: "공성전·마을 사례와 측정", hash: "mmorpg-cases" },
          { title: "몬스터 3~5종 · 사냥터 실습", hash: "monster-field" },
          { title: "근접 전투 전환과 복귀", hash: "combat-handoff" },
          { title: "Mass Characters 적용과 검증", hash: "monster-check" },
          { title: "서버의 MassEntity · AI와 어그로", hash: "server-entity" },
          { title: "A와 B의 복제 비교 · 엔티티 중복", hash: "mass-observers" },
          { title: "화면 밖과 서버", hash: "visibility" },
          { title: "병사 30명 실험", hash: "measure" },
          { title: "5.9 엔진 소스", hash: "sources" }
        ]
      },
      {
        title: "최적화-월드",
        path: "optimization-world.html",
        category: "WORLD OPTIMIZATION",
        version: "UE 5.9.0",
        date: "2026-12-18",
        updatedAt: "2026-12-18T17:11:25+09:00",
        updatedChapter: "mmo-actors",
        updateSummary: "Foliage와 Landscape Grass의 차이를 보고, 소나무 042만 벌목 액터로 바꾼 뒤 멀리 있는 B에게 그루터기가 보이는 조건을 실습합니다.",
        description: "숲의 나무 1,000그루를 ISM·HISM·Nanite로 비교합니다. MMORPG 실습 12개에서 벌목, 고속 이동, 대도시 입장과 공성전의 병목을 그림과 함께 살펴봅니다.",
        keywords: "월드 최적화 배경 최적화 World Optimization MMORPG 숲길 성벽 공성전 야시장 대도시 탈것 포털 Instanced Actors InstancedActors Mass Entity Foliage와 Grass 차이 폴리지 잔디 Landscape Grass Output Spawn Instanced Actors Interop 하이드레이션 Hydration MaxActorDistance 나무 1만 그루 10000개 벌목 액터 그루터기 TreeId InstanceDeltas DestroyInstance SwitchInstanceVisualization 동기화 채집 채광 소나무 재생성 자원 ID 영구 저장 액터 전환 IA.debug.CurrentRepresentation 가시성과 컬링 Occlusion Culling Frustum Cull Distance Volume 거리 컬링 HZB Hierarchical Z-Buffer stat initviews 시야 절두체 성벽 고속 이동과 선로딩 World Partition Streaming Source Component 말 탈것 귀환석 순간이동 셀 Is Streaming Completed Loaded Activated Cell Size Loading Range 고속 이동 로딩 범위 도시 원경과 HLOD 월드 파티션 HLOD Layer 도시 원경 Merged Mesh Simplified Mesh 프록시 DumpStats DumpInputStats 건물 성탑 텍스처 스트리밍 Texture Streaming Pool Over Budget 텍스처 스트리밍 VRAM Mipmap 밉맵 간판 stat streaming Wanted Mips Required Pool r.Streaming.PoolSize 풀과 숲의 비용 Foliage Grass 나무 풀 바람 잔디 Enable Density Scaling foliage.DensityScale grass.DensityScale WPO VSM World Position Offset Disable Distance 조명과 그림자 Lighting Shadow 횃불 야시장 조명 그림자 Light Complexity 감쇠 반경 Attenuation Radius Virtual Shadow Map Cached Page 낮 밤 동적 광원 액터 갱신과 충돌 Actor Component Tick Collision Physics Query Only Interaction 트레이스 물리 충돌 상자 오버랩 이벤트 컴포넌트 비동기 로딩과 GC Async Loading Asynchronous Load RequestAsyncLoad Garbage Collection GC 가비지 컬렉션 포털 순간 멈춤 로딩 끊김 Hitch Unreal Insights 서버 월드 동기화 Network Relevancy Dormancy Replication Graph Iris 공성전 성문 상태 복제 서버 휴면 클라이언트 멀티플레이 OnRep NetTrace 사양별 품질 설정 Scalability Device Profiles DefaultDeviceProfiles.ini BaseScalability.ini 모바일 PC 사양 품질 기기 프로필 sg.FoliageQuality MMORPG 종합 실습 MMORPG 종합 실습 프레임 타임 P95 A/B 성능 측정 시나리오 고속 이동 병목 GPU Game Draw stat unit Timing Insights 숲 대도시 공성전 1000개 나무 숲 폴리지 포리지 Foliage Mode Paint Density Static Mesh Foliage PCG Static Mesh Spawner Create Points Grid Component Class Allow Descriptor Changes Get Instance Count 자동 배치 GPU 인스턴싱 인스턴스드 스태틱 메시 Instanced Static Mesh Component UInstancedStaticMeshComponent Hierarchical HISM ISM 나나이트 Nanite 클러스터 LOD 상세 수준 컬링 가림 시야 절두체 Occlusion Culling 드로 콜 드로우콜 Draw Call 인스턴스 구간 Instance Runs NaniteStats foliage.LogFoliageFrame PCG HLOD WPO VSM 그림자",
        chapters: [
          { title: "MMORPG 월드 최적화 12가지 실습", hash: "mmo-world" },
          { title: "숲 1,000그루 실습", hash: "forest" },
          { title: "ISM과 HISM의 컬링·LOD", hash: "culling" },
          { title: "구역 수와 Draw Call", hash: "forest-draws" },
          { title: "Nanite와 폴백", hash: "forest-nanite" },
          { title: "월드 구성별 선택", hash: "choice" },
          { title: "Foliage와 PCG 자동 인스턴싱", hash: "tree-placement" },
          { title: "폴리지 브러시 설정", hash: "foliage-paint" },
          { title: "PCG로 1,000그루", hash: "pcg-grid" },
          { title: "생성 결과 확인", hash: "placement-check" },
          { title: "엔진에서 검증하기", hash: "measure" },
          { title: "5.9 엔진 소스", hash: "sources" },
          { title: "01 Instanced Actors · 나무 1만 그루와 벌목", hash: "mmo-actors" },
          { title: "Foliage와 Grass 차이", hash: "tree-modes" },
          { title: "근접 전환 조건", hash: "tree-hydration" },
          { title: "042와 그루터기", hash: "tree-harvest" },
          { title: "원거리 B와 동기화", hash: "tree-sync" },
          { title: "02 가시성과 컬링", hash: "mmo-occlusion" },
          { title: "03 고속 이동과 선로딩", hash: "mmo-streaming" },
          { title: "04 도시 원경과 HLOD", hash: "mmo-hlod" },
          { title: "05 텍스처 스트리밍", hash: "mmo-textures" },
          { title: "06 풀과 숲의 비용", hash: "mmo-foliage" },
          { title: "07 조명과 그림자", hash: "mmo-lighting" },
          { title: "08 액터 갱신과 충돌", hash: "mmo-collision" },
          { title: "09 비동기 로딩과 GC", hash: "mmo-loading" },
          { title: "10 서버 월드 동기화", hash: "mmo-network" },
          { title: "11 사양별 품질 설정", hash: "mmo-quality" },
          { title: "12 MMORPG 종합 실습", hash: "mmo-route" }
        ]
      }
    ]
  },
  {
    title: "Character Movement",
    path: "character-movement-overview.html",
    category: "CHARACTER MOVEMENT",
    version: "UE 5.9",
    date: "2026-12-02",
    description: "Game Animation Sample의 Character Movement Component(CMC)와 Mover로 입력, 이동 모드, 애니메이션, 멀티플레이 예측을 공부합니다.",
    keywords: "캐릭터 이동 캐릭터 무브먼트 캐릭터 움직임",
    chapters: [],
    children: [
      {
        title: "CMC 공부",
        path: "character-movement.html",
        category: "CHARACTER MOVEMENT",
        version: "UE 5.9",
        date: "2026-11-30",
        description: "Game Animation Sample의 CMC 캐릭터로 입력·걷기부터 Motion Matching, 서버 예측·보정, 스프린트 설계까지 5단계로 공부합니다.",
        keywords: "CharacterMovementComponent Game Animation Sample GASP SandboxCharacter_CMC ACharacter Capsule MaxWalkSpeed MaxAcceleration AddMovementInput PhysWalking PhysFalling GroundFriction BrakingDecelerationWalking JumpZVelocity AirControl Motion Matching Chooser Pose Search Root Motion Offset Root Bone FSavedMove ServerMovePacked Network Smoothing GAS Sprint Mover 이동 속도 가속도 바닥 제동 점프 착지 네트워크 예측 보정 재실행 스프린트",
        chapters: [
          { title: "입력과 이동 흐름", hash: "stage-1" },
          { title: "걷기·제동·점프", hash: "stage-2" },
          { title: "애니메이션", hash: "stage-3" },
          { title: "멀티플레이", hash: "stage-4" },
          { title: "스프린트", hash: "stage-5" }
        ]
      },
      {
        title: "Mover 공부",
        path: "mover.html",
        category: "CHARACTER MOVEMENT",
        version: "UE 5.9.0 / Experimental",
        date: "2026-12-01",
        description: "CMC와 Mover의 구현을 비교하고, Game Animation Sample을 기준으로 입력, 이동 모드, 포즈 선택, 네트워크 롤백과 대시 설계를 5단계로 공부합니다.",
        keywords: "Mover 무버 UE Mover Character Mover CharacterMoverComponent UMoverComponent SandboxCharacter_Mover Game Animation Sample GASP CMC 비교 차이 Produce Input InputCmd SyncState Network Prediction ChaosMover Independent 롤백 예측 재실행 애니메이션 Motion Matching Blend Stack Layered Move 스프린트 대시 GAS Root Motion",
        chapters: [
          { title: "CMC 비교", hash: "mover-components" },
          { title: "입력", hash: "stage-1" },
          { title: "이동 모드", hash: "stage-2" },
          { title: "애니메이션", hash: "stage-3" },
          { title: "멀티플레이", hash: "stage-4" },
          { title: "스프린트·대시", hash: "stage-5" }
        ]
      }
    ]
  },
  {
    title: "게임플레이 수학 · 벡터에서 Overlap까지",
    path: "game-math.html",
    category: "GAMEPLAY MATH",
    version: "UE · 유도 발사체",
    date: "2026-12-16",
    updatedAt: "2026-12-19T17:31:14+09:00",
    updatedChapter: "practice",
    updateSummary: "확인 문제를 주제별 16문제로 늘리고, 변위와 단위 방향을 구하는 과정 및 내적·외적의 계산을 해설에 추가했습니다.",
    description: "언리얼 엔진의 캐릭터 이동과 유도 발사체를 예로 벡터, 내적과 외적, 거리 제곱, 정규화, Overlap 판정을 공부합니다.",
    keywords: "TBN tangent bitangent 비균일 스케일 법선 역전치 노멀맵 게임 수학 게임플레이 수학 기초 수학 FVector Vector 변위 거리 제곱 제곱근 피타고라스 Size SizeSquared Sqrt Dot DotProduct 내적 각도 코사인 CrossProduct cross product 외적 법선 normal surface normal 벡터 정규화 단위 벡터 GetSafeNormal 속력 속도 Velocity DeltaTime Tick 유도 발사체 Homing 충돌 Overlap Sweep 구 선분 Sphere FindOverlap HalfB Discriminant 초기 겹침 Chaos RaySphere EntryDistance 진입 거리 entry distance EntryFraction 진입 비율 entry fraction 면접 interview 가중치 상대 확률 가중치 추첨 근의 공식 이차방정식 판별식 유리화 quadratic formula discriminant rationalization 점프 jump height 포물선 중력 gravity 발사체 projectile",
    chapters: [
      { title: "위치와 변위", hash: "vectors" },
      { title: "길이와 거리 제곱", hash: "distance" },
      { title: "내적과 각도", hash: "dot-product" },
      { title: "단위 벡터와 정규화", hash: "normalize" },
      { title: "게임 상황별 함수 예시", hash: "gameplay-examples" },
      { title: "외적과 법선", hash: "cross-product" },
      { title: "TBN과 법선 변환", hash: "normal-space" },
      { title: "속도와 Tick", hash: "velocity-tick" },
      { title: "이동 경로의 Overlap", hash: "swept-overlap" },
      { title: "FindOverlap() 실행 흐름", hash: "find-overlap-implementation" },
      { title: "면접에서 설명할 때", hash: "sweep-interview" },
      { title: "확인 문제", hash: "practice" },
      { title: "참고 자료", hash: "sources" }
    ]
  },
  {
    title: "GAS 액션",
    path: "root-motion.html",
    category: "GAMEPLAY ABILITY SYSTEM",
    version: "UE 5.9.0",
    date: "2026-12-01",
    description: "몽타주의 루트 모션과 코드의 Root Motion Source로 돌진을 구현합니다. 전방 2m 이동과 Local Predicted 서버 타격 흐름을 비교합니다.",
    keywords: "Root Motion과 GAS 돌진 공격 Root Motion RootMotion Root Motion Source RootMotionSource 루트 모션 루트모션 루트 모션 소스 GAS Gameplay Ability System CMC AnimSequence Montage Root Bone AnimNotify Play Montage and Wait Apply Root Motion Move to Force ApplyRootMotionMoveToForce Local Predicted 돌진 베기 2m 200cm 전진 공격 서버 명중",
    chapters: [
      { title: "루트 모션 비교", hash: "compare" },
      { title: "몽타주 설정", hash: "montage" },
      { title: "코드로 전방 2m", hash: "root-motion-source" },
      { title: "GAS와 서버 판정", hash: "gas-network" }
    ]
  },
  {
    title: "Mass Characters 공부",
    path: "mass-characters.html",
    category: "MULTIPLAYER CHARACTERS",
    version: "UE 5.9.0 / Experimental",
    date: "2026-12-01",
    updatedAt: "2026-12-18T16:17:45+09:00",
    updatedChapter: "representation-mesh-lod",
    updateSummary: "같은 병사 메시를 실제 Pawn과 Mass 경량 인스턴스로 그리는 그림과 표현 LOD·메시 LOD 비교표를 추가했습니다.",
    description: "서버 Pawn과 경량 메시의 전환, 표현 LOD·메시 LOD, 스키닝 갱신, 클라이언트 전용 주민, Mass StateTree와 Puppet의 전투 흐름을 그림으로 공부합니다.",
    keywords: "Mass Characters MassCharacters Mass Entity CMC Character Movement Component Mover Iris 선택적 복제 Pawn 경량 메시 스킨드 메시 인스턴스 표현 LOD 메시 LOD Representation LOD Mesh LOD SK_Soldier 메시 에셋 삼각형 멀티플레이 표시 전환 보간 외형 Cosmetics Ready 중요도 근접 MassCharacterComponent InstancedSkinnedMeshComponent SkeletalMeshComponent NetID MassVisualizer AnimSequence Montage Transform Provider AnimInstance URO Update Rate Optimizations ABA Animation Budget Allocator Animation Min Screen Size Nanite 스키닝 포즈 갱신 Bind Pose 로컬 액터 Client-Only Actor 마을 주민 NPC MassSpawner DoSpawning Mass StateTree Mass Behavior MassStateTreeTrait StateTreeAIComponent Puppet SetPuppetHandle UMassAgentComponent 늑대 순찰 전투용 Character 회수",
    chapters: [
      { title: "서버와 클라이언트 구성", hash: "components" },
      { title: "CMC·Mover와 역할 비교", hash: "roles" },
      { title: "Pawn과 경량 메시 전환", hash: "handoff" },
      { title: "표현 LOD와 메시 LOD", hash: "representation-mesh-lod" },
      { title: "경량 애니메이션", hash: "animation" },
      { title: "URO·ABA와 스키닝 갱신", hash: "animation-update" },
      { title: "클라이언트 전용 주민", hash: "local-crowd" },
      { title: "Mass StateTree와 Puppet", hash: "mass-state-tree-puppet" }
    ]
  },
  {
    title: "실시간 렌더링 · Rendering",
    path: "rendering-programmer.html",
    category: "REAL-TIME RENDERING",
    version: "Unreal Engine 5.9 / Windows Direct3D 12",
    date: "2026-12-16",
    updatedAt: "2026-12-21T14:11:08+09:00",
    updatedChapter: "shadow-review",
    updateSummary: "MegaLights·루멘·나나이트의 역할과 Virtual의 가상 메모리 비유를 면접 답변으로 추가했습니다.",
    description: "클리핑, 물리 기반 렌더링, 언리얼 렌더러, 그림자 캐시, Direct3D 12와 C++, 테크니컬 아트 협업을 6단계 그림과 실습으로 공부합니다.",
    keywords: "그래픽 프로그래밍 개요 렌더 종속성 그래프 메시 그리기 파이프라인 Mesh Drawing Pipeline 상자 100개 StaticMeshActor 자동 병합 GPU 인스턴싱 GPU Instancing Dynamic Instancing ISM Instanced Static Mesh Component UInstancedStaticMeshComponent Custom Primitive Data Per Instance Custom Data MID 염색 LogDynamicInstancingStats UStaticMeshComponent FStaticMeshSceneProxy FVisibleMeshDrawCommand Draw Call 드로 콜 드로우콜 섹션 DrawIndexedInstanced ExecuteIndirect DumpStats FMeshBatch FMeshPassProcessor FMeshDrawCommand Epic 공식 문서 무게중심 좌표 보간 Barycentric 픽셀 텍셀 UV Reverse-Z 원근 나눗셈 좌표 변환 역투영 렌더링 프로그래머 준비 렌더링 그래픽스 렌더러 라이팅 그림자 shadow MegaLights 메가라이트 직접광 하드웨어 레이 트레이싱 HWRT Virtual Memory Virtual Texture SVT RVT 가상 메모리 페이지 테이블 클리핑 Clipping Clip Space 정규화 장치 좌표 Normalized Device Coordinates NDC C++ Direct3D 12 DirectX 12 D3D12 DX12 DirectX 단계별 그림 그래픽스 파이프라인 Input Assembler Output Merger Rasterizer 포워드 디퍼드 Forward Rendering Deferred Rendering Depth Prepass Early Z Forward Light Grid Shadow Mask GBufferA GBufferB GBufferC 패스별 버퍼 Velocity Buffer Separate Translucency Vulkan OpenGL Resource Barrier Transition Barrier Fence 펜스 리소스 상태 전환 Signal Wait GetCompletedValue Command Allocator MSAA 1× 2× 4× 8× 16× 1x 2x 4x 8x 16x 샘플 수 주변 픽셀 4등분 Anti Aliasing 종류 비교 AA 가성비 사용 빈도 많이 쓰는 보편적 추천 비용 성능 화질 장단점 MSAA VR SSAA Supersample FXAA Fast Approximate SMAA Subpixel Morphological TAA Temporal Anti-Aliasing DLAA Deep Learning Anti-Aliasing 안티알리아싱 안티에일리어싱 Multisample Anti-Aliasing 다중 샘플 안티앨리어싱 커버리지 ResolveSubresource RESOLVE_SOURCE RESOLVE_DEST HLSL High-Level Shader Language 고수준 셰이더 언어 DXC DXIL Wetness Roughness saturate lerp Custom Material Expression 셰이더 쉐이더 Vertex Shader Pixel Shader Geometry Shader Hull Shader Domain Shader Compute Shader Mesh Deformer Deformer Graph 메시 디포머 DG Optimus HatCompress Dispatch Write Skinned Mesh Amplification Shader Mesh Shader DXR Ray Generation Closest Hit Any Hit Miss Intersection Shader Node Shader Work Graphs PBR BRDF GGX GBuffer Geometry Buffer 렌더링 버퍼 Scene Depth SceneDepth Scene Color SceneColor DBuffer Velocity Buffer Motion Vector Custom Depth CustomDepth Custom Stencil CustomStencil 스텐실 데칼 외곽선 벽 뒤 상자 3분 실습 외곽선 예측 Impostor Baker RDG RHI Pipeline State Object PSO PSO Cache PSO Precaching 사전 컴파일 프리캐싱 Bundled PSO Cache .upipelinecache 드라이버 캐시 사용자 캐시 DXCache PSO 첫 실행 두 번째 실행 재실행 SaveUserCache Missed Too Late VSM Virtual Shadow Maps Volumetric Fog Volumetric Lighting Volumetric Cloud Volumetric Lightmap Local Fog Volume Underwater Rendering Underwater Post Process Water Body Lake Waterline Mask Near Plane Scene Depth Without Water Single Layer Water Gerstner Waves Refraction 수중 렌더링 수중 후처리 물결 수면 부분 잠김 굴절 Light Shafts Exponential Height Fog Froxel Extinction Scattering Transmittance 체적 안개 볼류메트릭 볼륨메트릭 손전등 안개 밀도 투과율 산란 가상 섀도 맵 가상 그림자 맵 Clipmap Cached Page Virtual Page Shadow Casters 그림자 페이지 캐시 무효화 카메라 접근 클립맵 페이지 재사용 물리 페이지 풀 오버플로 캐시 보관 기간 MaxPageAgeSinceLastRequest MaxPhysicalPages VRAM 비디오 메모리 MiB HZB ShadowQuality Requested rhi.DumpResourceMemory 정적 동적 깊이 합성 2층 Separate Static Caching 기존 섀도우 맵 기존 섀도 맵 VSM CSM 비교 모바일 그림자 Cascaded Shadow Maps CSM Mobile Forward Mobile Deferred Lightmass Lumen 루멘 루벤 Global Illumination GI 전역 조명 간접광 색 번짐 Screen Space Global Illumination SSGI 라이트매스 라이트맵 Surface Cache Nanite 나나이트 Cluster WPO World Position Offset SimpleGrassWind 풀 바람 원거리 변형 그림자 캐시 업스케일링 TSR TAA TAAU DLSS SR RR DLSS Super Resolution Ray Reconstruction FSR TRS Motion Vector 모션 벡터 Unreal Insights PIX TA 아티스트 성능 최적화 GPU 포트폴리오 면접 선형대수",
    chapters: [
      { title: "클립 좌표와 깊이", hash: "projection-lab" },
      { title: "렌더 종속성 그래프", hash: "rdg" },
      { title: "메시 그리기 파이프라인", hash: "mesh-drawing" },
      { title: "상자 100개 · GPU 인스턴싱과 ISM", hash: "mesh-instancing" },
      { title: "렌더링 버퍼(Rendering Buffers)", hash: "rendering-buffers" },
      { title: "벽 뒤 상자 · 3분 실습", hash: "stencil-practice" },
      { title: "가상 섀도 맵(Virtual Shadow Maps)", hash: "vsm-internals" },
      { title: "면접 · MegaLights와 Virtual", hash: "shadow-review" },
      { title: "체적 안개(Volumetric Fog)", hash: "volumetric-fog" },
      { title: "수중 렌더링 · 수면에 걸친 카메라", hash: "underwater-camera" },
      { title: "PSO와 캐시", hash: "pso" },
      { title: "DirectX 버전별 셰이더", hash: "dx-shaders" },
      { title: "HLSL · 셰이더 언어", hash: "hlsl" },
      { title: "그래픽스 파이프라인 단계별 그림", hash: "dx-pipeline-visuals" },
      { title: "픽셀과 텍셀 실습", hash: "pixel-lab" },
      { title: "포워드·디퍼드 패스와 버퍼", hash: "dx-forward-deferred-visual" },
      { title: "메시 디포머(Mesh Deformer)", hash: "mesh-deformer" },
      { title: "Resource Barrier와 Fence", hash: "dx12-barrier-fence" },
      { title: "MSAA 샘플 수 비교", hash: "dx12-msaa" },
      { title: "안티앨리어싱 종류", hash: "anti-aliasing-methods" },
      { title: "AA 가성비 비교", hash: "aa-value" }
    ],
    children: [
      {
        title: "Nanite와 Lumen",
        path: "nanite-lumen.html",
        category: "REAL-TIME RENDERING",
        version: "UE 5.9",
        date: "2026-12-02",
        description: "Nanite의 클러스터·스트리밍과 Lumen의 전역 조명·반사, 에디터 시각화 실습을 그림으로 공부합니다.",
        keywords: "Nanite Ninate 나나이트 Lumen 루멘 루벤 가상화 지오메트리 삼각형 클러스터 Cluster Cull Rasterization Visibility Buffer Mask Triangles Clusters Overdraw 공식 그림 에디터 재현 실습 캡처 스크린샷 Surface Cache 표면 캐시 카드 Card Placement Screen Traces 소프트웨어 하드웨어 광선 추적 Lumen Scene Reflection View Final Gather 거리 필드 Mesh Distance Fields Global Illumination 전역 조명 GI 간접광 색 번짐",
        chapters: [
          { title: "한눈에 보기", hash: "overview" },
          { title: "Nanite 시각화", hash: "nanite-view" },
          { title: "Nanite 공식 그림", hash: "epic-nanite-figures" },
          { title: "Nanite 에디터 실습", hash: "nanite-editor-check" },
          { title: "Nanite 실습 캡처", hash: "nanite-live-captures" },
          { title: "Lumen 시각화", hash: "lumen-view" }
        ]
      }
    ]
  },
  {
    title: "오픈월드 만들기",
    path: "open-world.html",
    category: "OPEN WORLD",
    version: "UE 5.9",
    date: "2026-12-02",
    updatedAt: "2026-12-20T23:49:46+09:00",
    updatedChapter: "destructible-hlod",
    updateSummary: "원본 벽의 충돌을 끄고 텍스처에 파괴 상태를 기록해, 중거리 HLOD에서 해당 벽을 숨기는 과정을 보강했습니다.",
    description: "산과 광산이 있는 월드를 예로 World Partition의 스트리밍, Landscape와 Mesh Terrain의 지형 제작, PCG 숲 배치를 공부합니다.",
    keywords: "런타임 버추얼 텍스처링 런타임 버츄얼 텍스쳐 Runtime Virtual Texturing RVT Volume RVT Transformer CubeMap 지면 바위 Epic 공식 문서 오픈월드 오픈 월드 Open World WorldPartition World Partition Landscape 랜드스케이프 높이맵 Heightmap Heightfield Mesh Terrain MeshTerrain Mesh Partition Mesh Partition Definition Base Sections Preview Sections Compiled Sections Transformer Pipeline RVT 광산 동굴 터널 절벽 Visibility Mask Build Mesh Partitions PCG Procedural Content Generation 절차적 콘텐츠 생성 PCG Volume Surface Sampler Static Mesh Spawner PCG Graph 베이킹 베이크 Generate On Demand Generate On Load Generate At Runtime 런타임 생성 나무 숲 LOD HLOD Hierarchical Level of Detail 계층형 상세도 HLOD Partition HLOD Layer HLODLayer_Instanced HLODLayer_Merge HLODLayer_Merged Instancing Merged Mesh Build HLODs Destructible HLOD DestructibleHLOD 벽 파괴 포트나이트 Fortnite 프록시 Nanite Collision 스트리밍 셀 Data Layers Streaming Source",
    chapters: [
      { title: "World Partition", hash: "world-partition" },
      { title: "HLOD 원경 프록시", hash: "hlod" },
      { title: "Destructible HLOD", hash: "destructible-hlod" },
      { title: "Landscape", hash: "landscape" },
      { title: "Mesh Terrain 편집", hash: "mesh-terrain" },
      { title: "Mesh Partition 빌드", hash: "mesh-partition" },
      { title: "런타임 버추얼 텍스처링", hash: "rvt" },
      { title: "RVT와 Mesh Terrain", hash: "rvt-mesh-terrain" },
      { title: "PCG 규칙과 그래프", hash: "pcg" },
      { title: "PCG 생성 시점과 저장", hash: "pcg-generation" },
      { title: "산길과 광산 실습", hash: "practice" }
    ]
  },
  {
    title: "UE 5.8 · 5.9 핵심 변화",
    path: "ue-58-59-highlights.html",
    category: "ENGINE RELEASE HIGHLIGHTS",
    version: "UE 5.8 · 5.9 정식 / Preview 2 기록",
    date: "2026-12-16",
    description: "Lumen Lite, MegaLights, Mesh Terrain, Control Rig, Iris부터 Nanite 컬링, 반투명 렌더링, Unreal MCP·Assistant·Canvas, Web까지. 신규·개선·정식 지원 전환을 구분한 핵심 요약입니다.",
    keywords: "5.8 5.9 Preview 신규 기능 릴리스 업데이트 렌더링 Lumen Lite MegaLights Mesh Terrain PCG PVE Control Rig Dynamics Physics Iris PSO Toon Shader Nanite Culling AVBOIT ABVOIT Dynamic Wind IK Retargeter UAF MCP Assistant Python Canvas Web WebGPU WebAssembly 브라우저 애니메이션 식생",
    chapters: [
      { title: "한눈에 비교", hash: "overview" },
      { title: "5.8 주요 변화", hash: "ue58" },
      { title: "5.9 정식 출시", hash: "release-59" },
      { title: "5.9 Preview 기록", hash: "ue59" },
      { title: "공부 우선순위", hash: "study-order" }
    ]
  },
  {
    title: "GAS 주요 객체와 Local Predicted 공격 동기화",
    path: "gas.html",
    category: "GAMEPLAY ABILITY SYSTEM",
    version: "UE 5.9",
    date: "2026-11-19",
    description: "GA·GE·GC부터 GameplayEffectSpec, DamageSpec, Modifier, Execution Calculation, Attribute, AbilityTask까지. 근거리와 발사체의 소유 클라이언트·서버·관찰자 흐름을 함께 공부합니다.",
    keywords: "GAS GA GE GC GameplayEffectSpec DamageSpec Modifier Execution Calculation Attribute AbilityTask ASC PredictionKey TargetData 근거리 원거리 발사체 서버 예측 동기화 피해 쿨다운",
    chapters: [
      { title: "주요 객체", hash: "objects" },
      { title: "Spec과 피해 계산", hash: "spec-damage" },
      { title: "근거리 동기화", hash: "melee" },
      { title: "발사체 동기화", hash: "projectile" },
      { title: "지연 시뮬레이터", hash: "simulator" }
    ]
  },
  {
    "title": "UE 3–5분 실습",
    "path": "ue-lessons.html",
    "category": "직접 해보는 UE",
    "version": "로컬 브라우저 실습",
    "date": "2026-12-07",
    "description": "CMC·GAS·Mass·World Partition과 렌더링 문제를 예측하고 해설로 확인합니다.",
    "keywords": "UE 실습 퀴즈 예측 해설 렌더링 디버깅",
    "chapters": [
      {
        "title": "렌더링 실습",
        "hash": "rendering-lessons"
      }
    ],
    "children": [
      {
        "title": "CMC 서버 보정과 SavedMove 재실행",
        "path": "lessons/0001-cmc-saved-move-replay.html",
        "category": "캐릭터 이동",
        "version": "3–5분 실습",
        "date": "2026-12-07",
        "description": "서버가 확인한 Move를 바꿔 보고, 어떤 이동을 다시 적용할지와 현재 위치를 예측합니다.",
        "keywords": "CMC FSavedMove SavedMove 서버 보정 이동 재실행 ACK 멀티플레이",
        "chapters": []
      },
      {
        "title": "GAS 피해 0 디버깅",
        "path": "lessons/0002-gas-zero-damage.html",
        "category": "게임플레이",
        "version": "3–5분 실습",
        "date": "2026-12-07",
        "description": "샘플 로그를 읽고 명중 판정, SetByCaller, 대상 ASC 적용 중 어디를 확인할지 고릅니다.",
        "keywords": "GAS 피해 0 Health 체력 Gameplay Effect SetByCaller Spec ASC 디버깅",
        "chapters": []
      },
      {
        "title": "Mass 캐릭터의 표시 전환",
        "path": "lessons/0003-mass-visual-handoff.html",
        "category": "군중과 복제",
        "version": "3–5분 실습",
        "date": "2026-12-07",
        "description": "두 관찰자의 복제 및 외형 준비 상태를 비교하고, 경량 메시와 Pawn 중 무엇이 보일지 예측합니다.",
        "keywords": "Mass Characters Mass Representation Pawn 경량 메시 CosmeticsReady 복제 LOD 표시 전환",
        "chapters": []
      },
      {
        "title": "World Partition 셀 스트리밍",
        "path": "lessons/0004-world-partition-grid.html",
        "category": "오픈월드",
        "version": "3–5분 실습",
        "date": "2026-12-07",
        "description": "작은 격자에서 스트리밍 소스를 옮겨 셀의 로드 상태를 예측합니다.",
        "keywords": "World Partition 월드 파티션 스트리밍 소스 Runtime Grid 셀 HLOD Data Layer",
        "chapters": []
      },
      {
        "title": "TSR 프레임 히스토리와 잔상",
        "path": "lessons/0005-tsr-history.html",
        "category": "렌더링",
        "version": "3–5분 실습",
        "date": "2026-12-07",
        "description": "가려졌다가 드러난 픽셀과 움직이는 표면에서 이전 프레임을 어떻게 활용할지 판단합니다.",
        "keywords": "TSR 히스토리 잔상 재투영 모션 벡터 Velocity Disocclusion 템포럴 업스케일링 공식 그림 에디터 재현 콘솔 실습 캡처 스크린샷",
        "chapters": [{ "title": "TSR 공식 그림", "hash": "epic-tsr-figures" }, { "title": "TSR 에디터 실습", "hash": "tsr-editor-check" }, { "title": "TSR 실습 캡처", "hash": "tsr-live-captures" }]
      },
      {
        "title": "프레임 병목 · Game·Draw·GPU",
        "path": "lessons/0006-render-thread-gpu.html",
        "category": "렌더링",
        "version": "3–5분 실습",
        "date": "2026-12-07",
        "description": "stat unit의 예시 값을 읽고, CPU 스레드와 GPU 중 어디를 먼저 캡처할지 고릅니다.",
        "keywords": "RHIT Draws 원시값 평활 stat unit CPU GPU Game Draw Frame 렌더 스레드 프레임 병목 VSync Unreal Insights GPU 프로파일링",
        "chapters": []
      },
      {
        "title": "Lumen 시각화로 원인 좁히기",
        "path": "lessons/0007-lumen-visualization.html",
        "category": "렌더링",
        "version": "3–5분 실습",
        "date": "2026-12-07",
        "description": "간접광과 반사 문제의 단서를 보고 Surface Cache 또는 Reflection View를 고릅니다.",
        "keywords": "Lumen 루멘 시각화 Surface Cache Reflection View Screen Traces 반사 간접광 분홍색 공식 그림 에디터 재현 콘솔 실습 캡처 스크린샷",
        "chapters": [{ "title": "Lumen 공식 그림", "hash": "epic-lumen-figures" }, { "title": "Lumen 에디터 실습", "hash": "lumen-editor-check" }, { "title": "Lumen 실습 캡처", "hash": "lumen-live-captures" }]
      }
    ]
  },
  {
    title: "Epic 공식 문서 읽기",
    path: "epic-reading.html",
    category: "EPIC DOCUMENTATION",
    version: "Unreal Engine",
    date: "2026-12-18",
    updatedAt: "2026-12-18T16:17:20+09:00",
    description: "Epic 원문 11개와 관련 노트를 함께 엽니다. 렌더러, 지형과 조명, PSO 캐시, 캐릭터를 주제별 질문으로 복습합니다.",
    keywords: "Epic Games 에픽 공식 문서 원문 모음 링크 읽을거리 그래픽 프로그래밍 개요 Graphics Programming Overview Base Pass가 남긴 결과를 뒤의 조명 패스가 어떻게 사용할까? 렌더 종속성 그래프 Render Dependency Graph · RDG 장면 색을 읽는 후처리 패스가 있다면 임시 텍스처를 언제까지 유지해야 할까? 메시 그리기 파이프라인 Mesh Drawing Pipeline 같은 상자를 깊이 패스와 베이스 패스에서 그릴 때 무엇이 달라질까? 런타임 버추얼 텍스처링 Runtime Virtual Texturing · RVT 땅의 색을 바위 아래쪽에 섞으려면 누가 쓰고 누가 읽어야 할까? RVT와 메시 터레인 Runtime Virtual Textures and Mesh Terrain 광산 입구가 미리보기에서만 자연스러울 때 어느 파이프라인을 비교해야 할까? 가상 섀도 맵 Virtual Shadow Maps · VSM 카메라가 건물에 다시 접근하면 그림자 페이지 중 어느 것을 재사용할 수 있을까? 볼류메트릭 포그 Volumetric Fog 안개 전체의 밀도는 그대로 두고 손전등의 빛줄기만 약하게 할 수 있을까? PSO 프리캐싱 Pipeline State Object · PSO Precaching 처음 보는 이펙트에서 프레임이 끊겼다면 Missed와 Too Late를 어떻게 구분할까? 번들 PSO 캐시 수동 생성 Manually Creating Bundled PSO Caches 실행 중 수집한 기록이 패키지에 포함되기까지 어떤 파일과 도구가 필요할까? 커스텀 디포머 그래프 만들기 How to Create a Custom Deformer Graph 변형량을 바꾸는 변수를 어디에 연결해야 정점의 위치가 바뀔까? 애니메이션 최적화 Animation Optimization 애니메이션 블루프린트에서 게임 스레드에 남는 일과 워커에 맡길 일을 어떻게 구별할까?",
    chapters: [
      { title: "렌더러와 그리기", hash: "renderer" },
      { title: "지형과 조명", hash: "world" },
      { title: "PSO와 캐시", hash: "pipeline-state" },
      { title: "캐릭터와 애니메이션", hash: "animation" }
    ]
  },
  {
    title: "UE C++ 표준 공부",
    path: "cpp-standards.html",
    displayLast: true,
    category: "UNREAL ENGINE C++",
    version: "UE 5.9 / C++20",
    date: "2026-12-16",
    description: "UE 5.9의 C++20 빌드 기준과 C++11·14·17·20에서 추가된 문법을 언리얼 코드 예제로 공부합니다.",
    keywords: "CPU 컬링 프러스텀 시야 절두체 캐시 라인 가시성 메모리 배치 frustum culling AoS TArray C++ Cpp CPP 씨플플 C++11 C++14 C++17 C++20 C++12 언리얼 표준 UBT CppStandard MSVC auto nullptr 람다 lambda 이동 의미론 제네릭 람다 constexpr if constexpr 구조적 바인딩 optional concepts requires ranges span 코루틴",
    chapters: [
      { title: "UE 5.9 기준", hash: "ue59" },
      { title: "C++11", hash: "cpp11" },
      { title: "C++14", hash: "cpp14" },
      { title: "C++17", hash: "cpp17" },
      { title: "C++20", hash: "cpp20" },
      { title: "컬링과 자료 배치", hash: "culling-layout" }
    ]
  }
];
