/* 기말 단원 7: 교재 6장 맵리듀스 프로그래밍 + 아파치 스파크 개요 p2–16 역색인 MapReduce */
(() => {
const C=window.COURSE, U=7, R=(id,pages)=>({id,pages});
C.weeks.push({week:U,label:'6장',badge:'6장',title:'맵리듀스 프로그래밍',
 subtitle:'실행 모델 · 키·값 타입 · Streaming mapper/reducer · Combiner/Partitioner · 4대 패턴 · 역색인 MR',
 priority:'6장 학습목표(p2)가 실행 단계, Streaming 구현, Combiner 결합법칙 판정, 4대 패턴을 직접 제시하고 퀴즈(p13)도 Partitioner·Combiner·Streaming reducer를 묻습니다. 여기에 수업 슬라이드(아파치 스파크 개요 p2–16)가 역색인 mapper/reducer를 단계별로 추적하므로 코드 추적형 문제가 나올 가능성이 높다고 추정합니다(출제 확정 아님).',
 notice:'교재 6장 전체(14쪽)와 「아파치 스파크 개요」 p2–16의 역색인 MR만 다룹니다. 교수님 구두 범위가 처음부터 맵리듀스까지이므로 스파크 본론(p17 이후)은 제외했습니다.',
 emphasisTopics:['u7-combiner','u7-streaming','u7-inverted'],
 topics:[
{id:'u7-model',title:'MapReduce 실행 모델: 스플릿 → 맵 → 파티션 → 정렬 → 셔플 → 리듀스',
 core:'프로그래머는 Map·Reduce 함수만 쓰고, 분할·배치·정렬·셔플·장애 복구는 프레임워크가 맡으며, 실행 시간의 대부분은 셔플에서 생깁니다.',
 detail:'6장은 MapReduce를 “큰 입력을 독립 조각으로 나눈 뒤 중간 결과를 키 기준으로 다시 모으는 모델”로 정의합니다(p2). 입력은 맵 태스크 하나가 맡는 논리 범위인 입력 스플릿으로 나뉘고, 스플릿 수가 곧 맵 태스크 수입니다. 스플릿은 물리 저장 단위인 HDFS 블록(기본 128 MB)과 다른 개념이지만, 둘을 맞추면 맵 태스크를 데이터가 있는 노드에 배치하는 데이터 지역성을 얻습니다. 맵 출력은 메모리 버퍼에 쌓이면서 파티션 번호가 계산되고 파티션 안에서 키 순으로 정렬됩니다. 리듀스 태스크는 자기 파티션만 HTTP로 가져와(fetch) 병합하고, 같은 키의 값을 반복자로 묶어 Reduce 함수에 넘기며, 결과는 리듀서마다 part-r-NNNNN 파일로 HDFS에 저장됩니다(p3).',
 compare:[['입력 스플릿','맵 태스크 하나가 맡는 논리 범위','스플릿 수 = 맵 태스크 수, 기본 128 MB에 맞춤'],['HDFS 블록','디스크에 저장되는 물리 단위','기본 128 MB. 스플릿과 개념이 다름'],['셔플','맵 출력이 리듀서로 이동하는 전 과정','파티션 계산·맵측 정렬·병합·HTTP 페치·리듀스측 병합 포함, 유일한 네트워크 구간'],['출력','리듀서별 part-r-NNNNN 파일','리듀서 2개면 파일 2개, 후속 잡의 스플릿 수에 영향']],
 caution:'스플릿과 블록을 같은 것이라고 쓰면 틀립니다. 크기를 맞추는 것이 “일반적”일 뿐 개념은 다릅니다. 셔플은 네트워크 전송만이 아니라 파티션 계산·정렬·병합까지 포함하는 넓은 용어입니다. Reduce 함수 호출 횟수는 카운터 Reduce input groups(서로 다른 키 수)와 같습니다(p3). 맵 태스크는 완전 병렬이고 실패한 태스크만 재시도됩니다.',
 refs:[R('ch6',[2,3,12])],code:'',codeExplanation:'',
 extra:'수업 WordCount 시뮬레이션 페이지에서 같은 흐름을 눈으로 확인할 수 있습니다: <a href="sources/mapreduce_wordcount_simulation_v1.0.0.html" target="_blank" rel="noopener">WordCount 시뮬레이션 열기</a>',
 examples:['큰 일을 여러 사람에게 나눠 맡기고(맵), 같은 항목끼리 한 사람에게 모아(셔플) 합치는(리듀스) 방식입니다.','입력 512 MB → 128 MB 스플릿 4개 → 맵 태스크 4개 → 파티션·정렬 → 리듀서 2개가 자기 파티션을 페치 → part-r-00000, part-r-00001 생성','스플릿(논리)과 블록(물리)을 구별하고, 셔플이 네트워크를 쓰는 유일한 구간이라 성능 개선의 출발점이라는 점을 기억합니다.']},
{id:'u7-types',title:'단계별 키·값 타입과 Streaming의 탭 구분 규칙',
 core:'Java API는 단계마다 키·값 타입을 제네릭으로 선언하지만, Hadoop Streaming은 모든 키·값이 텍스트이며 한 줄의 첫 번째 탭 앞이 키, 나머지가 값입니다.',
 detail:'표 6-1(p3–4)은 WordCount 기준으로 각 단계의 입출력을 정리합니다. InputFormat은 (LongWritable 오프셋, Text 한 줄)을 만들고, Map은 이를 받아 (Text 단어, IntWritable 1)을 방출합니다. 선택 단계인 Combiner는 (Text, Iterable&lt;IntWritable&gt;)를 받아 부분합을 내고, Partitioner는 (Text, IntWritable)을 받아 int 파티션 번호를 돌려줍니다. Sort·Group을 거치면 (Text, Iterable&lt;IntWritable&gt;)가 Reduce에 들어가 (Text, IntWritable 총합)이 나오고, OutputFormat이 탭 구분 텍스트 줄로 씁니다. 타입이 맞지 않으면 컴파일 때가 아니라 실행 시점 예외로 드러나는 경우가 많습니다. Streaming은 표준 입출력으로 바이트열을 주고받으므로 타입 선언이 없고, 대신 구분자 규칙을 코드가 직접 지켜야 합니다(p4).',
 compare:[['Map 입력','(LongWritable 오프셋, Text 한 줄)','InputFormat이 만든 레코드'],['Map 출력','(Text 단어, IntWritable 1)','WordCount mapper가 방출'],['Partitioner 출력','int 파티션 번호','값이 아니라 목적지 리듀서 번호'],['Reduce 입력','(Text, Iterable&lt;IntWritable&gt;)','같은 키 값들의 반복자(Java API 기준)'],['Streaming 한 줄','첫 탭 앞 = 키, 나머지 = 값','word\\t1 처럼 탭으로 구분']],
 caution:'Reduce 입력이 “값 목록(반복자)”인 것은 Java API 이야기입니다. Streaming reducer는 정렬된 줄을 한 줄씩 받습니다. Partitioner의 출력은 키·값이 아니라 정수 파티션 번호입니다. 타입 불일치는 대개 실행 중 예외로 나타난다는 점도 자주 묻는 포인트입니다.',
 refs:[R('ch6',[3,4,7,8])],
 code:String.raw`import re
import sys
TOKEN = re.compile(r"[A-Za-z가-힣0-9]+")
for line in sys.stdin:
    for token in TOKEN.findall(line.lower()):
        sys.stdout.write(token + "\t1\n")`,
 codeExplanation:'코드 6-1의 WordCount mapper(p7–8)입니다. 출력 한 줄 “단어 탭 1”에서 탭 앞의 단어가 키, 1이 값이 됩니다. 소문자로 바꾼 뒤 영문·한글·숫자 덩어리만 토큰으로 뽑습니다.',
 extra:'보충 설명: Writable 타입(LongWritable, Text, IntWritable)은 Hadoop이 네트워크·디스크로 주고받기 위해 직렬화하는 자료형입니다. 표 6-1은 이 타입 이름을 그대로 외우기보다 “오프셋·줄 → 단어·1 → 단어·반복자 → 단어·총합”의 흐름으로 이해하면 쉽습니다.',
 examples:['단계마다 들어오고 나가는 상자의 모양(키·값 타입)이 정해져 있고, Streaming에서는 그 상자가 “탭으로 나뉜 글자 한 줄”입니다.','“Hello world” 줄 → Map 입력 (0, Hello world) → Map 출력 hello 탭 1, world 탭 1 → Reduce 입력 hello: [1, …] → 출력 hello 탭 총합','Java API는 타입을 선언하고, Streaming은 선언 대신 첫 번째 탭 규칙을 코드가 지켜야 한다는 차이를 구별합니다.']},
{id:'u7-streaming',title:'Hadoop Streaming reducer: 키 경계 판별과 마지막 키 방출',
 core:'Streaming reducer는 키 순으로 정렬된 줄을 한 줄씩 받으므로, 이전 키를 기억했다가 키가 바뀔 때 결과를 내보내고 반복이 끝난 뒤 마지막 키를 반드시 한 번 더 내보내야 합니다.',
 detail:'6장 [AI 함정](p4)은 생성형 AI가 “같은 키의 값이 리스트로 묶여 온다”고 가정한 Streaming reducer를 자주 만든다고 경고합니다. 실제로는 정렬된 줄이 표준 입력으로 하나씩 들어오며, 키 경계 판별은 구현자의 책임입니다. 코드 6-1 reducer(p8)는 current_key와 total로 상태를 유지하고, 키가 바뀌면 이전 키의 합계를 출력한 뒤 초기화합니다. 반복이 끝난 뒤 if current_key is not None 블록이 마지막 키를 방출합니다. 실습은 클러스터 제출 전에 cat | mapper | sort -k1,1 | reducer 로컬 파이프로 먼저 검증하는데, 여기서 sort가 셔플의 정렬을 대신합니다. 두 결과가 다르면 원인은 분산 환경이 아니라 코드에 있습니다(p8). 클러스터 실행은 hadoop jar 스트리밍 jar에 -files, -input, -output, -mapper, -reducer를 주며, -D·-files 같은 제네릭 옵션은 Streaming 옵션보다 앞에 와야 합니다(p9).',
 compare:[['current_key','직전까지 처리하던 키','처음엔 None, 키가 바뀌면 갱신'],['키 변경 시','이전 키의 total 출력 후 초기화','if key != current_key 블록'],['종료 처리','반복 후 마지막 키 출력','빠지면 마지막 단어가 결과에서 사라짐'],['로컬 파이프 검증','sort로 셔플 정렬을 모사','cat … | mapper | sort -k1,1 | reducer'],['제네릭 옵션','-D, -files','Streaming 옵션(-input 등)보다 앞에 위치']],
 caution:'종료 처리(마지막 키 방출)가 없는 reducer는 오류 없이 실행되지만 마지막 키가 누락됩니다. 정렬되지 않은 입력을 넣으면 같은 키가 여러 번 출력될 수 있으므로 로컬 검증에서도 sort를 빼면 안 됩니다. 자료 표현: 6장 실습 경로와 잡 이름에 ch05(예: /user/bdp/ch05/input, ch05-wordcount)가 그대로 쓰여 있습니다. 장 번호와 다르지만 원문 표기입니다.',
 refs:[R('ch6',[4,7,8,9,12,13])],
 code:String.raw`import sys
current_key = None
total = 0
for line in sys.stdin:
    key, value = line.rstrip("\n").split("\t", 1)
    if key != current_key:
        if current_key is not None:
            sys.stdout.write(current_key + "\t" + str(total) + "\n")
        current_key = key
        total = 0
    total += int(value)
if current_key is not None:
    sys.stdout.write(current_key + "\t" + str(total) + "\n")`,
 codeExplanation:'코드 6-1 WordCount reducer(p8)입니다. 정렬된 “단어 탭 1” 줄을 읽으며 같은 단어가 이어지는 동안 total을 늘리고, 단어가 바뀌는 순간 직전 단어의 합계를 씁니다. 마지막 두 줄이 종료 처리입니다.',
 extra:'로컬 검증 명령(코드 6-2, p8): <strong>cat data/corpus.txt | python3 mapper.py | sort -k1,1 | python3 reducer.py | head -n 10</strong>. 클러스터 제출(코드 6-3, p9)은 hdfs dfs -rm -r -f로 이전 출력 디렉터리를 지운 뒤 hadoop jar "$STREAMING_JAR" -D mapreduce.job.reduces=2 -files mapper.py,reducer.py … 형태로 실행합니다. 출력 디렉터리가 남아 있으면 잡이 실패하므로 먼저 지웁니다(보충 설명).',
 examples:['줄 서서 들어오는 표를 세다가 이름이 바뀌면 앞사람 합계를 적고, 줄이 끝나면 마지막 사람 합계도 적는 방식입니다.','입력 a 1, a 1, b 1 → a에서 total=2 → b가 오면 “a 2” 출력, total=1 → 반복 종료 후 “b 1” 출력','Java Reducer는 값 반복자를 받지만 Streaming reducer는 줄 단위 입력이라 키 경계와 마지막 방출을 직접 구현해야 합니다.']},
{id:'u7-combiner',title:'Combiner: 맵측 축약과 결합법칙 판정',
 core:'Combiner는 맵 태스크 안에서 중간 결과를 미리 줄이는 선택적 구성요소이며, 프레임워크가 0회 이상 임의 횟수로 호출하므로 결합법칙이 성립하는 연산에만 쓸 수 있습니다.',
 detail:'맵 출력은 메모리 버퍼(mapreduce.task.io.sort.mb, 기본 100 MB)에 쌓이다가 임계 비율(mapreduce.map.sort.spill.percent, 기본 0.80)을 넘으면 디스크에 스필되고, 스필 파일은 io.sort.factor(기본 10)개씩 병합됩니다. 리듀서는 기본 5개 스레드로 병렬 페치합니다(p4). Combiner는 Reducer와 인터페이스가 같지만 맵측에서 스필 기록 직전·병합 시점에 실행되며, 호출 여부와 횟수는 프레임워크가 정합니다. 그래서 적용 여부와 상관없이 최종 결과가 같아야 하고, 이는 결합법칙 요구로 환원됩니다. 표 6-2(p5)에 따르면 합계·개수·최대·최소·DISTINCT는 사용 가능, 평균과 중앙값·분위수는 불가, 문자열 연결은 조건부입니다. 평균은 (합, 개수) 쌍으로 바꾸면 합계 연산이 되어 Combiner를 쓸 수 있습니다. 실습 측정에서는 Combiner 적용 후 셔플 레코드가 8,930천에서 742천으로 91.7% 줄었습니다(p6).',
 compare:[['합계·개수·최대·최소','결합법칙 성립','Combiner 사용 가능(개수는 부분합을 내도록 값 의미 통일)'],['평균','결합법칙 미성립','10, 20, 60 평균 30 ≠ (15와 60의 평균) 37.5 → (합, 개수)로 바꾸면 가능'],['중앙값·분위수','결합법칙 미성립','전량 셔플하거나 t-digest 같은 근사 사용'],['문자열 연결','결합 성립, 교환 미성립','조건부. 순서가 필요하면 정렬 키를 값에 포함'],['카운터 변화','Map output records 그대로','감소는 Reduce input records에서 관측']],
 caution:'판정 기준은 “교환법칙”이 아니라 “결합법칙”입니다(p5). Combiner를 넣어도 Map 함수는 그대로라 Map output records는 변하지 않고 Reduce input records가 줄어듭니다. 정확성 검증은 실행 시간이 아니라 적용 전후 출력을 정렬해 diff로 비교하는 것입니다(p11, 퀴즈 4번). 자료 표현: 표 6-2는 개수(COUNT)를 “사용 가능”으로 두면서도 대응 방법에 “부분합을 방출하도록 값 의미 통일”을 적어 둡니다. 1을 세는 Combiner를 그대로 쓰면 안 되고 부분 개수를 더하도록 구현해야 한다는 뜻으로 읽습니다.',
 refs:[R('ch6',[4,5,6,9,11,13])],
 code:String.raw`hadoop jar "$STREAMING_JAR" \
  -D mapreduce.job.name=ch05-wordcount-combiner \
  -D mapreduce.job.reduces=2 \
  -files mapper.py,reducer.py \
  -input  /user/bdp/ch05/input/corpus.txt \
  -output /user/bdp/ch05/out-wordcount-comb \
  -mapper   "python3 mapper.py" \
  -combiner "python3 reducer.py" \
  -reducer  "python3 reducer.py"`,
 codeExplanation:'코드 6-6(p11)의 Combiner 적용 잡입니다. 합계는 결합법칙이 성립하므로 reducer.py를 -combiner로 그대로 재사용합니다. Java에서는 job.setCombinerClass(SumReducer.class)가 같은 역할입니다(p9).',
 extra:'Combiner 효과 확인 카운터(p8 STEP 6, p11): Map output records, Combine input·output records, Reduce input records, Reduce shuffle bytes. 적용 전후 Reduce input records 비율이 곧 셔플 전송 축소율입니다. 그림 6-3 예시: 미적용 시 (the,1) 3개가 전송되지만 적용 시 (the,3) 1개만 전송됩니다.',
 examples:['교실별로 먼저 표를 세어 합계만 본부로 보내면 운반할 종이가 줄어드는 것과 같습니다.','맵 태스크 안에서 (the,1)(the,1)(the,1) → Combiner → (the,3) 1개만 셔플 → 리듀서가 다른 맵의 부분합과 더함','Combiner는 “최적화”일 뿐이라 몇 번 실행되든(0번이어도) 결과가 같아야 합니다. 평균을 그대로 Combiner로 쓰면 결과가 달라집니다.']},
{id:'u7-partitioner',title:'Partitioner와 데이터 스큐, KeyFieldBasedPartitioner',
 core:'Partitioner는 중간 키가 갈 리듀서를 정하며, 기본 HashPartitioner는 키 해시값을 리듀서 수로 나눈 나머지를 쓰므로 특정 키가 몰리면 리듀서 하나가 잡 전체를 늦추는 데이터 스큐가 생깁니다.',
 detail:'키가 고르게 분포하면 HashPartitioner로 부하가 고르게 나뉘지만, 빈도가 압도적인 키가 있으면 그 키를 맡은 리듀서가 늦게 끝나 잡 완료가 지연됩니다(p5–6). 대응책은 두 가지입니다. 복합 키를 만들고 KeyFieldBasedPartitioner로 파티션 기준 필드만 지정하거나, 빈도가 높은 키에 임의 접미사를 붙여 흩은 뒤 2차 잡에서 다시 집계합니다. 코드 6-4(p9–10)의 웹 로그 집계는 mapper가 “상태코드 탭 경로 탭 1”을 내보내고, stream.num.map.output.key.fields=2로 앞 두 필드를 키로, keypartitioner.options=-k1,1로 첫 필드(상태코드)만 파티션 기준으로 삼아 같은 상태코드가 같은 리듀서에 모이게 합니다. 형식이 맞지 않는 줄은 버리되 표준 오류에 reporter:counter:그룹,카운터,증가값을 출력해 사용자 정의 카운터로 셉니다(p9–10).',
 compare:[['HashPartitioner','기본값. 키 해시 % 리듀서 수','키 분포가 고르면 부하 균등, 치우치면 스큐'],['KeyFieldBasedPartitioner','복합 키 중 지정 필드로만 파티션','-k1,1 → 첫 필드(상태코드) 기준'],['임의 접미사 + 2차 잡','핫 키를 여러 키로 흩음','1차에서 분산 집계, 2차에서 재집계'],['reporter:counter','Streaming 사용자 정의 카운터','표준 오류에 출력, 잡 요약에 집계']],
 caution:'Partitioner는 “리듀서 수”를 정하는 것이 아니라 각 키의 “목적지 리듀서”를 정합니다(리듀서 수는 mapreduce.job.reduces). 사용자 정의 카운터는 표준 출력이 아니라 표준 오류로 써야 합니다. 표준 출력에 쓰면 결과 데이터에 섞입니다. reporter:status:메시지는 태스크 상태를 갱신해 장시간 출력이 없는 태스크의 타임아웃 종료를 막는 데도 쓰입니다(p10).',
 refs:[R('ch6',[3,5,6,9,10,13])],
 code:String.raw`hadoop jar "$STREAMING_JAR" \
  -D mapreduce.job.reduces=3 \
  -D stream.num.map.output.key.fields=2 \
  -D mapreduce.map.output.key.field.separator=$'\t' \
  -D mapreduce.partition.keypartitioner.options=-k1,1 \
  -files status_mapper.py,reducer.py \
  -mapper  "python3 status_mapper.py" \
  -combiner "python3 reducer.py" \
  -reducer "python3 reducer.py" \
  -partitioner org.apache.hadoop.mapred.lib.KeyFieldBasedPartitioner`,
 codeExplanation:'코드 6-4(p9–10)를 발췌했습니다(-input·-output 줄 생략). 키는 (상태코드, 경로) 두 필드이지만 파티션은 첫 필드로만 나눠, 같은 상태코드의 모든 경로가 같은 리듀서에 모입니다.',
 extra:'mapper(p9)는 공통 로그 형식 정규식에 맞지 않는 줄에서 <strong>sys.stderr.write("reporter:counter:ch05,MALFORMED_LINE,1\\n")</strong>를 출력하고 건너뜁니다. 버린 줄 수를 데이터 품질 지표로 남기는 방법입니다.',
 examples:['택배를 지역 번호로 창고에 나누는 규칙입니다. 한 지역에만 택배가 몰리면 그 창고만 밤새 일합니다(스큐).','리듀서 3개, 키 (200, /index) → 첫 필드 200의 해시로 리듀서 결정 → (200, /about)도 같은 리듀서로 이동','파티션 기준(상태코드)과 정렬·그룹 키(상태코드+경로)를 다르게 둘 수 있다는 점이 핵심입니다.']},
{id:'u7-patterns',title:'대표 패턴 4종(집계·조인·정렬·역색인)과 MapReduce의 한계',
 core:'MapReduce 설계의 핵심은 중간 키를 무엇으로 정의하느냐이며, 집계·조인·정렬·역색인 4개 패턴으로 대부분의 문제를 표현합니다. 반복 작업에서는 매 잡마다 HDFS를 왕복하는 한계가 있습니다.',
 detail:'표 6-3(p6–7)에 따르면 집계는 (그룹 키, 부분값)을 내보내 합·개수·최대·최소를 누적하며 Combiner 효과가 가장 큽니다. 리듀스측 조인은 (조인 키, 출처 태그 + 레코드)를 내보내 리듀서에서 태그별로 분류해 교차 결합하고, 한쪽이 작으면 분산 캐시를 쓰는 맵측 조인이 유리합니다. 전역 정렬은 (정렬 키, 레코드)를 내보내고 리듀서는 값을 그대로 출력하는데, MapReduce는 파티션 내부 정렬만 보장하므로 리듀서가 2개 이상이면 TotalOrderPartitioner로 구간을 나눠야 파일 간 순서가 맞습니다. 역색인은 (단어, 문서 식별자)를 내보내 포스팅 목록을 만듭니다. 6장 2.4(p7)는 한 잡의 출력이 반드시 HDFS에 기록되어 반복 알고리즘에서 디스크 입출력과 잡 기동 비용이 누적되고, Map·Reduce 두 단계 고정이라 여러 잡을 사슬로 이어야 한다는 한계를 들고, Spark가 메모리 유지·지연 평가(DAG)·다양한 연산자로 이를 개선한다고 설명합니다.',
 compare:[['집계','(그룹 키, 부분값)','상태코드별 요청 수, 일자별 매출. Combiner 효과 최대'],['조인(리듀스측)','(조인 키, 출처 태그 + 레코드)','사용자 정보 + 주문 이력. 작은 쪽은 분산 캐시 맵측 조인'],['정렬(전역)','(정렬 키, 레코드 본문)','리듀서 2개 이상이면 TotalOrderPartitioner 필요'],['역색인','(단어, 문서 식별자)','검색 인덱스. 불용어는 미리 제거']],
 caution:'“리듀서를 여러 개 두면 전역 정렬이 자동으로 된다”는 흔한 오해입니다. 리듀서가 3개면 파일 3개는 각각 정렬되어 있어도 이어 붙이면 정렬되어 있지 않습니다. 전역 순서가 필요하면 리듀서 1개 또는 표본 추출로 경계를 정하는 TotalOrderPartitioner를 씁니다(p7). Spark로 가도 셔플·파티셔닝·스큐 문제는 그대로 남는다는 점도 6장이 강조합니다. 스파크 자체 내용(RDD 등)은 기말 범위 밖입니다.',
 refs:[R('ch6',[2,6,7,12])],code:'',codeExplanation:'',
 extra:'6장 [프로젝트 연결](p7): 역색인 구현은 11주차 엘라스틱 스택(ELK)의 역색인과 같은 원리이고, 집계 패턴은 12주차 Spark 재구현 실습의 성능 비교 기준선으로 쓰인다고 안내합니다.',
 examples:['문제를 보면 “무엇을 키로 모을까?”부터 정합니다. 매출이면 날짜, 조인이면 사용자 ID, 정렬이면 정렬 기준, 검색이면 단어입니다.','사용자 파일(U, 이름) + 주문 파일(O, 상품) → 둘 다 (사용자ID, 태그+레코드)로 방출 → 리듀서에서 U와 O를 나눠 교차 결합','파티션 내부 정렬과 전역 정렬, 리듀스측 조인과 맵측(분산 캐시) 조인을 구별합니다.']},
{id:'u7-inverted',title:'역색인(Inverted Index) MapReduce: 단어 → 문서 목록',
 core:'역색인은 단어마다 그 단어가 나온 문서(위치)와 빈도를 모은 자료구조이며, mapper가 (단어, 문서 정보)를 내보내고 셔플이 단어별로 모으면 reducer가 포스팅 목록을 만듭니다.',
 detail:'수업 슬라이드(스파크 개요 p3)는 역색인을 “빠른 검색을 위해 텍스트 문서의 위치 정보를 저장하는 자료구조”로 정의하고 D1 “i love kunsan”, D2 “i love kunsan university”에서 university → D2처럼 단어별 문서 목록을 보여 줍니다. p4는 D1 “java resource java class”, D2 “java travel resource”에서 Map이 java → (D1,2), resource → (D1,1)처럼 문서별 빈도를 내고, Shuffle and Sort 후 Reduce에서 java → {(D1,2), (D2,1)}을 만드는 흐름입니다. p6–13의 mapper는 한 줄(=문서)을 split하고 frequency 딕셔너리로 단어 수를 센 뒤 “단어 탭 줄내용:빈도”를 출력합니다. p14–16의 reducer는 last_key와 리스트 a로 같은 키의 값을 모으다가 키가 바뀌면 쉼표로 이어 출력하고, 마지막 키도 종료 후 출력합니다. 교재 6장 코드 6-5(p10)는 방식이 조금 달라, 환경 변수 mapreduce_map_input_file에서 파일명을 얻어 (단어, 문서명)을 내보내고 reducer가 문서별 빈도를 세어 문서명:빈도;문서명:빈도 목록을 만듭니다.',
 compare:[['슬라이드 mapper','줄 안에서 단어 빈도를 먼저 셈','java 탭 java resource java class:2 (문서 = 줄 내용)'],['교재 코드 6-5 mapper','빈도를 세지 않고 (단어, 파일명)만 방출','문서명은 mapreduce_map_input_file 환경 변수에서 얻음'],['슬라이드 reducer','같은 키의 값을 쉼표로 이어 붙임','java 탭 java resource java class:2,java travel resource:1'],['교재 코드 6-5 reducer','문서별 등장 횟수를 세어 목록 구성','문서명:빈도;문서명:빈도 형식, WordCount reducer 재사용 불가']],
 caution:'역색인의 맵 출력 값은 정수가 아니라 문서 정보이므로 WordCount reducer를 Combiner로 지정하면 값 파싱 단계에서 실패합니다(6장 p11 [AI 함정]). Combiner를 쓰려면 값을 (단어, 문서명:1)로 바꾸고 같은 문서명끼리만 더하는 별도 Combiner를 구현해야 합니다. 자료 표현: 슬라이드 p4 도식은 값을 (D1,2)처럼 문서 ID로 표기하지만 실제 슬라이드 코드는 줄 내용 전체를 문서 식별자로 씁니다. 또 같은 키 안에서 값의 순서는 보장되지 않아 p16 출력의 resource는 “java travel resource:1”이 먼저 나옵니다. 불용어는 포스팅 목록이 과대해지므로 미리 제거합니다(6장 p7).',
 refs:[R('spark',[3,4,5,6,7,13,14,15,16]),R('ch6',[7,8,10,11])],
 code:String.raw`import sys
for line in sys.stdin:
    line = line.strip()
    keys = line.split()
    frequency = {}
    for word in keys:
        count = frequency.get(word, 0)
        frequency[word] = count+1
    for f in frequency:
        key = f
        values = line + ":" + str(frequency[f])
        print("{0}\t{1}".format(key, values))`,
 codeExplanation:'슬라이드 p6–13의 역색인 mapper(첫 줄 #!/usr/bin/env python과 빈 줄 생략)입니다. 입력 “java resource java class”에서 frequency = {java:2, resource:1, class:1}이 되고, java 탭 java resource java class:2 등 3줄이 출력됩니다. reducer(p14–16)는 정렬된 입력을 읽으며 last_key == key이면 a.append(value), 키가 바뀌면 ",".join(a)로 이어 출력한 뒤 a = [value]로 다시 시작하고, 반복이 끝나면 마지막 키를 출력합니다.',
 extra:'최종 출력(슬라이드 p16): class → java resource java class:1 / java → java resource java class:2,java travel resource:1 / resource → java travel resource:1,java resource java class:1 / travel → java travel resource:1. 교재 6장 STEP 4(p8)는 같은 과제를 “입력 파일명을 환경 변수에서 읽어 (단어, 문서명) 쌍을 방출”하는 방식으로 설명합니다.',
 examples:['책 뒤의 “찾아보기”처럼 단어를 펼치면 그 단어가 나온 문서와 횟수가 바로 나오는 목록입니다.','D1 java resource java class, D2 java travel resource → Map: java (D1,2), java (D2,1) … → 셔플·정렬 → Reduce: java {(D1,2),(D2,1)}, travel {(D2,1)}','WordCount는 단어 → 총 횟수 하나, 역색인은 단어 → 문서별 목록입니다. 값이 정수가 아니므로 WordCount reducer를 Combiner로 재사용할 수 없습니다.']}
]});

Object.assign(window.BEGINNER_LESSONS,{
'u7-model':{
 intro:'MapReduce는 아주 큰 파일을 여러 컴퓨터가 나눠 처리하는 방법입니다. 우리가 쓰는 코드는 “한 조각을 어떻게 처리할지(Map)”와 “같은 키끼리 모인 것을 어떻게 합칠지(Reduce)” 두 가지뿐이고, 나누기·옮기기·정렬하기·실패 시 다시 하기는 Hadoop이 대신합니다.',
 terms:[['입력 스플릿','맵 태스크 하나가 처리할 입력의 논리적 범위입니다. 스플릿 개수만큼 맵 태스크가 생깁니다.'],['HDFS 블록','HDFS가 파일을 실제로 나눠 저장하는 물리 단위로 기본 128 MB입니다.'],['데이터 지역성','데이터가 저장된 노드에서 맵 태스크를 실행해 네트워크 전송을 없애는 것입니다.'],['파티션','중간 키·값이 어느 리듀서로 갈지 정한 구역입니다.'],['셔플','맵 출력이 리듀서에 도착할 때까지의 전 과정(파티션·정렬·병합·전송)입니다.'],['part-r-NNNNN','리듀서마다 HDFS에 하나씩 생기는 출력 파일 이름입니다.']],
 example:'보충 예시 · 512 MB 텍스트를 리듀서 2개로 단어 세기',
 steps:['512 MB 파일이 128 MB 스플릿 4개로 나뉘어 맵 태스크 4개가 동시에 실행됩니다.','각 맵은 줄마다 (단어, 1)을 내보내고, 메모리 버퍼에서 파티션 번호를 붙이고 키 순으로 정렬합니다.','리듀서 2개가 각자 자기 파티션만 HTTP로 가져와 병합합니다(셔플).','같은 단어의 값이 묶여 Reduce 함수로 들어가고 합계가 part-r-00000, part-r-00001에 저장됩니다.'],
 result:'코드는 Map과 Reduce만 쓰고 나머지는 프레임워크가 처리합니다. 실행 시간이 가장 많이 드는 곳은 셔플이므로, 성능을 높이려면 셔플로 보내는 양부터 줄입니다.'},
'u7-types':{
 intro:'각 단계는 정해진 모양의 데이터를 받고 내보냅니다. Java로 짜면 이 모양(타입)을 코드에 적어야 하고, 파이썬 Streaming으로 짜면 모든 것이 글자 한 줄이므로 “첫 번째 탭 앞은 키, 뒤는 값”이라는 약속만 지키면 됩니다.',
 terms:[['LongWritable','줄이 파일의 몇 번째 바이트에서 시작하는지(오프셋)를 담는 Hadoop 정수 타입입니다.'],['Text','Hadoop의 문자열 타입입니다. 한 줄 또는 단어를 담습니다.'],['IntWritable','Hadoop의 정수 타입입니다. WordCount의 1이나 합계를 담습니다.'],['Iterable(반복자)','같은 키에 모인 값들을 하나씩 꺼내 볼 수 있는 묶음입니다.'],['구분자(탭)','Streaming에서 키와 값을 나누는 글자입니다. 첫 번째 탭이 기준입니다.']],
 example:'보충 예시 · “Big data big” 한 줄의 여행',
 steps:['InputFormat이 (0, "Big data big")을 만듭니다. 0은 오프셋, 뒤는 줄 내용입니다.','mapper가 소문자로 바꿔 big 탭 1, data 탭 1, big 탭 1을 출력합니다.','정렬·그룹을 거쳐 big에는 [1, 1], data에는 [1]이 모입니다.','reducer가 big 탭 2, data 탭 1을 출력합니다.'],
 result:'표 6-1은 “오프셋·줄 → 단어·1 → 단어·값 묶음 → 단어·총합”의 흐름으로 외우면 됩니다. Partitioner만은 값이 아닌 파티션 번호(int)를 내놓습니다.',
 lines:['정규식 모듈을 불러옵니다.','표준 입력과 출력을 쓰기 위해 sys 모듈을 불러옵니다.','영문·한글·숫자가 이어진 덩어리를 토큰으로 찾는 패턴을 만듭니다.','표준 입력에서 한 줄씩 읽습니다.','줄을 소문자로 바꾼 뒤 패턴에 맞는 토큰을 모두 찾아 하나씩 처리합니다.','“토큰 탭 1”을 출력합니다. 탭 앞이 키, 1이 값입니다.']},
'u7-streaming':{
 intro:'Streaming reducer는 “같은 단어끼리 묶인 목록”을 받지 않습니다. 단어 순으로 정렬된 줄이 하나씩 들어올 뿐입니다. 그래서 직전 단어를 기억하고 있다가 단어가 바뀌는 순간 앞 단어의 결과를 출력해야 하고, 입력이 끝나면 마지막 단어도 잊지 말고 출력해야 합니다.',
 terms:[['current_key','지금까지 합계를 세고 있던 단어입니다. 처음에는 None입니다.'],['키 경계','정렬된 입력에서 단어가 바뀌는 지점입니다.'],['종료 처리','반복문이 끝난 뒤 마지막 단어의 합계를 출력하는 부분입니다.'],['로컬 파이프 검증','cat | mapper | sort | reducer로 클러스터 없이 논리를 확인하는 방법입니다.'],['제네릭 옵션','-D, -files처럼 hadoop 명령 전체에 적용되는 옵션입니다. Streaming 옵션보다 앞에 둡니다.']],
 example:'보충 예시 · 정렬된 입력 apple 1, apple 1, kiwi 1',
 steps:['첫 줄 apple: current_key가 None이므로 출력 없이 current_key=apple, total=0으로 바꾸고 1을 더합니다.','둘째 줄 apple: 키가 같으므로 total이 2가 됩니다.','셋째 줄 kiwi: 키가 바뀌었으므로 apple 탭 2를 출력하고 current_key=kiwi, total=1이 됩니다.','입력이 끝나면 종료 처리로 kiwi 탭 1을 출력합니다.'],
 result:'종료 처리가 없으면 kiwi가 결과에서 사라집니다. AI가 만든 reducer를 볼 때는 “이전 키 변수”와 “마지막 키 출력”이 있는지 먼저 확인합니다.',
 lines:['표준 입출력을 위해 sys를 불러옵니다.','처리 중인 키를 None으로 시작합니다.','현재 키의 합계를 0으로 시작합니다.','정렬된 입력을 한 줄씩 읽습니다.','줄 끝 줄바꿈을 지우고 첫 번째 탭 기준으로 키와 값을 나눕니다.','새 줄의 키가 처리 중인 키와 다르면(키 경계) 아래를 실행합니다.','처음 줄이 아니라면(이전 키가 있다면)','이전 키와 그 합계를 탭으로 구분해 출력합니다.','처리 중인 키를 새 키로 바꿉니다.','새 키의 합계를 0으로 초기화합니다.','현재 줄의 값을 정수로 바꿔 합계에 더합니다.','반복이 끝난 뒤 처리하던 키가 남아 있으면','마지막 키와 합계를 출력합니다(종료 처리).']},
'u7-combiner':{
 intro:'Combiner는 맵 쪽에서 미리 합쳐 두는 “작은 리듀서”입니다. 네트워크로 보내는 양이 줄어 빨라지지만, Hadoop이 Combiner를 몇 번 부를지(0번일 수도) 마음대로 정하기 때문에, 미리 합쳐도 결과가 같은 연산에만 써야 합니다.',
 terms:[['스필(spill)','맵 출력 버퍼가 임계치(기본 80%)를 넘어 디스크에 기록되는 것입니다.'],['결합법칙','묶는 순서를 바꿔도 결과가 같은 성질입니다. (a+b)+c = a+(b+c).'],['교환법칙','순서를 바꿔도 결과가 같은 성질입니다. a+b = b+a.'],['(합, 개수) 쌍','평균을 Combiner로 처리하기 위해 값을 합계와 개수로 표현하는 방법입니다.'],['Reduce input records','리듀서에 들어온 레코드 수 카운터로, Combiner 효과가 나타나는 곳입니다.']],
 example:'보충 예시 · 평균에 Combiner를 잘못 쓰면',
 steps:['값 10, 20, 60의 진짜 평균은 30입니다.','Combiner가 10, 20을 먼저 평균내 15를 만들면 리듀서는 15와 60의 평균 37.5를 계산합니다.','값을 (합, 개수)로 바꿔 Combiner가 (30, 2)를 만들고 다른 쪽 (60, 1)과 더하면 (90, 3)이 됩니다.','리듀서가 마지막에 90 ÷ 3 = 30을 계산하면 정답이 나옵니다.'],
 result:'Combiner 가능 여부는 결합법칙으로 판정합니다. 적용했으면 전후 출력을 정렬해 diff로 같은지 확인합니다.',
 lines:['스트리밍 jar로 Hadoop 잡을 실행합니다.','잡 이름을 ch05-wordcount-combiner로 지정합니다.','리듀서를 2개로 지정합니다.','mapper.py와 reducer.py를 각 태스크 노드에 배포합니다.','입력 파일 경로를 지정합니다.','출력 디렉터리를 지정합니다(미리 없어야 함).','mapper 명령을 지정합니다.','reducer.py를 Combiner로 재사용합니다. 합계는 결합법칙이 성립하기 때문입니다.','같은 reducer.py를 최종 리듀서로 지정합니다.']},
'u7-partitioner':{
 intro:'리듀서가 여러 개면 각 키를 어느 리듀서에 보낼지 정해야 합니다. 그 규칙이 Partitioner입니다. 기본 규칙은 키의 해시값을 리듀서 수로 나눈 나머지라서, 한 키가 엄청 많으면 그 키를 받은 리듀서 하나만 오래 일하게 됩니다.',
 terms:[['HashPartitioner','키 해시값 % 리듀서 수로 목적지를 정하는 기본 Partitioner입니다.'],['데이터 스큐','특정 키에 데이터가 몰려 리듀서 간 부하가 크게 차이 나는 현상입니다.'],['복합 키','상태코드+경로처럼 여러 필드로 만든 키입니다.'],['KeyFieldBasedPartitioner','복합 키의 일부 필드만으로 파티션을 정하는 Partitioner입니다.'],['사용자 정의 카운터','reporter:counter:그룹,이름,증가값을 표준 오류에 출력해 세는 값입니다.']],
 example:'보충 예시 · 상태코드별 로그 집계',
 steps:['mapper가 “200 탭 /index 탭 1”처럼 상태코드·경로·1을 출력합니다.','key.fields=2 설정으로 앞 두 필드(200, /index)가 키가 됩니다.','keypartitioner.options=-k1,1로 첫 필드 200만 보고 리듀서를 고릅니다.','결과적으로 상태코드 200의 모든 경로가 한 리듀서에 모여 집계됩니다.'],
 result:'Partitioner는 “어디로 보낼지”를 정합니다. 키가 몰리면 복합 키·필드 지정 파티션이나 접미사 분산 후 재집계로 스큐를 줄입니다.',
 lines:['스트리밍 jar로 잡을 실행합니다.','리듀서를 3개로 지정합니다.','맵 출력의 앞 2개 필드를 키로 봅니다.','키 필드 구분자를 탭으로 지정합니다.','파티션 기준을 첫 번째 필드(상태코드)로 한정합니다.','상태코드 mapper와 reducer 파일을 배포합니다.','상태코드 mapper를 지정합니다.','reducer.py를 Combiner로도 사용합니다.','최종 reducer를 지정합니다.','필드 기반 Partitioner를 사용하도록 지정합니다.']},
'u7-patterns':{
 intro:'MapReduce 문제는 대부분 네 가지 틀(집계·조인·정렬·역색인)에 들어맞습니다. 어떤 틀인지 알아보면 “맵에서 무엇을 키로 내보낼지”가 바로 정해집니다.',
 terms:[['집계','그룹별로 합·개수·최대·최소를 구하는 패턴입니다.'],['리듀스측 조인','두 데이터를 같은 조인 키로 리듀서에 모아 합치는 패턴입니다. 값에 출처 태그를 붙입니다.'],['분산 캐시 맵측 조인','작은 쪽 데이터를 각 맵에 복사해 맵에서 바로 조인하는 방법입니다.'],['TotalOrderPartitioner','표본으로 구간 경계를 정해 리듀서 간에도 순서를 맞추는 Partitioner입니다.'],['지연 평가(DAG)','Spark가 변환을 모아 두었다가 실행 직전에 그래프로 최적화하는 방식입니다(6장 2.4 소개 수준).']],
 example:'보충 예시 · 같은 데이터, 다른 질문',
 steps:['“날짜별 매출 합계”는 집계: 키 = 날짜, 값 = 금액.','“회원 정보와 주문 결합”은 조인: 키 = 회원ID, 값 = 출처 태그 + 레코드.','“금액 순 전체 정렬”은 정렬: 키 = 금액, 리듀서가 여러 개면 TotalOrderPartitioner.','“어떤 단어가 어느 문서에”는 역색인: 키 = 단어, 값 = 문서 식별자.'],
 result:'패턴 선택 = 중간 키 선택입니다. 반복 계산이 많으면 매 잡이 HDFS를 왕복하는 MapReduce의 한계가 커지고, 이것이 Spark로 넘어가는 근거입니다.'},
'u7-inverted':{
 intro:'역색인은 “단어 → 그 단어가 있는 문서들” 목록입니다. 검색창에 단어를 넣으면 모든 문서를 훑지 않고 이 목록만 보면 되니 빠릅니다. MapReduce로 만들면 mapper가 단어별로 문서 정보를 내보내고, 셔플이 같은 단어끼리 모아 주며, reducer가 그것을 한 줄 목록으로 묶습니다.',
 terms:[['역색인','단어를 키로, 문서 위치·빈도를 값으로 저장한 검색용 자료구조입니다.'],['포스팅 목록','한 단어에 대해 등장한 문서와 빈도를 나열한 목록입니다.'],['frequency 딕셔너리','슬라이드 mapper가 한 줄 안의 단어 수를 세는 사전입니다.'],['last_key와 a','슬라이드 reducer가 직전 키와 그 키의 값 목록을 기억하는 변수입니다.'],['mapreduce_map_input_file','교재 코드 6-5에서 현재 맵 입력 파일 경로를 알려 주는 환경 변수입니다.'],['불용어','the, a처럼 너무 흔해 포스팅 목록만 키우는 단어입니다.']],
 example:'보충 예시 · D1 java resource java class, D2 java travel resource',
 steps:['mapper가 D1에서 java 탭 D1줄:2, resource 탭 D1줄:1, class 탭 D1줄:1을 출력합니다.','mapper가 D2에서 java 탭 D2줄:1, travel 탭 D2줄:1, resource 탭 D2줄:1을 출력합니다.','셔플·정렬로 class, java, java, resource, resource, travel 순서로 reducer에 도착합니다.','reducer가 같은 키의 값을 쉼표로 이어 java 탭 D1줄:2,D2줄:1 같은 줄을 출력합니다.'],
 result:'WordCount는 단어 → 숫자 하나, 역색인은 단어 → 문서 목록입니다. 값이 숫자가 아니므로 WordCount reducer를 그대로 Combiner나 reducer로 쓸 수 없습니다.',
 lines:['표준 입출력을 위해 sys를 불러옵니다.','표준 입력에서 한 줄(=문서 하나)씩 읽습니다.','줄 앞뒤 공백과 줄바꿈을 제거합니다.','공백 기준으로 단어 목록 keys를 만듭니다.','이 줄의 단어 빈도를 셀 빈 딕셔너리를 만듭니다.','단어를 하나씩 꺼냅니다.','그 단어의 지금까지 개수를 가져옵니다. 없으면 0입니다.','개수에 1을 더해 저장합니다.','이 줄에 나온 서로 다른 단어마다 반복합니다.','출력할 키를 그 단어로 정합니다.','값을 “줄 내용:빈도” 문자열로 만듭니다.','“단어 탭 줄내용:빈도”를 출력합니다.']}
});
for(const t of C.weeks.at(-1).topics){const l=window.BEGINNER_LESSONS[t.id];t.professorNotes=t.professorNotes||[];t.beginnerText=[l.intro,l.terms.flat().join(' '),l.example,...l.steps,l.result,...(l.lines||[])].join(' ');}

const O=(text,reason,correct=false)=>({text,reason,correct});
C.questions.push(
{id:'f7-p01',week:U,topic:'u7-model',difficulty:'기초',prompt:'6장 기준으로 입력 스플릿과 HDFS 블록의 관계를 가장 정확하게 설명한 것은?',
 options:[O('스플릿과 블록은 같은 개념이므로 크기도 항상 같다.','6장은 블록은 물리 저장 단위, 스플릿은 맵 태스크의 논리 범위라고 구별합니다.'),
 O('블록은 물리 저장 단위, 스플릿은 맵 태스크 하나가 맡는 논리 범위이며, 둘을 맞추면 데이터 지역성을 얻는다.','p2의 설명 그대로입니다. 크기를 맞추는 이유는 데이터 지역성 확보입니다.',true),
 O('스플릿 수는 리듀스 태스크 수를 결정한다.','스플릿 수는 맵 태스크 수를 결정합니다.'),
 O('스플릿은 HDFS가 복제하는 단위이다.','복제는 블록 단위 저장의 이야기이며 스플릿은 논리 범위입니다.'),
 O('스플릿 크기를 블록과 맞추는 목적은 리듀서 수를 줄이기 위해서이다.','목적은 네트워크 전송을 없애는 데이터 지역성입니다.')],
 answer:1,explanation:'입력 스플릿은 맵 태스크 단위의 논리 분할이고 블록(기본 128 MB)은 물리 저장 단위입니다. 일치시키면 맵 태스크를 데이터가 있는 노드에 배치할 수 있습니다(6장 p2–3).',refs:[R('ch6',[2,3])]},
{id:'f7-p02',week:U,topic:'u7-streaming',difficulty:'적용',prompt:'Streaming reducer에서 반복문 뒤의 if current_key is not None: 블록을 지우고 정렬된 입력 apple 1, apple 1, kiwi 1을 넣으면 출력은?',
 options:[O('apple 2와 kiwi 1이 모두 출력된다.','종료 처리를 지우면 마지막 키 kiwi는 출력되지 않습니다.'),
 O('아무것도 출력되지 않는다.','kiwi가 들어올 때 키 경계에서 apple 2는 출력됩니다.'),
 O('apple 1, apple 1, kiwi 1이 그대로 출력된다.','reducer는 합계를 내며 입력을 그대로 복사하지 않습니다.'),
 O('apple 2만 출력되고 kiwi 1은 누락된다.','kiwi는 키 경계가 다시 오지 않아 반복 안에서 출력되지 않고, 종료 처리가 없어 누락됩니다.',true),
 O('kiwi가 처리되지 않았으므로 잡이 예외로 실패한다.','오류 없이 끝나며 결과만 조용히 빠집니다. 그래서 더 위험합니다.')],
 answer:3,explanation:'Streaming reducer는 키가 바뀔 때만 이전 키를 출력하므로 마지막 키는 반복 후 종료 처리로 내보내야 합니다(6장 p4, p8, 퀴즈 3번).',refs:[R('ch6',[4,8,13])]},
{id:'f7-p03',week:U,topic:'u7-combiner',difficulty:'적용',prompt:'다음 중 Combiner로 그대로 적용하면 최종 결과가 달라질 수 있어, 값을 (합, 개수) 쌍으로 바꿔야 하는 연산은?',
 options:[O('평균(AVG)','결합법칙이 성립하지 않아 10, 20, 60의 평균 30이 37.5로 어긋날 수 있습니다. (합, 개수)로 바꾸면 해결됩니다.',true),
 O('합계(SUM)','합계는 결합법칙이 성립해 그대로 사용 가능합니다.'),
 O('최댓값(MAX)','최대·최소는 결합법칙이 성립해 사용 가능합니다.'),
 O('집합 합집합(DISTINCT)','표 6-2에서 사용 가능으로 분류됩니다.'),
 O('최솟값(MIN)','최소는 결합법칙이 성립합니다.')],
 answer:0,explanation:'표 6-2에서 평균은 결합법칙 미성립으로 사용 불가이며, (합, 개수)로 표현하면 합계 연산이 되어 Combiner를 쓸 수 있습니다(6장 p5).',refs:[R('ch6',[5])]},
{id:'f7-p04',week:U,topic:'u7-combiner',difficulty:'심화',prompt:'WordCount 잡에 Combiner를 추가한 뒤 잡 카운터를 비교했을 때 6장 설명과 일치하는 관찰은?',
 options:[O('Map output records가 크게 줄어든다.','Map 함수는 바뀌지 않으므로 Map output records는 동일합니다.'),
 O('Reduce input groups가 크게 줄어든다.','서로 다른 키 수는 변하지 않으므로 그룹 수는 같습니다.'),
 O('출력 단어별 합계가 Combiner 적용 전보다 작아진다.','합계는 결합법칙이 성립하므로 결과는 동일해야 합니다.'),
 O('맵 태스크 수가 줄어든다.','맵 태스크 수는 스플릿 수로 정해집니다.'),
 O('Map output records는 그대로이고 Reduce input records가 줄어든다.','그림 6-3 설명 그대로입니다. 감소는 리듀서 입력에서 관측됩니다.',true)],
 answer:4,explanation:'Combiner는 맵측에서 축약하므로 Map output records는 유지되고 Reduce input records(셔플 전송량)가 줄어듭니다. 실습 예시에서는 91.7% 감소했습니다(6장 p5–6, p11).',refs:[R('ch6',[5,6,11])]},
{id:'f7-p05',week:U,topic:'u7-partitioner',difficulty:'적용',prompt:'코드 6-4에서 -D mapreduce.partition.keypartitioner.options=-k1,1 과 KeyFieldBasedPartitioner를 함께 쓴 목적은?',
 options:[O('리듀서 수를 1개로 고정하기 위해','리듀서 수는 mapreduce.job.reduces=3으로 지정되어 있습니다.'),
 O('출력 파일을 전역 정렬하기 위해','전역 정렬은 TotalOrderPartitioner의 역할입니다.'),
 O('복합 키 중 첫 필드(상태코드)만으로 파티션을 정해 같은 상태코드가 같은 리듀서에 모이게 하려고','코드 6-4 설명 그대로입니다.',true),
 O('형식이 맞지 않는 로그 줄을 세기 위해','그것은 reporter:counter 사용자 정의 카운터의 역할입니다.'),
 O('맵 출력을 디스크 대신 메모리에만 두기 위해','파티셔닝 설정과 무관하며 MapReduce는 맵 출력을 스필합니다.')],
 answer:2,explanation:'키는 (상태코드, 경로) 두 필드지만 첫 필드만 파티션 기준으로 지정해 상태코드 단위로 리듀서에 모읍니다(6장 p9–10).',refs:[R('ch6',[9,10])]},
{id:'f7-p06',week:U,topic:'u7-patterns',difficulty:'기초',prompt:'리듀서 3개로 정렬 잡을 실행해 part-r-00000~00002를 얻었다. 6장이 설명하는 결과 상태는?',
 options:[O('각 파일 내부는 키 순으로 정렬되어 있지만, 세 파일을 이어 붙인 결과는 전역 정렬이 보장되지 않는다.','MapReduce는 파티션 내부 정렬만 보장합니다(p7).',true),
 O('세 파일을 이어 붙이면 자동으로 전역 정렬된다.','6장이 지적하는 대표적 오해입니다.'),
 O('어느 파일도 정렬되어 있지 않다.','파티션 내부는 키 순으로 정렬됩니다.'),
 O('리듀서가 여러 개면 정렬 잡은 실행할 수 없다.','실행은 되며 전역 순서가 필요하면 TotalOrderPartitioner를 씁니다.'),
 O('전역 정렬을 원하면 Combiner를 추가하면 된다.','Combiner는 축약용이며 파일 간 순서와 무관합니다.')],
 answer:0,explanation:'전역 순서가 필요하면 리듀서 1개 또는 표본 추출로 경계를 정하는 TotalOrderPartitioner를 사용합니다(6장 p6–7, p12).',refs:[R('ch6',[6,7,12])]},
{id:'f7-p07',week:U,topic:'u7-inverted',difficulty:'적용',prompt:'슬라이드의 역색인 mapper에 한 줄 “java resource java class”가 들어왔을 때 출력되는 줄로 옳은 것은?',
 options:[O('java 탭 1 이 두 번 출력된다.','이 mapper는 frequency 딕셔너리로 줄 안에서 먼저 세므로 같은 단어를 두 번 출력하지 않습니다.'),
 O('java resource java class 탭 4','키는 단어이며 줄 전체가 키가 되지 않습니다.'),
 O('java 탭 D1 하나만 출력된다.','슬라이드 코드는 문서 ID 대신 줄 내용과 빈도를 값으로 씁니다.'),
 O('java 탭 java resource java class:2 를 포함해 서로 다른 단어 3개에 대해 3줄이 출력된다.','슬라이드 p13 출력과 같습니다. java:2, resource:1, class:1.',true),
 O('java 탭 2, resource 탭 1, class 탭 1 이 출력된다.','값에 줄 내용(문서)이 빠지면 역색인이 아니라 WordCount가 됩니다.')],
 answer:3,explanation:'mapper는 줄을 split한 뒤 frequency로 단어 수를 세고, 서로 다른 단어마다 “단어 탭 줄내용:빈도”를 출력합니다(스파크 개요 p6–13).',refs:[R('spark',[6,7,13])]},
{id:'f7-p08',week:U,topic:'u7-inverted',difficulty:'심화',prompt:'교재 코드 6-5 역색인 잡에 WordCount reducer를 Combiner로 지정하자는 제안을 평가한 것으로 옳은 것은?',
 options:[O('합계는 결합법칙이 성립하므로 문제없이 적용된다.','역색인의 맵 출력 값은 정수가 아닌 문서명이라 합산이 성립하지 않습니다.'),
 O('Combiner는 리듀서와 인터페이스가 같으므로 어떤 reducer든 재사용할 수 있다.','인터페이스가 같아도 입출력 값의 의미·타입이 맞아야 합니다.'),
 O('값이 문서명이라 값 파싱에서 실패하며, 쓰려면 (단어, 문서명:1)로 바꾸고 같은 문서명끼리만 더하는 별도 Combiner가 필요하다.','6장 p11 [AI 함정]의 내용입니다.',true),
 O('Combiner를 지정하면 Map output records가 줄어 효과가 확인된다.','Map output records는 Combiner와 무관하고, 이 경우는 잡 자체가 실패합니다.'),
 O('역색인에는 셔플 단계가 없으므로 Combiner가 무시된다.','역색인도 단어 기준 셔플을 거칩니다.')],
 answer:2,explanation:'Combiner 입출력 타입이 Reducer 입력 타입과 맞는지 확인해야 하며, 역색인 값(문서명)은 int(value)로 변환할 수 없습니다(6장 p10–11).',refs:[R('ch6',[10,11])]}
);
C.practiceIds.push('f7-p01','f7-p02','f7-p03','f7-p04','f7-p05','f7-p06','f7-p07','f7-p08');

C.examSets.push({id:`week-${U}`,title:'6장 모의고사',subtitle:'맵리듀스 프로그래밍 · Streaming · Combiner/Partitioner · 패턴 · 역색인 MR',ids:[]});
const add=(topic,source,pages,rows)=>window.addMockQuestions(`week-${U}`,U,topic,source,pages,rows);
add('u7-model','ch6',[2,3],`
6장에서 MapReduce 프로그래머가 직접 작성하는 코드로 설명된 것은?|Map 함수와 Reduce 함수|분산 배치와 장애 복구 로직~이는 프레임워크가 담당합니다.|셔플의 정렬 알고리즘~정렬은 프레임워크가 수행합니다.|실패한 태스크의 재시도 스케줄러~재시도는 프레임워크 몫입니다.|HDFS 블록 복제 정책~MapReduce 프로그래밍과 무관한 HDFS 설정입니다.|6장은 프로그래머가 쓰는 코드는 Map·Reduce 두 개뿐이고 분산 배치·장애 복구·재시도·정렬은 프레임워크가 맡는다고 설명합니다(p2).
그림 6-1의 단계 표에서 “유일한 네트워크 사용 구간”으로 표시된 단계는?|셔플|맵~맵은 로컬에서 완전 병렬로 실행됩니다.|파티션~파티션 번호 계산은 맵 태스크 안에서 일어납니다.|입력 스플릿~논리 분할이며 데이터 지역성으로 전송을 피합니다.|출력~HDFS 기록이지만 표에서 유일한 네트워크 구간으로 표시된 것은 셔플입니다.|리듀서가 자신의 파티션을 HTTP로 페치해 병합하는 셔플이 유일한 네트워크 사용 구간입니다(p3).
리듀서를 2개로 설정한 WordCount 잡이 HDFS 출력 디렉터리에 만드는 결과 파일에 대한 설명으로 옳은 것은?|리듀서마다 part-r-NNNNN 파일이 하나씩 생겨 2개가 된다|맵 태스크 수만큼 part-r 파일이 생긴다~출력 파일은 리듀서별로 생깁니다.|리듀서 수와 무관하게 결과 파일은 항상 하나다~리듀서별로 파일이 생깁니다.|part-m 파일 하나에 모든 결과가 합쳐진다~리듀서가 있는 잡의 출력은 part-r 파일입니다.|파티션 번호마다 스필 파일이 HDFS에 남는다~스필 파일은 맵 로컬 디스크의 중간 파일입니다.|출력 단계는 리듀서별로 part-r-NNNNN 파일을 HDFS에 생성하며 후속 잡의 스플릿 수에 영향을 줍니다(p3).
Reduce 함수가 호출되는 횟수와 같은 값을 갖는 카운터로 6장 표에 제시된 것은?|Reduce input groups|Map output records~맵이 방출한 레코드 수입니다.|Reduce shuffle bytes~셔플로 받은 바이트 수입니다.|Combine output records~Combiner가 내보낸 레코드 수입니다.|Reduce input records~리듀서에 들어온 레코드 수로, 같은 키가 여러 레코드일 수 있습니다.|Reduce 함수는 키 그룹마다 한 번 호출되므로 호출 횟수 = Reduce input groups입니다(p3).
`);
add('u7-types','ch6',[3,4],`
표 6-1(WordCount, Java API)에서 Map 함수의 입력 키·값 타입으로 옳은 것은?|LongWritable 오프셋과 Text 한 줄|Text 단어와 IntWritable 1~이는 Map의 출력입니다.|Text와 Iterable(IntWritable)~이는 Reduce(및 Combiner)의 입력입니다.|Text와 int 파티션 번호~Partitioner 관련 타입입니다.|IntWritable 총합과 Text~Reduce 출력 형태를 뒤섞은 것입니다.|InputFormat이 만든 (LongWritable 오프셋, Text 한 줄)이 Map의 입력입니다(p3).
표 6-1에서 Partitioner가 내놓는 결과로 옳은 것은?|목적지 리듀서를 나타내는 int 파티션 번호|합산된 IntWritable 부분합~부분합은 Combiner의 출력입니다.|Iterable(IntWritable) 값 묶음~Sort·Group 이후의 형태입니다.|탭 구분 텍스트 줄~OutputFormat의 출력입니다.|LongWritable 오프셋~InputFormat의 출력 키입니다.|Partitioner는 (Text, IntWritable)을 받아 int 파티션 번호를 돌려주며 출력 값은 해당 없음입니다(p3).
Hadoop Streaming에서 mapper가 “seoul\t2026\t1”을 출력했고 별도 설정이 없을 때 키로 해석되는 부분은?|seoul|seoul\t2026~기본은 첫 번째 탭까지만 키입니다.|2026\t1~값 부분입니다.|1~마지막 필드는 값의 일부입니다.|줄 전체~탭이 있으면 첫 탭 앞까지만 키입니다.|Streaming은 한 줄에서 첫 번째 탭 문자까지를 키, 나머지를 값으로 해석합니다(p4).
6장이 Java API 사용 시 단계 간 키·값 타입 불일치가 드러나는 시점으로 설명한 것은?|컴파일 시점이 아니라 실행 시점 예외로 드러나는 경우가 많다|항상 컴파일 단계에서 오류로 막힌다~6장은 실행 시점에 드러나는 경우가 많다고 설명합니다.|HDFS 업로드 단계에서 거부된다~타입 문제는 잡 실행 중에 나타납니다.|타입이 달라도 자동 변환되어 문제가 없다~자동 변환된다는 설명은 없습니다.|Streaming과 마찬가지로 타입 개념이 없다~Java API는 제네릭으로 타입을 명시합니다.|각 단계의 입출력 타입은 제네릭으로 명시되지만 불일치는 실행 시점 예외로 드러나는 경우가 많습니다(p3).
`);
add('u7-streaming','ch6',[4,8,9],`
6장 [AI 함정]이 지적하는, 생성형 AI가 만든 Streaming reducer의 흔한 잘못된 가정은?|같은 키의 값들이 리스트로 묶여 전달된다고 가정하는 것|입력이 키 순으로 정렬되어 온다고 가정하는 것~Streaming reducer 입력은 실제로 키 순으로 정렬되어 옵니다.|탭으로 키와 값을 나누는 것~이는 올바른 Streaming 규칙입니다.|표준 입력을 한 줄씩 읽는 것~이는 올바른 방식입니다.|마지막 키를 종료 후 출력하는 것~이는 반드시 필요한 처리입니다.|Streaming reducer는 정렬된 한 줄씩을 받으며 키 경계 판별은 구현자 책임입니다(p4).
로컬 검증 명령 cat data/corpus.txt, python3 mapper.py, sort -k1,1, python3 reducer.py 를 파이프로 잇는 구성에서 sort의 역할은?|셔플 단계의 키 정렬을 대신한다|중복 줄을 제거한다~sort는 기본적으로 중복을 지우지 않습니다.|Combiner 역할을 한다~합산은 reducer가 합니다.|HDFS에 결과를 저장한다~로컬 파이프는 HDFS를 쓰지 않습니다.|리듀서 수를 정한다~리듀서 수는 클러스터 잡 설정입니다.|코드 6-2 주석대로 sort가 셔플의 정렬을 대신해 reducer가 같은 키를 연속으로 받게 합니다(p8).
로컬 파이프 결과와 클러스터 Streaming 잡 결과가 다를 때 6장이 제시하는 판단은?|원인은 분산 환경이 아니라 코드에 있다|클러스터의 네트워크 장애가 원인이다~6장은 반대로 코드 문제로 봅니다.|HDFS 복제 계수가 부족하다~결과 차이와 무관합니다.|로컬 검증은 의미가 없으므로 생략한다~로컬 검증으로 논리 오류를 분리하는 것이 핵심입니다.|리듀서를 늘리면 해결된다~근거 없는 조치입니다.|STEP 2는 두 결과가 다르면 원인은 분산 환경이 아니라 코드에 있다고 설명합니다(p8).
코드 6-3 hadoop jar 명령에서 위치 규칙이 있는 옵션에 대한 설명으로 옳은 것은?|-D와 -files 같은 제네릭 옵션은 Streaming 옵션보다 앞에 와야 한다|-mapper는 반드시 -D보다 앞에 와야 한다~제네릭 옵션이 먼저입니다.|옵션 순서는 아무 의미가 없다~6장은 순서 규칙을 명시합니다.|-files는 맨 마지막에만 쓸 수 있다~-files는 제네릭 옵션이라 앞쪽에 둡니다.|-input과 -output은 -D 앞에 있어야 한다~Streaming 옵션은 제네릭 옵션 뒤입니다.|코드 6-3 설명: 제네릭 옵션(-D, -files)은 반드시 Streaming 옵션보다 앞에 옵니다(p9).
[보충] WordCount reducer에서 total += int(value) 줄이 if key != current_key 블록보다 앞에 있다면 생기는 문제는?|새 키의 첫 값이 이전 키 합계에 더해져 출력된 뒤 초기화로 사라진다|아무 문제 없이 결과가 같다~더하는 순서가 바뀌면 경계에서 값이 잘못 배정됩니다.|마지막 키가 두 번 출력된다~출력 횟수는 바뀌지 않습니다.|탭 분리가 실패한다~분리는 앞 줄에서 이미 끝났습니다.|정렬이 깨져 키가 섞인다~정렬은 입력 쪽 문제로 이 순서와 무관합니다.|보충 설명: 원래 코드는 키 경계에서 출력·초기화한 뒤 현재 값을 더합니다. 순서를 바꾸면 경계의 첫 값이 이전 키로 들어가고 새 키 합계에서 빠집니다(코드 6-1, p8).
`);
add('u7-combiner','ch6',[4,5,6],`
6장에서 Combiner 적용 가능 여부의 판정 기준으로 제시한 성질은?|결합법칙|교환법칙~교환법칙이 성립해도 결합법칙이 깨지면 결과가 달라집니다.|분배법칙~6장 판정 기준이 아닙니다.|멱등성~6장은 결합법칙을 기준으로 듭니다.|항등원 존재~판정 기준으로 제시되지 않았습니다.|프레임워크가 Combiner를 0회 이상 임의 호출하므로 결과 불변 요구가 결합법칙으로 환원됩니다(p4–5).
맵 출력 버퍼가 임계치를 넘어 디스크에 기록되는 과정의 이름과 기본 임계 비율이 바르게 짝지어진 것은?|스필, 0.80|셔플, 0.80~셔플은 맵 출력이 리듀서로 가는 전 과정입니다.|스필, 0.50~기본값은 0.80입니다.|페치, 100 MB~페치는 리듀서가 가져오는 동작이고 100 MB는 버퍼 크기입니다.|병합, 10~10은 io.sort.factor 병합 개수입니다.|버퍼(io.sort.mb 기본 100 MB)가 spill.percent(기본 0.80)를 넘으면 스필이 일어납니다(p4).
세 값 10, 20, 60의 평균을 구하는 잡에서 Combiner가 10과 20만 먼저 평균냈을 때 리듀서가 얻는 잘못된 결과는?|37.5|30~이는 올바른 평균입니다.|45~15와 60의 합을 2로 나누면 37.5입니다.|15~Combiner의 중간값입니다.|90~합계일 뿐 평균이 아닙니다.|15와 60을 다시 평균하면 37.5가 되어 진짜 평균 30과 어긋납니다(p5).
표 6-2에서 Combiner가 “조건부”로 분류된 연산과 그 이유는?|문자열 연결, 결합법칙은 성립하지만 교환법칙이 성립하지 않아 순서 의존 결과가 필요하면 정렬 키를 값에 넣어야 한다|중앙값, 결합법칙이 성립하지 않는다~중앙값은 “사용 불가”입니다.|합계, 교환법칙이 깨진다~합계는 사용 가능입니다.|평균, 교환법칙이 성립하지 않는다~평균은 사용 불가이며 교환법칙은 성립으로 표시됩니다.|최댓값, 순서에 의존한다~최대·최소는 사용 가능입니다.|문자열 연결은 결합 성립·교환 미성립으로 조건부입니다(p5).
그림 6-4 실습 예시에서 Combiner 적용 후 셔플 전송 레코드 감소율로 제시된 값은?|91.7%|8.3%~이는 남은 비율에 가깝습니다.|50.0%~제시된 값이 아닙니다.|75.0%~제시된 값이 아닙니다.|100%~Combiner 후에도 레코드는 남습니다.|8,930천 레코드 중 8,188천이 줄어 감소율 91.7%입니다(512 MB, 맵 4개, 리듀서 2개 예시, p6).
`);
add('u7-partitioner','ch6',[5,6,9,10],`
기본 HashPartitioner가 목적지 리듀서를 정하는 방식은?|키의 해시값을 리듀서 수로 나눈 나머지를 사용한다|값의 크기 순으로 구간을 나눈다~구간 분할은 TotalOrderPartitioner 방식입니다.|입력 스플릿 번호를 그대로 쓴다~키와 무관한 방식이 아닙니다.|가장 한가한 리듀서에 보낸다~부하를 보고 동적으로 보내지 않습니다.|키를 무작위로 보낸다~같은 키는 항상 같은 리듀서로 가야 합니다.|HashPartitioner는 키 해시 % 리듀서 수를 사용하므로 키가 고르면 부하도 고르게 분산됩니다(p5).
특정 키의 빈도가 압도적으로 높아 리듀서 하나가 잡 완료를 지연시키는 현상에 대한 6장의 대응책으로 옳은 것은?|빈도 높은 키에 임의 접미사를 붙여 분산한 뒤 2차 잡에서 재집계한다|Combiner를 제거한다~Combiner 제거는 셔플량만 늘립니다.|입력 스플릿 크기를 줄인다~맵 측 조정으로 리듀서 스큐는 해결되지 않습니다.|리듀서 출력을 HDFS에 쓰지 않는다~출력 저장과 무관합니다.|HashPartitioner를 계속 쓰고 리듀서를 1개로 줄인다~스큐 해소가 아니라 병렬성 포기입니다.|데이터 스큐에는 복합 키 + KeyFieldBasedPartitioner나 임의 접미사 분산 후 재집계를 씁니다(p6).
Streaming mapper가 형식에 맞지 않는 로그 줄 수를 사용자 정의 카운터로 세려면 어떻게 출력해야 하나?|표준 오류에 reporter:counter:ch05,MALFORMED_LINE,1 형식의 줄을 쓴다|표준 출력에 MALFORMED 탭 1을 쓴다~표준 출력은 결과 데이터에 섞입니다.|HDFS에 카운터 파일을 직접 만든다~Streaming 카운터 방식이 아닙니다.|reducer에서 예외를 발생시킨다~잡 실패로 이어질 뿐입니다.|환경 변수 mapreduce_counter를 바꾼다~6장에 없는 방식입니다.|Streaming은 표준 오류의 reporter:counter:그룹,카운터,증가값 줄로 사용자 정의 카운터를 증가시킵니다(p9–10).
코드 6-4에서 stream.num.map.output.key.fields=2 설정이 의미하는 것은?|맵 출력 줄의 앞 두 필드(상태코드, 경로)를 키로 본다|리듀서를 2개로 만든다~리듀서 수는 mapreduce.job.reduces=3입니다.|두 번째 필드로만 파티션한다~파티션 기준은 -k1,1로 첫 필드입니다.|Combiner를 2번 실행한다~Combiner 호출 횟수는 프레임워크가 정합니다.|맵 태스크를 2개로 제한한다~맵 수는 스플릿 수로 정해집니다.|복합 키를 두 필드로 구성하고 파티션은 첫 필드로만 나눠 같은 상태코드가 같은 리듀서에 모입니다(p9–10).
`);
add('u7-patterns','ch6',[6,7],`
표 6-3에서 맵 출력을 (조인 키, 출처 태그 + 레코드)로 내보내는 패턴은?|리듀스측 조인|집계~집계는 (그룹 키, 부분값)입니다.|전역 정렬~정렬은 (정렬 키, 레코드 본문)입니다.|역색인~역색인은 (단어, 문서 식별자)입니다.|필터~표 6-3의 4대 패턴에 없습니다.|리듀스측 조인은 태그별로 레코드를 분류해 교차 결합하며, 한쪽이 작으면 분산 캐시 맵측 조인이 유리합니다(p6).
6장이 MapReduce 설계의 핵심으로 반복해서 강조하는 질문은?|중간 키를 무엇으로 정의할 것인가|리듀서를 몇 개 둘 것인가~성능 조정 요소이지 설계 핵심으로 제시된 것은 아닙니다.|어떤 프로그래밍 언어를 쓸 것인가~언어 선택은 핵심으로 언급되지 않았습니다.|HDFS 블록 크기를 얼마로 할 것인가~저장 설정입니다.|Combiner를 몇 번 호출할 것인가~호출 횟수는 프레임워크가 결정합니다.|패턴을 알면 맵 출력 키가 즉시 결정되며 설계 핵심은 중간 키 정의입니다(p6, p12).
표 6-3에서 Combiner 적용 효과가 가장 크다고 설명된 패턴은?|집계|조인~조인 값은 레코드라 축약 효과를 언급하지 않습니다.|정렬~리듀서가 값을 그대로 방출합니다.|역색인~불용어 제거를 유의점으로 듭니다.|모든 패턴이 동일하다~표는 집계를 특정합니다.|상태코드별 요청 수·일자별 매출 같은 집계 패턴에서 Combiner 효과가 가장 큽니다(p6).
6장 2.4가 반복 순회 작업(기계학습·그래프)에서 MapReduce가 불리한 이유로 든 것은?|잡 출력이 반드시 HDFS에 기록되어 반복마다 디스크 입출력과 잡 기동 비용이 누적된다|셔플이 존재하지 않아 집계를 못 한다~MapReduce에는 셔플이 있습니다.|Map 함수를 병렬로 실행할 수 없다~맵은 완전 병렬입니다.|파티셔닝을 지원하지 않는다~Partitioner가 있습니다.|Python으로는 작성할 수 없다~Streaming으로 Python을 씁니다.|매 잡의 출력이 HDFS를 왕복하고 Map·Reduce 두 단계 고정이라 여러 잡을 사슬로 이어야 합니다(p7).
`);
add('u7-inverted','spark',[3,4,5,16],`
수업 슬라이드에서 역색인 자료구조를 정의한 문장으로 옳은 것은?|빠른 검색을 위해 텍스트 문서의 위치 정보를 저장하는 자료구조|단어의 총 등장 횟수만 저장하는 자료구조~그것은 WordCount 결과입니다.|문서를 크기 순으로 정렬한 목록~역색인은 단어 기준입니다.|HDFS 블록 위치를 저장하는 NameNode 메타데이터~HDFS 메타데이터와 무관합니다.|문서별로 포함된 단어를 나열한 정방향 목록~정방향 색인의 설명입니다.|슬라이드 p3: 역색인은 빠른 검색을 위해 텍스트 문서의 위치 정보를 저장하는 자료구조입니다.
슬라이드 예시 D1 “i love kunsan”, D2 “i love kunsan university”로 역색인을 만들 때 university의 문서 목록은?|D2|D1, D2~university는 D1에 없습니다.|D1~D1에는 university가 없습니다.|빈 목록~D2에 있습니다.|D1, D2, D3~D3는 예시에 없습니다.|p3 도식에서 i, love, kunsan은 D1, D2를 가리키고 university만 D2를 가리킵니다.
D1 “java resource java class”, D2 “java travel resource”의 역색인 Reduce 결과에서 java의 값으로 슬라이드 도식에 표시된 것은?|{(D1,2), (D2,1)}|{(D1,1), (D2,1)}~D1에는 java가 2번 나옵니다.|{(D1,2)}~D2에도 java가 있습니다.|3~총합만 남기면 WordCount 결과입니다.|{(D2,1)}~D1이 빠졌습니다.|p4 도식: Map이 문서별 빈도를 내고 셔플·정렬 후 java → {(D1,2), (D2,1)}이 됩니다.
슬라이드 역색인 reducer가 같은 키의 여러 값을 최종 출력할 때 사용하는 방식은?|리스트 a에 모아 쉼표로 이어 붙여 키 탭 값목록으로 출력한다|값을 정수로 바꿔 모두 더한다~값이 문자열이라 합산하지 않습니다.|첫 번째 값만 출력하고 나머지는 버린다~모든 값을 이어 붙입니다.|값마다 별도 줄로 그대로 출력한다~키당 한 줄로 묶습니다.|세미콜론으로 이어 붙인다~슬라이드 코드는 ",".join(a)입니다(세미콜론은 교재 코드 6-5).|p14–16: last_key == key면 a.append(value), 키가 바뀌거나 끝나면 ",".join(a)로 출력합니다.
`);
const addF=(topic,source,pages,rows)=>window.addMockQuestions('final-comprehensive',U,topic,source,pages,rows);
addF('u7-model','ch6',[2,3],`
6장의 MapReduce 실행 단계 중 맵 태스크 영역에서 수행된다고 그림 6-1이 설명하는 단계 묶음은?|입력 스플릿, 맵, 파티션, 정렬|셔플, 리듀스, 출력~이들은 리듀스 태스크 영역입니다.|맵, 셔플, 리듀스~셔플과 리듀스는 리듀스 태스크 영역입니다.|파티션, 셔플, 출력~셔플과 출력은 리듀스 쪽입니다.|입력 스플릿, 리듀스~리듀스는 맵 태스크 영역이 아닙니다.|그림 6-1: 입력 스플릿 → 맵 → 파티션 → 정렬은 맵 태스크, 셔플 → 리듀스 → 출력은 리듀스 태스크 영역입니다(p2).
`);
addF('u7-types','ch6',[3],`
표 6-1에서 Sort·Group 단계를 거친 뒤 Reduce에 전달되는 입력의 형태는?|Text 키와 Iterable(IntWritable) 값 묶음|LongWritable 오프셋과 Text 줄~InputFormat 출력입니다.|Text 키와 int 파티션 번호~Partitioner 결과입니다.|탭 구분 텍스트 줄~OutputFormat 출력입니다.|IntWritable 키와 Text 값~키·값이 뒤바뀐 형태입니다.|Sort·Group은 (Text, IntWritable)을 (Text, Iterable(IntWritable))로 묶어 Reduce에 넘깁니다(p3).
`);
addF('u7-streaming','ch6',[8],`
WordCount reducer에 정렬된 입력 b 1, b 1, b 1, c 1, d 1이 들어올 때, 반복문 안(키 경계)에서 출력되는 줄 수는?|2줄(b 3, c 1)|3줄(b 3, c 1, d 1)~d 1은 반복 후 종료 처리에서 출력됩니다.|1줄(b 3)~c 1은 d가 들어올 때 키 경계에서 출력됩니다.|5줄~줄마다 출력하지 않고 키 경계에서만 출력합니다.|0줄~키가 바뀔 때 이전 키를 출력합니다.|키 경계는 b→c, c→d 두 번이라 반복 안에서 2줄, 마지막 d 1은 종료 처리에서 출력됩니다(코드 6-1, p8).
`);
addF('u7-combiner','ch6',[11,13],`
6장 퀴즈와 실습이 제시하는 Combiner 적용의 정확성 검증 방법은?|Combiner 적용 전후 잡 출력을 정렬해 diff로 비교한다|실행 시간이 짧아졌는지 확인한다~속도는 정확성 근거가 아닙니다.|로그 길이가 줄었는지 본다~결과 동일성과 무관합니다.|리듀서 수를 늘려 본다~검증 방법이 아닙니다.|Map output records가 줄었는지 확인한다~Map output records는 Combiner로 변하지 않습니다.|코드 6-6은 두 잡 결과를 sort 후 diff로 비교해 “결과 동일”을 확인하고, 퀴즈 4번 정답도 전후 정렬 출력 비교입니다(p11, p13).
`);
addF('u7-partitioner','ch6',[13],`
6장 퀴즈 1번 기준으로 중간 키를 리듀서 파티션에 매핑해 목적지 리듀서를 정하는 구성요소는?|Partitioner|InputFormat~입력을 레코드로 읽는 구성요소입니다.|OutputFormat~결과를 기록하는 구성요소입니다.|NameNode~HDFS 메타데이터 관리 노드입니다.|Combiner~맵측 축약 구성요소입니다.|Partitioner가 중간 key를 reducer 파티션에 매핑합니다(퀴즈 1번, p13).
`);
addF('u7-patterns','ch6',[6,7],`
리듀서가 2개 이상인 정렬 잡에서 파일 간 순서까지 보장하기 위해 6장이 제시한 방법은?|입력을 표본 추출해 구간 경계를 정하는 TotalOrderPartitioner를 쓴다|HashPartitioner를 그대로 쓴다~해시는 순서를 보존하지 않습니다.|Combiner를 추가한다~Combiner는 축약 목적입니다.|KeyFieldBasedPartitioner로 첫 필드만 지정한다~필드 지정은 순서 구간을 만들지 않습니다.|스플릿 크기를 블록과 맞춘다~지역성 설정입니다.|MapReduce는 파티션 내부 정렬만 보장하므로 TotalOrderPartitioner나 리듀서 1개가 필요합니다(p6–7).
`);
addF('u7-inverted','ch6',[10],`
교재 코드 6-5의 역색인 mapper가 문서 식별자(파일명)를 얻는 방법은?|Streaming이 전달하는 환경 변수 mapreduce_map_input_file에서 경로를 읽어 마지막 부분만 쓴다|입력 줄의 첫 단어를 파일명으로 쓴다~줄 내용과 무관하게 환경 변수에서 얻습니다.|리듀서에게 파일명을 물어본다~리듀서와 통신하지 않습니다.|HDFS 블록 번호를 문서 ID로 쓴다~블록 번호는 쓰지 않습니다.|명령행 인수 -files에서 읽는다~-files는 스크립트 배포 옵션입니다.|Streaming은 잡 설정 속성의 점을 밑줄로 바꾼 환경 변수를 넘기며, 코드는 os.environ.get("mapreduce_map_input_file")를 rsplit해 파일명을 얻습니다(p10).
`);
addF('u7-inverted','spark',[13,14,16],`
슬라이드 역색인 잡에서 reducer 입력으로 class 탭 java resource java class:1 다음에 java 탭 java resource java class:2 가 들어온 순간 일어나는 일은?|class와 그 값 목록을 출력하고 a를 새 값 하나로, last_key를 java로 바꾼다|두 값을 더해 class 탭 3을 출력한다~값은 문자열이며 합산하지 않습니다.|java 값을 class 목록에 추가한다~키가 다르므로 추가하지 않습니다.|아무것도 하지 않고 다음 줄을 읽는다~키가 바뀌었으므로 이전 키를 출력합니다.|잡을 종료한다~종료는 입력이 끝난 뒤입니다.|last_key(class)와 key(java)가 다르므로 else 분기에서 class 탭 값목록을 출력하고 last_key = key, a = [value]로 다시 시작합니다(p14–16).
`);

window.EXTRA_VISUALS[U]=(refs,K)=>
 K.figure('역색인 MR: 문서 2개가 단어별 포스팅 목록이 되기까지',
  K.svg('D1과 D2가 Map을 거쳐 셔플·정렬된 뒤 Reduce에서 단어별 문서 목록이 되는 흐름',
   K.box(4,20,196,44,'')+'<text class="point-label" x="102" y="47" text-anchor="middle">D1: java resource java class</text>'+K.box(4,150,196,44,'')+'<text class="point-label" x="102" y="177" text-anchor="middle">D2: java travel resource</text>'+
   K.arrow(202,42,226,42)+K.arrow(202,172,226,172)+
   K.box(228,10,150,64,'')+'<text class="point-label" x="303" y="47" text-anchor="middle">java→(D1,2) 외 2줄</text>'+K.box(228,140,150,64,'')+'<text class="point-label" x="303" y="177" text-anchor="middle">java→(D2,1) 외 2줄</text>'+
   K.arrow(380,42,420,105)+K.arrow(380,172,420,125)+
   K.box(422,85,100,50,'셔플·정렬','filled')+K.arrow(524,110,548,110)+
   K.box(550,20,126,40,'')+'<text class="point-label" x="613" y="45" text-anchor="middle">class→{(D1,1)}</text>'+K.box(550,70,126,40,'')+'<text class="point-label" x="613" y="95" text-anchor="middle">java→{D1,2·D2,1}</text>'+K.box(550,120,126,40,'')+'<text class="point-label" x="613" y="145" text-anchor="middle">resource→{D1·D2}</text>'+K.box(550,170,126,40,'')+'<text class="point-label" x="613" y="195" text-anchor="middle">travel→{(D2,1)}</text>'+
   '<text x="300" y="235" text-anchor="middle">Map(문서별 빈도) → 같은 단어끼리 모음 → Reduce(문서 목록)</text>'),
  '슬라이드 p4 도식을 재구성했습니다. 실제 슬라이드 코드는 D1·D2 대신 줄 내용 전체를 문서 식별자로 씁니다.',K.R('spark',[4,5]),refs)+
 K.figure('6장 실행 모델 한눈에 보기',K.flow([['입력 스플릿','맵 태스크 단위 논리 범위, 스플릿 수 = 맵 수'],['맵','레코드마다 (키, 값) 방출, 완전 병렬'],['파티션','HashPartitioner: 키 해시 % 리듀서 수'],['정렬·스필','버퍼 100 MB, 80%에서 스필, Combiner 삽입 가능'],['셔플','리듀서가 자기 파티션을 HTTP 페치·병합'],['리듀스·출력','키별 값 반복자 처리 → part-r-NNNNN']]),'그림 6-1·6-2의 흐름을 단계별로 정리했습니다.',K.R('ch6',[2,3,4]),refs)+
 K.table('역색인 슬라이드 코드 추적표(입력 2줄)',['단계','키','값'],[
  ['Map 출력','java / resource / class','java resource java class:2 / :1 / :1'],
  ['Map 출력','java / travel / resource','java travel resource:1 (각각)'],
  ['정렬 후 reducer 입력','class, java, java, resource, resource, travel','키 기준 정렬(같은 키 안 값 순서는 보장 안 됨)'],
  ['Reduce 출력','java','java resource java class:2,java travel resource:1'],
  ['Reduce 출력','resource','java travel resource:1,java resource java class:1'],
  ['Reduce 출력','class / travel','java resource java class:1 / java travel resource:1']])+
 K.table('헷갈리는 짝 구별',['비교','A','B'],[
  ['Combiner 가능','합계·개수·최대·최소·DISTINCT','평균·중앙값은 불가(평균은 (합, 개수)로 바꾸면 가능)'],
  ['정렬 보장','파티션 내부 키 정렬','파일 간 전역 순서는 TotalOrderPartitioner 필요'],
  ['역색인 구현','슬라이드: mapper가 줄 안 빈도를 셈, reducer는 쉼표 연결','교재 6-5: mapper는 (단어, 파일명), reducer가 문서별 빈도 계산']])+
 refs([R('ch6',[2,3,4,5,7,10]),R('spark',[3,4,13,16])]);
})();
