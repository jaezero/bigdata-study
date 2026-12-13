/* Pure data: practice bank, weeks 1–4. Existing IDs and explanations retained. */
window.COURSE.questions = [
  {
    "id": "q01",
    "week": 1,
    "topic": "os",
    "difficulty": "기초",
    "prompt": "강의에서 설명한 운영체제의 핵심 기능에 해당하는 것은?",
    "options": [
      {
        "text": "프로세스·메모리·저장장치 관리",
        "reason": "운영체제의 핵심 자원 관리 기능 세 가지다.",
        "correct": true
      },
      {
        "text": "모든 사용자 문서를 대신 작성하기",
        "reason": "문서 작성은 응용프로그램의 목적이며 OS 핵심 기능이 아니다.",
        "correct": false
      },
      {
        "text": "데이터의 분석 결론을 자동으로 확정하기",
        "reason": "운영체제는 실행 환경을 관리하며 분석 결론을 결정하지 않는다.",
        "correct": false
      },
      {
        "text": "모든 프로그램이 하드웨어를 독점하게 하기",
        "reason": "OS는 제한된 자원을 중재하고 보호한다.",
        "correct": false
      },
      {
        "text": "응용프로그램 없이 모든 사용자 업무를 수행하기",
        "reason": "OS는 응용프로그램이 작동할 기반을 제공한다.",
        "correct": false
      }
    ],
    "answer": 0,
    "explanation": "운영체제는 CPU 배분, 작업 공간 배치, 데이터 저장·접근을 관리한다.",
    "refs": [
      {
        "id": "w1",
        "pages": [
          13,
          14
        ]
      }
    ]
  },
  {
    "id": "q02",
    "week": 1,
    "topic": "kernel",
    "difficulty": "기초",
    "prompt": "응용프로그램이 운영체제에 작업을 요청할 때 사용하는 인터페이스는?",
    "options": [
      {
        "text": "파일 확장자",
        "reason": "파일 종류를 표현하며 커널 기능 요청 인터페이스가 아니다.",
        "correct": false
      },
      {
        "text": "파일 내용",
        "reason": "저장된 데이터이며 OS 기능 요청 수단과 다르다.",
        "correct": false
      },
      {
        "text": "빈 공간 목록",
        "reason": "저장장치의 빈 블록 관리 구조다.",
        "correct": false
      },
      {
        "text": "조각모음",
        "reason": "저장 배치를 정리하는 작업이다.",
        "correct": false
      },
      {
        "text": "시스템 호출",
        "reason": "강의는 OS에 작업을 부탁할 때 사용하는 함수 집합으로 설명한다.",
        "correct": true
      }
    ],
    "answer": 4,
    "explanation": "커널 기능을 요청하는 시스템 호출과 장치를 제어하는 드라이버를 구분한다.",
    "refs": [
      {
        "id": "w1",
        "pages": [
          19,
          20,
          21
        ]
      }
    ]
  },
  {
    "id": "q03",
    "week": 1,
    "topic": "process",
    "difficulty": "기초",
    "prompt": "프로그램과 프로세스의 구분으로 옳은 것은?",
    "options": [
      {
        "text": "둘은 모두 오직 저장장치에만 존재하는 파일이다.",
        "reason": "프로세스는 메모리에 올라와 실행되는 상태다.",
        "correct": false
      },
      {
        "text": "프로세스는 CPU와 같은 물리 장치다.",
        "reason": "프로세스는 실행 중인 프로그램이지 하드웨어가 아니다.",
        "correct": false
      },
      {
        "text": "프로세스가 실행되려면 코드를 메모리에서 모두 제거해야 한다.",
        "reason": "실행에는 메모리의 작업 공간이 필요하다.",
        "correct": false
      },
      {
        "text": "프로그램은 저장된 정적 절차이고 프로세스는 실행되는 동적 상태다.",
        "reason": "강의의 정적·동적 구분과 일치한다.",
        "correct": true
      },
      {
        "text": "프로그램은 반드시 실행 중이며 프로세스는 실행 전 파일이다.",
        "reason": "관계를 반대로 설명했다.",
        "correct": false
      }
    ],
    "answer": 3,
    "explanation": "프로그램의 실행 과정에서 코드가 메모리에 올라가고 프로세스가 된다.",
    "refs": [
      {
        "id": "w1",
        "pages": [
          32,
          35
        ]
      }
    ]
  },
  {
    "id": "q04",
    "week": 1,
    "topic": "process",
    "difficulty": "적용",
    "prompt": "강의의 시분할 상태 모형에서 할당된 CPU 시간이 끝났지만 작업은 남아 있다. 실행 중이던 프로세스의 다음 상태는?",
    "options": [
      {
        "text": "영구 삭제",
        "reason": "할당 시간 만료만으로 프로세스를 삭제하지 않는다.",
        "correct": false
      },
      {
        "text": "파일 포맷팅",
        "reason": "저장장치 초기화 작업이며 프로세스 상태가 아니다.",
        "correct": false
      },
      {
        "text": "준비",
        "reason": "다음 CPU 할당 차례를 기다리기 위해 준비로 돌아간다.",
        "correct": true
      },
      {
        "text": "완료",
        "reason": "작업이 끝나지 않았으므로 완료가 아니다.",
        "correct": false
      },
      {
        "text": "생성",
        "reason": "이미 생성된 프로세스를 매 시간 할당마다 새로 만드는 것은 아니다.",
        "correct": false
      }
    ],
    "answer": 2,
    "explanation": "CPU 사용 권한의 시간 만료와 전체 작업의 종료는 서로 다르다.",
    "refs": [
      {
        "id": "w1",
        "pages": [
          34,
          37,
          38,
          39
        ]
      }
    ]
  },
  {
    "id": "q05",
    "week": 1,
    "topic": "memory",
    "difficulty": "기초",
    "prompt": "가져온 프로세스와 데이터를 메모리의 어느 위치에 놓을지 결정하는 작업은?",
    "options": [
      {
        "text": "프로세스 종료",
        "reason": "자원을 회수하는 시점이며 위치 선택 자체가 아니다.",
        "correct": false
      },
      {
        "text": "배치(placement)",
        "reason": "메모리 내 위치를 결정하는 작업이다.",
        "correct": true
      },
      {
        "text": "가져오기(fetch)",
        "reason": "프로세스·데이터를 메모리로 가져오는 작업이다.",
        "correct": false
      },
      {
        "text": "재배치(replacement, 자료 표현)",
        "reason": "메모리가 찼을 때 기존 내용을 내보내는 작업으로 소개된다.",
        "correct": false
      },
      {
        "text": "구문 분석(parsing)",
        "reason": "문장이나 코드의 구조 분석으로 메모리 배치와 다르다.",
        "correct": false
      }
    ],
    "answer": 1,
    "explanation": "가져오기=들여오기, 배치=위치 결정, 재배치=공간 확보를 위한 교체로 구분한다.",
    "refs": [
      {
        "id": "w1",
        "pages": [
          44,
          45,
          46
        ]
      }
    ]
  },
  {
    "id": "q06",
    "week": 1,
    "topic": "files",
    "difficulty": "적용",
    "prompt": "강의의 파일 삭제 예시에 대한 설명으로 옳은 것은?",
    "options": [
      {
        "text": "관리 정보를 지우고 사용 블록을 빈 공간 목록에 등록한다.",
        "reason": "강의 p61에서 설명한 삭제와 공간 회수 방식이다.",
        "correct": true
      },
      {
        "text": "항상 모든 실제 데이터 바이트를 즉시 0으로 덮어쓴다.",
        "reason": "강의는 파일 삭제가 실제 데이터의 즉시 삭제와 같지 않다고 설명한다.",
        "correct": false
      },
      {
        "text": "삭제한 블록은 다시는 사용할 수 없다.",
        "reason": "빈 공간 목록에 등록되어 재할당 대상이 된다.",
        "correct": false
      },
      {
        "text": "파일을 삭제하면 모든 운영체제가 종료된다.",
        "reason": "일반 파일 삭제는 OS 종료와 관계없다.",
        "correct": false
      },
      {
        "text": "삭제하면 하드디스크의 물리 용량이 줄어든다.",
        "reason": "사용 가능한 공간이 바뀌며 물리 용량이 줄어드는 것은 아니다.",
        "correct": false
      }
    ],
    "answer": 0,
    "explanation": "파일의 논리적 삭제와 실제 저장 데이터 덮어쓰기를 혼동하지 않는다.",
    "refs": [
      {
        "id": "w1",
        "pages": [
          61
        ]
      }
    ]
  },
  {
    "id": "q07",
    "week": 1,
    "topic": "disk",
    "difficulty": "적용",
    "prompt": "HDD와 SSD를 비교한 강의 설명에 부합하는 것은?",
    "options": [
      {
        "text": "SSD는 항상 HDD보다 더 많은 기계적 헤드를 움직인다.",
        "reason": "SSD는 플래시 메모리 기반이며 헤드가 없다.",
        "correct": false
      },
      {
        "text": "HDD 파일은 절대로 여러 조각으로 나뉘지 않는다.",
        "reason": "빈 공간이 흩어지면 여러 위치에 나뉘어 저장될 수 있다.",
        "correct": false
      },
      {
        "text": "조각모음은 CPU에 코어를 추가하는 작업이다.",
        "reason": "저장된 파일 조각의 배치를 정리하는 작업이다.",
        "correct": false
      },
      {
        "text": "SSD는 특정 셀에 쓰기를 집중할수록 수명이 늘어난다.",
        "reason": "강의는 전체 공간을 고루 사용하여 수명을 늘리는 방식을 설명한다.",
        "correct": false
      },
      {
        "text": "HDD는 헤드 이동이 필요하지만 SSD는 같은 방식의 기계적 헤드 이동이 없다.",
        "reason": "단편화와 조각모음의 영향을 구분하는 핵심이다.",
        "correct": true
      }
    ],
    "answer": 4,
    "explanation": "HDD의 탐색 비용을 설명한 원리를 SSD에 그대로 적용하지 않는다.",
    "refs": [
      {
        "id": "w1",
        "pages": [
          58,
          59
        ]
      }
    ]
  },
  {
    "id": "q08",
    "week": 2,
    "topic": "fivev",
    "difficulty": "기초",
    "prompt": "사진·영상·거래 테이블·JSON을 함께 분석해야 하는 상황이 가장 직접적으로 나타내는 V는?",
    "options": [
      {
        "text": "Velocity",
        "reason": "생성·처리 속도에 초점을 둔다.",
        "correct": false
      },
      {
        "text": "Veracity",
        "reason": "신뢰성과 품질에 초점을 둔다.",
        "correct": false
      },
      {
        "text": "Value",
        "reason": "분석으로 얻는 활용 가치다.",
        "correct": false
      },
      {
        "text": "Variety",
        "reason": "서로 다른 데이터 형식의 공존을 뜻한다.",
        "correct": true
      },
      {
        "text": "Volume",
        "reason": "데이터의 절대 규모이며 형식의 종류와 다르다.",
        "correct": false
      }
    ],
    "answer": 3,
    "explanation": "여러 형태를 통합해야 하는 어려움은 데이터 다양성의 문제다.",
    "refs": [
      {
        "id": "w2",
        "pages": [
          4
        ]
      }
    ]
  },
  {
    "id": "q09",
    "week": 2,
    "topic": "fivev",
    "difficulty": "적용",
    "prompt": "수집한 데이터에 잘못된 값과 일관성 없는 기록이 있어 신뢰성을 점검한다. 가장 직접적으로 관련된 V는?",
    "options": [
      {
        "text": "Variety",
        "reason": "여러 형식 자체보다 값의 품질이 핵심이다.",
        "correct": false
      },
      {
        "text": "Value",
        "reason": "성과를 얻는 가치와 달리 여기서는 데이터 신뢰성 자체를 확인한다.",
        "correct": false
      },
      {
        "text": "Veracity",
        "reason": "정확성·일관성·신뢰성은 Veracity의 핵심이다.",
        "correct": true
      },
      {
        "text": "Volume",
        "reason": "규모가 커졌는지를 묻는 상황이 아니다.",
        "correct": false
      },
      {
        "text": "Velocity",
        "reason": "처리 지연이나 생성 속도가 핵심이 아니다.",
        "correct": false
      }
    ],
    "answer": 2,
    "explanation": "품질 검증과 정제는 신뢰할 수 있는 분석의 전제다.",
    "refs": [
      {
        "id": "w2",
        "pages": [
          4,
          5
        ]
      }
    ]
  },
  {
    "id": "q10",
    "week": 2,
    "topic": "types",
    "difficulty": "기초",
    "prompt": "미리 정의된 스키마와 열 타입을 따르는 관계형 거래 테이블은 어느 유형의 대표 예인가?",
    "options": [
      {
        "text": "데이터가 아닌 메모리 장치",
        "reason": "거래 테이블은 데이터이며 물리 장치가 아니다.",
        "correct": false
      },
      {
        "text": "정형 데이터",
        "reason": "정해진 행·열과 스키마를 따르는 데이터다.",
        "correct": true
      },
      {
        "text": "비정형 영상 데이터",
        "reason": "거래 테이블을 영상으로 해석할 근거가 없다.",
        "correct": false
      },
      {
        "text": "구조가 전혀 없는 음성 데이터",
        "reason": "표 구조와 타입이라는 조건에 어긋난다.",
        "correct": false
      },
      {
        "text": "모든 반정형 데이터만의 필수 형식",
        "reason": "반정형은 이와 같은 엄격한 테이블 스키마가 필수는 아니다.",
        "correct": false
      }
    ],
    "answer": 1,
    "explanation": "출처가 아니라 명시된 구조와 스키마를 기준으로 판단한다.",
    "refs": [
      {
        "id": "w2",
        "pages": [
          13,
          14
        ]
      }
    ]
  },
  {
    "id": "q11",
    "week": 2,
    "topic": "time-space",
    "difficulty": "적용",
    "prompt": "1분 간격으로 측정한 온도의 변화 추세를 분석할 때 특히 보존해야 하는 것은?",
    "options": [
      {
        "text": "측정 시간의 순서",
        "reason": "시간적 순서는 시계열 분석의 핵심 정보다.",
        "correct": true
      },
      {
        "text": "시간 순서와 무관한 임의 배열만",
        "reason": "임의 섞기는 변화 추세 정보를 훼손한다.",
        "correct": false
      },
      {
        "text": "모든 측정값의 동일화",
        "reason": "값을 같게 만들면 실제 변화가 사라진다.",
        "correct": false
      },
      {
        "text": "측정 시간 열의 무조건 삭제",
        "reason": "분석 목적에 필요한 시간 정보가 제거된다.",
        "correct": false
      },
      {
        "text": "온도값을 모두 이미지 파일로 바꾸기",
        "reason": "자료는 이를 시계열 분석의 필수 조건으로 제시하지 않는다.",
        "correct": false
      }
    ],
    "answer": 0,
    "explanation": "시계열 데이터는 시간에 따른 순차적 측정이며 순서가 의미를 가진다.",
    "refs": [
      {
        "id": "w2",
        "pages": [
          15
        ]
      }
    ]
  },
  {
    "id": "q12",
    "week": 2,
    "topic": "history",
    "difficulty": "기초",
    "prompt": "강의가 웹 2.0 시대의 데이터 증가와 연결한 변화는?",
    "options": [
      {
        "text": "모든 사용자가 인터넷 접속을 중단했다.",
        "reason": "웹과 참여의 확대라는 설명과 반대다.",
        "correct": false
      },
      {
        "text": "데이터가 오직 메인프레임 내부에서만 생성되었다.",
        "reason": "웹 2.0의 다양한 사용자 참여와 맞지 않는다.",
        "correct": false
      },
      {
        "text": "이미지·텍스트 업로드가 완전히 사라졌다.",
        "reason": "사용자 콘텐츠의 증가가 핵심이다.",
        "correct": false
      },
      {
        "text": "데이터베이스가 더 이상 필요 없게 되었다.",
        "reason": "자료는 저장·처리 기술 발전을 함께 설명한다.",
        "correct": false
      },
      {
        "text": "사용자가 콘텐츠 소비자에서 적극적인 생산자로 참여했다.",
        "reason": "블로그·위키·SNS와 UGC 증가를 설명한다.",
        "correct": true
      }
    ],
    "answer": 4,
    "explanation": "UGC는 사용자 생성 콘텐츠이며 소셜 데이터 증가의 중요한 배경이다.",
    "refs": [
      {
        "id": "w2",
        "pages": [
          8
        ]
      }
    ]
  },
  {
    "id": "q13",
    "week": 3,
    "topic": "scaling",
    "difficulty": "기초",
    "prompt": "기존 서버와 같은 역할을 하는 서버 여러 대를 추가하여 부하를 분산하는 확장 방식은?",
    "options": [
      {
        "text": "파일 압축",
        "reason": "노드 추가가 아니라 표현 용량을 줄이는 작업이다.",
        "correct": false
      },
      {
        "text": "품사 태깅",
        "reason": "자연어 분석 작업이다.",
        "correct": false
      },
      {
        "text": "단일 서버의 RAM 교체만",
        "reason": "질문의 여러 서버 추가와 다르며 수직 확장 예다.",
        "correct": false
      },
      {
        "text": "Scale-out",
        "reason": "노드 수를 늘리는 수평 확장이다.",
        "correct": true
      },
      {
        "text": "Scale-up만",
        "reason": "기존 한 노드의 성능을 높이는 수직 확장과 다르다.",
        "correct": false
      }
    ],
    "answer": 3,
    "explanation": "한 서버의 사양을 늘리는지, 노드 수를 늘리는지가 구분 기준이다.",
    "refs": [
      {
        "id": "w3",
        "pages": [
          2,
          3
        ]
      }
    ]
  },
  {
    "id": "q14",
    "week": 3,
    "topic": "collect",
    "difficulty": "기초",
    "prompt": "링크를 따라 새로운 웹페이지를 발견하는 과정과 특정 페이지의 가격을 추출하는 과정을 순서대로 바르게 연결한 것은?",
    "options": [
      {
        "text": "분류 → 회귀",
        "reason": "머신러닝 문제 유형이다.",
        "correct": false
      },
      {
        "text": "포맷팅 → 조각모음",
        "reason": "저장장치 관리 작업이다.",
        "correct": false
      },
      {
        "text": "크롤링 → 스크래핑",
        "reason": "탐색과 내용 추출의 구분이다.",
        "correct": true
      },
      {
        "text": "스크래핑 → 크롤링",
        "reason": "순서를 뒤집었다.",
        "correct": false
      },
      {
        "text": "암호화 → 복호화",
        "reason": "데이터 수집 과정의 해당 구분이 아니다.",
        "correct": false
      }
    ],
    "answer": 2,
    "explanation": "두 용어가 혼용되기도 하지만 강의는 페이지 발견과 데이터 추출을 구분한다.",
    "refs": [
      {
        "id": "w3",
        "pages": [
          7
        ]
      }
    ]
  },
  {
    "id": "q15",
    "week": 3,
    "topic": "etl",
    "difficulty": "기초",
    "prompt": "데이터를 추출한 다음 원본을 목적지에 적재하고, 그곳에서 필요에 따라 변환한다. 이 순서는?",
    "options": [
      {
        "text": "NER",
        "reason": "개체명 인식이며 데이터 적재 순서가 아니다.",
        "correct": false
      },
      {
        "text": "ELT",
        "reason": "Extract → Load → Transform 순서다.",
        "correct": true
      },
      {
        "text": "ETL",
        "reason": "변환이 적재보다 먼저 오는 순서다.",
        "correct": false
      },
      {
        "text": "LTE",
        "reason": "추출 전에 적재한다는 순서로 질문과 맞지 않는다.",
        "correct": false
      },
      {
        "text": "PCA",
        "reason": "차원 축소 기법이며 적재 순서가 아니다.",
        "correct": false
      }
    ],
    "answer": 1,
    "explanation": "ETL과 ELT의 핵심 차이는 변환과 적재의 순서다.",
    "refs": [
      {
        "id": "w3",
        "pages": [
          12
        ]
      }
    ]
  },
  {
    "id": "q16",
    "week": 3,
    "topic": "hdfs",
    "difficulty": "기초",
    "prompt": "HDFS에서 파일 시스템 메타데이터를 관리하는 구성 요소는?",
    "options": [
      {
        "text": "NameNode",
        "reason": "파일 위치·네임스페이스 등의 메타데이터 관리 역할이다.",
        "correct": true
      },
      {
        "text": "DataNode",
        "reason": "실제 데이터 블록을 저장한다.",
        "correct": false
      },
      {
        "text": "WordCloud",
        "reason": "텍스트 빈도 시각화 도구다.",
        "correct": false
      },
      {
        "text": "LabelEncoder",
        "reason": "범주 레이블을 정수로 변환하는 도구다.",
        "correct": false
      },
      {
        "text": "KMeans",
        "reason": "군집 분석 알고리즘이다.",
        "correct": false
      }
    ],
    "answer": 0,
    "explanation": "관리 정보와 실제 블록 저장의 역할을 나누어 기억한다.",
    "refs": [
      {
        "id": "w3",
        "pages": [
          15
        ]
      }
    ]
  },
  {
    "id": "q17",
    "week": 3,
    "topic": "stores",
    "difficulty": "기초",
    "prompt": "노드와 엣지로 복잡한 연결 관계를 표현하는 데이터베이스 유형은?",
    "options": [
      {
        "text": "오직 키-값 저장소",
        "reason": "고유 키에 값을 매핑하는 기본 모델이다.",
        "correct": false
      },
      {
        "text": "오직 문서형 데이터베이스",
        "reason": "문서와 중첩 구조 중심이며 질문의 전용 모델과 다르다.",
        "correct": false
      },
      {
        "text": "오직 컬럼 패밀리 데이터베이스",
        "reason": "행과 컬럼 패밀리 구조를 중심으로 한다.",
        "correct": false
      },
      {
        "text": "파일 조각모음 도구",
        "reason": "데이터베이스 모델이 아니다.",
        "correct": false
      },
      {
        "text": "그래프 데이터베이스",
        "reason": "개체와 관계를 그래프 구조로 표현한다.",
        "correct": true
      }
    ],
    "answer": 4,
    "explanation": "강의는 Neo4j와 노드·엣지 모델을 그래프 데이터베이스의 예로 제시한다.",
    "refs": [
      {
        "id": "w3",
        "pages": [
          18
        ]
      }
    ]
  },
  {
    "id": "q18",
    "week": 3,
    "topic": "quality",
    "difficulty": "적용",
    "prompt": "Fare처럼 다른 값보다 매우 큰 값이 발견되었을 때, 자료의 이상치 처리 원칙에 가장 부합하는 것은?",
    "options": [
      {
        "text": "모든 큰 값은 반드시 오류이므로 즉시 삭제한다.",
        "reason": "실제 극값일 수 있다는 조건을 무시한다.",
        "correct": false
      },
      {
        "text": "값을 보지 않고 컬럼명을 모두 바꾼다.",
        "reason": "이상치 여부·원인을 확인하지 못한다.",
        "correct": false
      },
      {
        "text": "이상치가 하나라도 있으면 모든 결측치를 0으로 바꾼다.",
        "reason": "이상치와 결측치는 다른 문제이며 일괄 0 대체 근거가 없다.",
        "correct": false
      },
      {
        "text": "측정·입력 오류인지 실제 극값인지 살펴본 뒤 처리한다.",
        "reason": "이상치는 오류 또는 실제 극값일 수 있어 판단이 필요하다.",
        "correct": true
      },
      {
        "text": "크기와 관계없이 모든 행을 복제한다.",
        "reason": "원인 검토나 품질 개선이 되지 않는다.",
        "correct": false
      }
    ],
    "answer": 3,
    "explanation": "이상치 탐지는 처리 후보를 찾는 것이며 자동 삭제의 정당화가 아니다.",
    "refs": [
      {
        "id": "w3",
        "pages": [
          21
        ]
      }
    ]
  },
  {
    "id": "q19",
    "week": 3,
    "topic": "etl",
    "difficulty": "적용",
    "prompt": "겹치지 않는 고정 크기 시간 구간으로 연속 데이터를 집계하는 윈도우는?",
    "options": [
      {
        "text": "프린터 드라이버",
        "reason": "장치 제어 프로그램이다.",
        "correct": false
      },
      {
        "text": "파일 확장자",
        "reason": "파일 이름의 형식 표기다.",
        "correct": false
      },
      {
        "text": "텀블링 윈도우",
        "reason": "서로 겹치지 않는 고정 구간이다.",
        "correct": true
      },
      {
        "text": "겹치는 슬라이딩 윈도우",
        "reason": "구간이 겹친다는 점에서 조건과 다르다.",
        "correct": false
      },
      {
        "text": "PCA 구성행렬",
        "reason": "차원 축소의 방향 계수다.",
        "correct": false
      }
    ],
    "answer": 2,
    "explanation": "텀블링과 슬라이딩은 구간의 겹침 여부를 구분해야 한다.",
    "refs": [
      {
        "id": "w3",
        "pages": [
          14
        ]
      }
    ]
  },
  {
    "id": "q20",
    "week": 4,
    "topic": "workflow",
    "difficulty": "기초",
    "prompt": "Netflix Movies and TV Shows 카탈로그의 rating 컬럼이 의미하는 것은?",
    "options": [
      {
        "text": "넷플릭스 추가 연도",
        "reason": "date_added에서 추출하는 정보다.",
        "correct": false
      },
      {
        "text": "시청 등급",
        "reason": "자료는 TV-MA 등 시청 등급으로 정의한다.",
        "correct": true
      },
      {
        "text": "사용자 개인의 별점",
        "reason": "협업 필터링용 가상 평점과 혼동한 설명이다.",
        "correct": false
      },
      {
        "text": "콘텐츠 제작 예산",
        "reason": "rating의 정의가 아니다.",
        "correct": false
      },
      {
        "text": "영화의 상영 시간(분)",
        "reason": "duration에 해당한다.",
        "correct": false
      }
    ],
    "answer": 1,
    "explanation": "같은 rating이라는 이름이라도 카탈로그의 시청 등급과 별도 사용자 평점은 다른 값이다.",
    "refs": [
      {
        "id": "w4",
        "pages": [
          5,
          64
        ]
      }
    ]
  },
  {
    "id": "q21",
    "week": 4,
    "topic": "clean",
    "difficulty": "적용",
    "prompt": "df.dropna(subset=['date_added', 'rating'], inplace=True)의 기본 동작은?",
    "options": [
      {
        "text": "두 지정 열 중 하나라도 결측인 행을 제거한다.",
        "reason": "기본 how=any이며 subset은 검사할 열을 제한한다.",
        "correct": true
      },
      {
        "text": "두 지정 열 자체를 데이터프레임에서 삭제한다.",
        "reason": "열 삭제가 아니라 해당 결측행 삭제다.",
        "correct": false
      },
      {
        "text": "모든 결측값을 Unknown으로 채운다.",
        "reason": "대체는 fillna의 역할이다.",
        "correct": false
      },
      {
        "text": "date_added를 날짜 타입으로 변환한다.",
        "reason": "날짜 변환은 to_datetime이다.",
        "correct": false
      },
      {
        "text": "두 열이 모두 정상인 행만 제거한다.",
        "reason": "결측이 있는 행을 제거하므로 반대다.",
        "correct": false
      }
    ],
    "answer": 0,
    "explanation": "강의는 결측이 많은 열에는 대체, 날짜·등급에는 행 제거를 선택한다.",
    "refs": [
      {
        "id": "w4",
        "pages": [
          11
        ]
      }
    ]
  },
  {
    "id": "q22",
    "week": 4,
    "topic": "eda",
    "difficulty": "적용",
    "prompt": "장르 문자열이 ['Dramas, Comedies', 'Dramas']인 두 작품에 str.split(', ').explode().value_counts()를 적용했다. 결과는?",
    "options": [
      {
        "text": "Dramas 1회, Comedies 1회",
        "reason": "두 번째 작품의 Dramas를 빠뜨렸다.",
        "correct": false
      },
      {
        "text": "Dramas 2회, Comedies 2회",
        "reason": "Comedies는 첫 작품에만 있다.",
        "correct": false
      },
      {
        "text": "Dramas, Comedies라는 합친 장르 1회만",
        "reason": "split과 explode가 합친 문자열을 개별 값으로 만든다.",
        "correct": false
      },
      {
        "text": "모든 장르의 빈도가 0회",
        "reason": "두 작품의 장르가 존재하므로 0이 아니다.",
        "correct": false
      },
      {
        "text": "Dramas 2회, Comedies 1회",
        "reason": "분리 후 장르별로 펼쳐 세면 총 3개 장르 항목이다.",
        "correct": true
      }
    ],
    "answer": 4,
    "explanation": "강의의 분리·펼치기 코드를 작은 가상 입력에 적용한 예상 문제다. 작품 수와 장르 항목 수는 다를 수 있다.",
    "refs": [
      {
        "id": "w4",
        "pages": [
          17
        ]
      }
    ]
  },
  {
    "id": "q23",
    "week": 4,
    "topic": "clean",
    "difficulty": "적용",
    "prompt": "영화의 평균 상영 시간을 구할 때 먼저 Movie만 필터링해야 하는 이유는?",
    "options": [
      {
        "text": "영화는 항상 정확히 1분이기 때문이다.",
        "reason": "강의에 없는 잘못된 조건이다.",
        "correct": false
      },
      {
        "text": "숫자형 열은 필터링하지 않으면 계산이 전혀 불가능하기 때문이다.",
        "reason": "계산 가능 여부보다 단위의 해석이 문제다.",
        "correct": false
      },
      {
        "text": "Movie만 남기면 rating이 사용자 별점으로 바뀌기 때문이다.",
        "reason": "필터링은 컬럼 의미를 바꾸지 않는다.",
        "correct": false
      },
      {
        "text": "duration_value에 영화의 분과 TV 쇼의 시즌 수가 섞여 있기 때문이다.",
        "reason": "서로 다른 단위를 함께 평균내면 상영 시간으로 해석할 수 없다.",
        "correct": true
      },
      {
        "text": "TV 쇼에는 반드시 모든 데이터가 결측이기 때문이다.",
        "reason": "자료는 TV 쇼의 시즌 수 분석도 제시한다.",
        "correct": false
      }
    ],
    "answer": 3,
    "explanation": "수치 계산 이전에 데이터의 단위와 의미를 확인해야 한다.",
    "refs": [
      {
        "id": "w4",
        "pages": [
          5,
          13,
          18,
          20
        ]
      }
    ]
  },
  {
    "id": "q24",
    "week": 4,
    "topic": "charts",
    "difficulty": "적용",
    "prompt": "2021년 콘텐츠 추가량이 전년보다 크게 낮게 보일 때 자료가 먼저 제시한 주의점은?",
    "options": [
      {
        "text": "미래의 모든 연도에도 추가량이 0이라는 뜻이다.",
        "reason": "관측 자료로 미래를 확정할 수 없다.",
        "correct": false
      },
      {
        "text": "날짜 타입 데이터는 절대로 연도별 집계를 할 수 없다.",
        "reason": "강의는 .dt.year와 value_counts로 집계한다.",
        "correct": false
      },
      {
        "text": "2021년 초까지 수집된 자료여서 연간 전체가 포함되지 않았을 수 있다.",
        "reason": "자료 p35가 명시한 관측기간의 한계다.",
        "correct": true
      },
      {
        "text": "넷플릭스가 2021년에 반드시 서비스를 종료했다.",
        "reason": "카탈로그 집계만으로 그런 결론을 낼 수 없다.",
        "correct": false
      },
      {
        "text": "모든 콘텐츠가 사용자에게 인기가 없었다는 확정 증거다.",
        "reason": "추가량은 사용자 선호의 직접 측정이 아니다.",
        "correct": false
      }
    ],
    "answer": 2,
    "explanation": "연도별 추이를 비교할 때 각 연도의 수집 범위가 같은지 확인한다.",
    "refs": [
      {
        "id": "w4",
        "pages": [
          34,
          35
        ]
      }
    ]
  },
  {
    "id": "q25",
    "week": 4,
    "topic": "network-text",
    "difficulty": "적용",
    "prompt": "상위 30명 감독과 배우의 협업 그래프에서 감독의 연결 중심성이 높다. 가장 적절한 해석은?",
    "options": [
      {
        "text": "그 감독의 수입이 가장 높다는 뜻이다.",
        "reason": "수입은 해당 분석의 측정 변수가 아니다.",
        "correct": false
      },
      {
        "text": "선택한 그래프에서 그 감독이 여러 다른 배우와 직접 연결되어 있다.",
        "reason": "연결 중심성의 정의와 표본 범위를 지킨 해석이다.",
        "correct": true
      },
      {
        "text": "세계 모든 영화인의 영향력 순위를 확정했다.",
        "reason": "표본·엣지 정의를 넘는 일반화다.",
        "correct": false
      },
      {
        "text": "그 감독의 모든 작품이 가장 높은 별점을 받았다.",
        "reason": "그래프는 사용자 평점을 사용하지 않는다.",
        "correct": false
      },
      {
        "text": "배우 사이 우정의 깊이를 직접 측정했다.",
        "reason": "엣지는 감독–배우 협업으로 정의되었다.",
        "correct": false
      }
    ],
    "answer": 1,
    "explanation": "분석 범위와 관계 정의가 중심성 해석을 제한한다.",
    "refs": [
      {
        "id": "w4",
        "pages": [
          48,
          49,
          51,
          52
        ]
      }
    ]
  },
  {
    "id": "q26",
    "week": 4,
    "topic": "recommend",
    "difficulty": "기초",
    "prompt": "아이템 기반 협업 필터링과 콘텐츠 기반 추천을 구분한 설명으로 옳은 것은?",
    "options": [
      {
        "text": "협업 필터링은 평가 패턴을, 콘텐츠 기반은 내용 특징을 이용한다.",
        "reason": "평점 행렬과 콘텐츠 벡터의 차이를 정확히 구분한다.",
        "correct": true
      },
      {
        "text": "협업 필터링은 영화 줄거리만 필수로 사용한다.",
        "reason": "줄거리 기반 유사도는 콘텐츠 기반 방식이다.",
        "correct": false
      },
      {
        "text": "콘텐츠 기반은 반드시 사용자 평점 행렬만 사용한다.",
        "reason": "특징·텍스트가 핵심 입력이다.",
        "correct": false
      },
      {
        "text": "두 방식은 어떤 입력에서도 반드시 같은 결과를 낸다.",
        "reason": "기준과 데이터가 다르므로 결과가 같을 보장이 없다.",
        "correct": false
      },
      {
        "text": "카탈로그의 시청 등급만 있으면 실제 사용자 평가가 모두 알려진다.",
        "reason": "시청 등급은 사용자 평점이 아니다.",
        "correct": false
      }
    ],
    "answer": 0,
    "explanation": "추천 기준이 내용의 유사성인지, 사용자들의 평가 패턴인지 확인한다.",
    "refs": [
      {
        "id": "w4",
        "pages": [
          59,
          62,
          63,
          64
        ]
      }
    ]
  },
  {
    "id": "q27",
    "week": 4,
    "topic": "regression",
    "difficulty": "심화",
    "prompt": "제작 연도 예측에서 실제 값이 [2010, 2020], 예측값이 [2012, 2016]이다. MAE는? (강의 지표를 적용한 보충 계산 예시)",
    "options": [
      {
        "text": "−1년",
        "reason": "부호 있는 오차 평균과 혼동했다. MAE는 절댓값을 사용한다.",
        "correct": false
      },
      {
        "text": "6년",
        "reason": "절대 오차의 합이며 표본 수 2로 나누지 않았다.",
        "correct": false
      },
      {
        "text": "10년",
        "reason": "제곱 오차의 평균 (4+16)/2이며 MAE가 아니다.",
        "correct": false
      },
      {
        "text": "50%",
        "reason": "분류 정확도와 같은 비율 단위가 아니라 연도 오차다.",
        "correct": false
      },
      {
        "text": "3년",
        "reason": "절대 오차 2와 4의 평균은 3이다.",
        "correct": true
      }
    ],
    "answer": 4,
    "explanation": "MAE는 (|2010−2012|+|2020−2016|)/2=3년이다. 원문의 상충하는 4.19·4.83은 사용하지 않았다.",
    "refs": [
      {
        "id": "w4",
        "pages": [
          70,
          71
        ]
      }
    ]
  }
];
