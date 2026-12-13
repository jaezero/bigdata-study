(() => {
const C=window.COURSE, U=6, R=(id,pages)=>({id,pages});
const SIM='<a href="sources/mapreduce_wordcount_simulation_v1.0.0.html" target="_blank" rel="noopener">수업 WordCount 시뮬레이션 페이지</a>';

C.weeks.push({week:U,label:'5장',badge:'5장',
 title:'Hadoop Streaming: Map·Shuffle·Reduce 실습',
 subtitle:'WordCount로 보는 MapReduce의 필요성, 단계별 중간 결과, 로컬 파이프라인과 분산 실행',
 priority:'5장 학습목표 1~4(ch5 2쪽)가 모두 Map 출력, Shuffle·Sort, Reducer 합산, 로컬·분산 실행 비교를 다루고, 5장 퀴즈 4문항(9~10쪽)도 같은 내용을 묻습니다. 따라서 중간 결과 예측(Mapper 출력 줄 수, 정렬 순서, Reducer 출력)과 sort의 역할, YARN 기록 여부를 가장 먼저 복습하는 것이 좋다고 추정합니다.',
 notice:'5장 교재(ch5 1~10쪽)와 9주차 하둡 아키텍처의 MapReduce 부분(w9 18~21쪽), 그리고 수업에서 직접 돌려 본 WordCount 시뮬레이션을 한 단원으로 묶었습니다. 교수님이 구두로 말씀하신 범위(처음부터 맵리듀스까지)에 들어가는 핵심 단원입니다.',
 emphasisTopics:['u6-map','u6-shuffle','u6-reduce'],
 topics:[
 {id:'u6-why',title:'MapReduce가 필요한 이유와 Hadoop에서의 동작 순서',
  core:'MapReduce는 대량 데이터를 여러 노드에 나눠 병렬로 처리하고, 노드를 늘려 확장하며, 복제와 작업 재배치로 장애에 견디는 Map·Reduce 두 단계 처리 모델입니다.',
  detail:'9주차 7.1절은 MapReduce가 필요한 이유로 대규모 데이터 병렬 처리, 확장성, 내결함성, 일관된 데이터 처리 모델 네 가지를 듭니다. 한 시스템으로는 처리하기 어려운 데이터를 여러 노드에 분산해 병렬로 처리하고, 데이터가 늘면 노드를 추가합니다. 데이터가 여러 노드에 복제되어 있어 일부 노드에 장애가 나도 복구할 수 있고, 작업을 다른 노드로 재배치합니다. 7.4절은 Hadoop에서의 순서를 데이터 분산 → Map 작업 할당 → Shuffle과 그룹화 → Reduce 작업 할당 → HDFS에 최종 결과 저장으로 정리합니다. 이때 노드는 데이터가 있는 로컬 디스크에서 데이터를 읽어 Map 작업을 시작합니다.',
  compare:[['대규모 병렬 처리','데이터를 여러 노드에 나눠 동시에 처리','한 대로 감당하기 어려운 양인가?'],['확장성','노드를 추가해 처리 능력을 늘림','데이터가 늘 때 장비를 키우는가, 노드를 늘리는가?'],['내결함성','복제된 데이터와 작업 재배치로 장애에 대응','한 노드가 죽어도 작업을 계속할 수 있는가?'],['일관된 처리 모델','모든 작업을 Map과 Reduce 두 단계로 구성','WordCount도 역색인도 같은 틀로 표현되는가?']],
  caution:'내결함성의 근거는 “데이터가 여러 노드에 복제되어 저장”된다는 점과 “작업을 다른 노드로 재배치”한다는 점 두 가지입니다. 7.4절의 단계 이름 중 Shuffle은 9주차 자료에서 “정렬하고 그룹화해 하나의 노드로 모은다”고 설명되며, 5장에서는 이것을 분배(Partition)·전송(Shuffle)·정렬·병합(Sort)으로 더 잘게 나눕니다. 두 자료가 같은 과정을 다른 단위로 설명할 뿐이니 섞어 외우지 마세요. 9주차 자료의 “각 키별로 하나의 Reduce 작업 노드에 배치”는 자료 표현이며, 실제로는 한 Reducer가 여러 키를 맡습니다(5장 실습은 Reducer 1개가 모든 키를 맡음).',
  refs:[R('w9',[18,20,21])],code:'',codeExplanation:'',
  extra:'보충 설명: Map 출력(중간 결과)은 HDFS가 아니라 Map 작업이 돈 노드의 로컬 디스크에 저장되고, 최종 Reduce 결과만 HDFS에 저장됩니다(수업 시뮬레이션 페이지의 설정 근거 표).',
  examples:['쉽게 말하면, 거대한 책 더미를 여러 사람이 나눠 세고 마지막에 합치는 방식입니다.','처리 흐름: HDFS 블록 분산 → 블록마다 Map 작업 → Shuffle로 같은 키 모으기 → Reduce로 합산 → HDFS에 결과 저장','꼭 구별할 점: 확장성은 노드를 늘리는 능력이고, 내결함성은 장애가 나도 복제·재배치로 계속 처리하는 능력입니다.']},
 {id:'u6-map',title:'Map 단계: 단어를 키, 1을 값으로 출력하기',
  core:'Mapper는 표준 입력의 각 줄에서 단어를 소문자로 뽑아 단어가 나올 때마다 “단어 탭 1”을 한 줄씩 출력하며, 이 단계에서는 합산하지 않습니다.',
  detail:'5장 2.1절의 입력은 fruit.txt의 두 줄 “apple banana apple”과 “banana orange”입니다. wordcount_mapper.py는 sys.stdin에서 한 줄씩 읽고, line.lower()로 소문자로 바꾼 뒤 정규식 [a-z]+로 영어 단어만 뽑습니다. 단어 하나마다 print(f"{word}\\t1")로 키(단어)와 값(1)을 탭 한 개로 구분해 출력합니다. 따라서 출력은 apple 1, banana 1, apple 1, banana 1, orange 1의 다섯 줄이며 같은 apple도 두 줄로 따로 나옵니다. 9주차 7.2절도 Map 단계를 “입력 데이터를 키-값 쌍으로 변환하여 각 노드에서 독립적으로 병렬 처리”하는 단계로 설명합니다.',
  compare:[['키(key)','묶는 기준이 되는 값: 단어','apple, banana, orange'],['값(value)','키에 붙는 수: 출현 1회','언제나 1 (Mapper는 더하지 않음)'],['탭 구분','키와 값 사이 실제 탭 문자 1개','cat -T로 보면 apple^I1']],
  caution:'Mapper 출력 줄 수 = 입력의 단어 출현 수(fruit.txt는 5)입니다. 서로 다른 단어 수(3)나 입력 줄 수(2)와 혼동하지 마세요. 코드의 \\t는 화면에 백슬래시와 t를 찍는 것이 아니라 실제 탭 문자입니다. 정규식 [a-z]+는 소문자로 바꾼 뒤 적용되므로 “Hadoop”은 hadoop, “nodes.”는 마침표가 빠진 nodes가 됩니다. 수업 설치 자료의 기본 mapper.py는 공백으로만 나누므로 The와 the, block.과 block이 다른 키가 됩니다.',
  refs:[R('ch5',[2]),R('w9',[18])],
  code:String.raw`#!/usr/bin/env python3
import re
import sys
for line in sys.stdin:
    for word in re.findall(r"[a-z]+", line.lower()):
        print(f"{word}\t1")`,
  codeExplanation:'ch5 2쪽의 wordcount_mapper.py 전체입니다. 표준 입력으로 받은 줄을 단어 단위로 쪼개고, 단어마다 1을 붙여 표준 출력으로 내보내는 것이 Mapper의 전부입니다.',
  extra:'보충 설명: 수업 시뮬레이션의 첫 줄 “Hadoop stores data across three nodes.”는 hadoop 1, stores 1, data 1, across 1, three 1, nodes 1의 여섯 줄이 됩니다. 10문장 전체로는 Mapper 출력이 58줄입니다.',
  examples:['쉽게 말하면, 단어를 볼 때마다 “이 단어 한 번 봤음” 쪽지를 한 장씩 쓰는 단계입니다.','처리 흐름: “apple banana apple” → apple 1 / banana 1 / apple 1 (세 줄)','꼭 구별할 점: Mapper는 apple 2를 만들지 않습니다. 합계는 Reducer가 만듭니다.']},
 {id:'u6-shuffle',title:'Shuffle·Sort: 같은 키를 한 Reducer에 이웃하게 모으기',
  core:'Hadoop은 Mapper와 Reducer 사이에서 키 기준 분배(Partition) → 네트워크 전송(Shuffle) → 키 순 정렬·병합(Sort)을 수행해, 같은 단어의 줄이 같은 Reducer에 연속으로 도착하게 합니다.',
  detail:'5장 2.2절은 이 과정을 네 단계로 나눕니다. 분배는 Mapper 출력의 키로 받을 Reducer를 정하며 같은 키는 같은 Reducer로 갑니다. 전송은 Reducer가 각 Mapper에서 자기 몫을 네트워크로 가져오는 것이고, 정렬·병합은 가져온 결과를 키 순서로 합쳐 같은 단어가 이웃하게 만드는 것입니다. 전송과 정렬·병합은 실제로는 일부 겹쳐 진행됩니다. 마지막으로 정렬된 줄이 wordcount_reducer.py의 표준 입력으로 들어가 합산됩니다. 두 Mapper가 각각 첫째 줄과 둘째 줄을 처리했다고 하면 Mapper 1은 apple 1, banana 1, apple 1, Mapper 2는 banana 1, orange 1을 내고, Reducer는 apple 1, apple 1, banana 1, banana 1, orange 1 순서로 받습니다.',
  compare:[['분배(Partition)','키로 받을 Reducer 결정','같은 키 → 같은 Reducer (실습은 Reducer 1개)'],['전송(Shuffle)','Reducer가 각 Mapper 결과를 네트워크로 가져옴','여러 노드의 결과가 한 Reducer로 모임'],['정렬·병합(Sort)','키 순서로 병합','apple, apple, banana, banana, orange'],['로컬 | sort','한 컴퓨터에서 정렬만 재현','Reducer 배정·네트워크 전송은 없음']],
  caution:'Shuffle·Sort는 Python 코드가 아니라 Hadoop 프레임워크가 하는 일입니다. 로컬 실습의 sort는 정렬만 흉내 낼 뿐 분배와 네트워크 전송은 하지 않습니다(ch5 3쪽). “실제 Mapper 작업 수는 입력 분할 방식에 따라 달라질 수 있다”는 단서도 기억하세요. 그림의 (apple, 1)은 읽기 쉽게 쓴 표기이며 실제 출력은 탭으로 구분된 한 줄입니다.',
  refs:[R('ch5',[3]),R('w9',[18,19,20,21])],code:'',codeExplanation:'',
  extra:SIM+'에서는 368 B짜리 10문장 입력이 split 2개(1~6행, 7~10행)로 나뉘어 Map Task 2개가 처리하고 Reduce Task 1개가 결과를 part-00000에 씁니다. hadoop은 split 0에서 3번, split 1에서 1번 나오지만 Shuffle 뒤 Reducer에는 hadoop 1 네 줄이 연속으로 도착해 hadoop 4가 됩니다. Reduce 수를 2로 바꾸면 기본 HashPartitioner가 키를 두 Reducer로 나누고 출력 파일도 part-00000, part-00001 두 개가 됩니다. 보충 설명: 이 수치들은 PDF가 아닌 시뮬레이션 페이지 기준입니다.',
  examples:['쉽게 말하면, 여러 사람이 쓴 쪽지를 단어별 상자에 나눠 담고 상자 안을 가나다순으로 정리하는 단계입니다.','처리 흐름: Mapper1(apple 1, banana 1, apple 1) + Mapper2(banana 1, orange 1) → 분배 → 전송 → 정렬 → apple 1, apple 1, banana 1, banana 1, orange 1','꼭 구별할 점: 로컬 sort는 정렬만 하고, Hadoop Shuffle은 분배·네트워크 전송·정렬을 모두 합니다.']},
 {id:'u6-reduce',title:'Reduce 단계: 연속된 같은 키의 값 합산하기',
  core:'wordcount_reducer.py는 정렬된 입력을 한 줄씩 읽으며 이전 단어와 같으면 수를 더하고, 단어가 바뀌면 이전 합계를 출력하며, 반복문이 끝난 뒤 마지막 단어의 합계를 따로 출력합니다.',
  detail:'5장 2.3절의 Reducer는 previous(직전 단어)와 count(누적 합계) 두 변수로 동작합니다. 각 줄을 탭 기준으로 word와 raw_count로 나누고, word가 previous와 다르면 previous의 합계를 출력한 뒤 count를 0으로 되돌립니다. 그다음 previous를 현재 단어로 바꾸고 count에 값을 더합니다. 마지막 단어는 뒤에 다른 단어가 오지 않아 반복문 안에서 출력되지 않으므로 반복문 뒤에서 한 번 더 출력해야 합니다. fruit 예제의 결과는 apple 2, banana 2, orange 1이며 세 값의 합 5는 입력 단어 수와 같습니다.',
  compare:[['같은 단어가 계속됨','count += 1만 함','apple 1 다음 apple 1 → count 2'],['단어가 바뀜','이전 단어 합계 출력, count 0으로','banana가 오면 apple 2 출력'],['입력 끝','반복문 뒤에서 마지막 단어 출력','orange 1 출력 (없으면 누락)']],
  caution:'이 Reducer는 “같은 키가 연속으로 들어온다”는 전제로 짜여 있습니다. 정렬하지 않은 apple, banana, apple, banana, orange를 넣으면 apple 1, banana 1, apple 1, banana 1, orange 1의 다섯 줄이 나와 집계가 틀립니다. 마지막 if 블록을 빼면 마지막 키(fruit 예제에서는 orange 1)가 사라집니다. 검산법: 최종 건수의 합 = Mapper 출력 줄 수 = 입력 단어 수.',
  refs:[R('ch5',[3,9,10])],
  code:String.raw`#!/usr/bin/env python3
import sys
previous = None
count = 0
for line in sys.stdin:
    word, raw_count = line.rstrip("\n").split("\t", 1)
    if previous is not None and word != previous:
        print(f"{previous}\t{count}")
        count = 0
    previous = word
    count += int(raw_count)
if previous is not None:
    print(f"{previous}\t{count}")`,
  codeExplanation:'ch5 3쪽의 wordcount_reducer.py 전체입니다(수업 설치 자료와 시뮬레이션의 reducer.py도 같은 코드). 키가 바뀌는 순간 이전 키를 출력하는 “경계 감지” 방식이라 입력이 정렬되어 있어야 합니다.',
  extra:'보충 설명: 시뮬레이션 10문장에서는 키 41개가 출력되고, 그중 hadoop 4, the 5를 검증 스크립트가 확인합니다. 41개 건수를 모두 더하면 Mapper 출력 58줄과 같습니다.',
  examples:['쉽게 말하면, 단어별로 정리된 쪽지 더미를 위에서부터 넘기며 같은 단어 장수를 세는 단계입니다.','처리 흐름: apple 1, apple 1 → (banana 등장) apple 2 출력 → banana 1, banana 1 → (orange 등장) banana 2 출력 → (입력 끝) orange 1 출력','꼭 구별할 점: 반복문 안의 출력은 “이전” 단어, 반복문 뒤의 출력은 “마지막” 단어를 위한 것입니다.']},
 {id:'u6-pyexample',title:'9주차 Python 예시로 보는 map·shuffle·reduce 함수',
  core:'9주차 7.3절 예시는 map_phase가 (단어, 1) 목록을, shuffle_phase가 defaultdict(list)로 단어별 값 목록을, reduce_phase가 sum으로 단어별 합계를 만들어 {\'apple\': 3, \'banana\': 4, \'orange\': 2}를 출력합니다.',
  detail:'입력 data는 “apple banana apple”, “banana orange banana”, “orange apple banana” 세 줄입니다. map_phase는 line.split()으로 단어를 나눠 (word, 1) 튜플 9개를 intermediate에 담습니다. shuffle_phase는 grouped_data[key].append(value)로 apple → [1, 1, 1], banana → [1, 1, 1, 1], orange → [1, 1]처럼 같은 키의 값을 목록으로 묶습니다. reduce_phase는 각 목록을 sum해 최종 빈도를 만듭니다. 이 예시는 한 프로그램 안에서 세 단계를 함수로 흉내 낸 것으로, 개념을 보여 주는 데 목적이 있습니다.',
  compare:[['map_phase','(단어, 1) 튜플 목록 생성','튜플 9개'],['shuffle_phase','같은 키의 값을 리스트로 그룹화','banana → [1, 1, 1, 1]'],['reduce_phase','리스트를 sum으로 합산','banana → 4']],
  caution:'9주차 예시의 shuffle은 딕셔너리로 그룹화하므로 정렬이 필요 없고, 5장 Streaming Reducer는 정렬된 줄을 연속 비교하므로 정렬이 꼭 필요합니다. 또 9주차 예시는 split()만 쓰므로 대소문자·문장부호를 정리하지 않습니다. 결과 딕셔너리의 키 순서는 처음 등장한 순서(apple, banana, orange)이며 알파벳 정렬 결과가 아닙니다(보충 설명: Python 3.7 이후 딕셔너리는 삽입 순서를 유지).',
  refs:[R('w9',[19,20])],
  code:String.raw`def shuffle_phase(mapped_data):
    grouped_data = defaultdict(list)
    for key, value in mapped_data:
        grouped_data[key].append(value)
    return grouped_data
def reduce_phase(grouped_data):
    reduced_data = {}
    for key, values in grouped_data.items():
        reduced_data[key] = sum(values)
    return reduced_data
mapped_data = map_phase(data)
grouped_data = shuffle_phase(mapped_data)
reduced_data = reduce_phase(grouped_data)
print("Word Count Results:", reduced_data)`,
  codeExplanation:'w9 19~20쪽 예시에서 shuffle_phase, reduce_phase와 실행부를 발췌했습니다(map_phase는 각 줄을 split해 (word, 1)을 append하는 함수). 실행 결과는 Word Count Results: {\'apple\': 3, \'banana\': 4, \'orange\': 2}입니다.',
  extra:'',
  examples:['쉽게 말하면, MapReduce 세 단계를 한 파이썬 파일 안의 함수 세 개로 축소한 모형입니다.','처리 흐름: 3줄 → 튜플 9개 → {apple: [1,1,1], banana: [1,1,1,1], orange: [1,1]} → {apple: 3, banana: 4, orange: 2}','꼭 구별할 점: 이 예시는 한 프로세스 안의 딕셔너리 그룹화이고, Hadoop의 Shuffle은 여러 노드 사이의 네트워크 전송과 정렬입니다.']},
 {id:'u6-run',title:'로컬 파이프라인 시험과 Hadoop Streaming 분산 실행',
  core:'같은 Mapper·Reducer를 먼저 “mapper | sort | reducer” 로컬 파이프라인으로 시험하고, 입력을 HDFS에 올린 뒤 Hadoop Streaming 작업으로 YARN에 제출하면 결과가 HDFS의 part-* 파일에 저장됩니다.',
  detail:'Hadoop Streaming은 Mapper와 Reducer를 표준 입력·표준 출력으로 데이터를 주고받는 일반 프로그램(여기서는 Python)으로 실행하게 해 줍니다. 5장 3.2절은 Mapper 출력 보기, cat -T로 탭 확인, sort로 정렬 확인, Reducer까지 연결의 네 명령을 차례로 실행하며, 마지막 결과는 apple 2, banana 2, orange 1입니다. 이 로컬 시험은 YARN 애플리케이션 목록에 나타나지 않습니다. 3.3절에서는 hdfs dfs -mkdir -p와 -put으로 입력을 HDFS에 올리고 run_wordcount.sh로 같은 코드를 YARN에 제출하며, 스크립트는 mapreduce.job.reduces=1로 실행합니다. 결과는 hdfs dfs -cat으로 part-*를 보고, hdfs dfs -get으로 컨테이너 로컬 폴더에 내려받아 로컬 결과와 비교합니다.',
  compare:[['로컬 파이프라인','python3 mapper &lt; fruit.txt | sort | python3 reducer','YARN 기록 없음, 정렬만 재현'],['Hadoop Streaming 작업','bash run_wordcount.sh 입력 출력','YARN Applications에 기록, 결과는 HDFS'],['결과 확인','hdfs dfs -cat …/part-*, hdfs dfs -get','로컬 결과와 같아야 하고 합계 5'],['출력 경로가 이미 있음','output-fruit-02처럼 새 이름','기존 데이터를 지우거나 덮어쓰지 않음']],
  caution:'cat -T는 탭을 ^I로 보여 주므로 apple^I1로 보입니다. ^I를 파일이나 코드에 직접 쓰는 것은 아닙니다. hdfs dfs -mkdir만으로는 로컬 파일이 HDFS로 가지 않아 -put이 필요합니다. 작업은 hadoop 계정으로 /home/hadoop/week05에서 실행하고, Permission denied가 나면 whoami, pwd, ls -ld ., test -w .로 계정과 쓰기 권한을 확인합니다. docker compose cp로 복사한 파일은 root 소유일 수 있으므로 PowerShell에서 exec -u 0 … chown -R hadoop:hadoop으로 바꿉니다. 웹 화면은 NameNode http://localhost:9870, YARN Applications http://localhost:18087입니다(자료 기준 포트).',
  refs:[R('ch5',[4,5,6]),R('hinst',[17])],
  code:String.raw`python3 wordcount_mapper.py < fruit.txt
python3 wordcount_mapper.py < fruit.txt | cat -T
python3 wordcount_mapper.py < fruit.txt | sort
python3 wordcount_mapper.py < fruit.txt | sort | python3 wordcount_reducer.py
hdfs dfs -mkdir -p /user/hadoop/week05/input
hdfs dfs -put fruit.txt /user/hadoop/week05/input/fruit.txt
bash run_wordcount.sh /user/hadoop/week05/input/fruit.txt /user/hadoop/week05/output-fruit-01
hdfs dfs -cat /user/hadoop/week05/output-fruit-01/part-*`,
  codeExplanation:'앞의 네 줄은 ch5 5쪽 로컬 시험, 뒤의 네 줄은 ch5 6쪽 HDFS 입력·분산 제출·결과 확인 명령입니다. 모두 hdfs1 컨테이너의 hadoop 계정 bash 터미널에서 실행합니다.',
  extra:'보충 설명: 5장 자료에는 run_wordcount.sh 내부가 나오지 않습니다. 수업 설치 자료의 검증 스크립트(hinst 17쪽)에서는 hadoop jar …/hadoop-streaming-*.jar에 -files로 Mapper·Reducer 파일을 넘기고, -mapper \'python3 wordcount_mapper.py\', -reducer \'python3 reducer.py\', -input, -output을 지정합니다. '+SIM+' 맨 위에도 같은 제출 명령이 있습니다.',
  examples:['쉽게 말하면, 집에서 리허설(로컬 파이프)을 한 뒤 무대(클러스터)에서 같은 대본으로 공연하는 것입니다.','처리 흐름: 로컬 mapper → sort → reducer로 apple 2·banana 2·orange 1 확인 → hdfs dfs -put → run_wordcount.sh 제출 → hdfs dfs -cat part-*로 같은 결과 확인','꼭 구별할 점: 로컬 파이프라인은 YARN에 안 보이고, Streaming 작업만 YARN Applications에 기록됩니다.']},
 {id:'u6-scale',title:'입력 크기를 10배씩 늘려 실행 시간 비교하기',
  core:'generate_sentences.py로 10,000·100,000·1,000,000행 입력을 만들어 같은 Streaming 작업을 실행하고, time -p의 real(초)을 기록해 비교하며, 행 수가 10배라도 시간이 정확히 10배가 되지는 않습니다.',
  detail:'5장 3.5~3.6절은 ten-sentences.txt의 열 문장을 반복해 큰 입력 파일을 만듭니다. generate_sentences.py는 --lines(1~100,000,000)와 --output(.txt)을 받으며 이미 있는 출력 파일에는 쓰지 않습니다. 생성한 파일은 wc -l·wc -c로 확인하고 hdfs dfs -put으로 올린 뒤 time -p bash run_wordcount.sh로 실행합니다. time -p의 real은 명령 시작부터 끝까지 흐른 실제 시간으로 이 실습의 비교 지표이고, user와 sys는 CPU 시간이라 real과 더하거나 대신 적지 않습니다. 시작·스케줄링 비용, 입력 블록 수, Mapper 수가 함께 달라지므로 시간은 행 수에 정비례하지 않습니다.',
  compare:[['real','명령 시작~종료까지 실제 경과 시간','성능표에 기록하는 값'],['user / sys','사용자 모드 / 커널 모드 CPU 시간','경과 시간이 아님, 병렬이면 real보다 클 수 있음'],['실패한 실행','오류로 끝나도 세 값은 출력됨','비교에서 제외하고 원인을 기록'],['10,000행 vs 100,000행','둘 다 한 HDFS 블록이면','Mapper 수가 같을 수 있음']],
  caution:'run_wordcount.sh는 제출부터 HDFS 결과 출력까지 포함하므로 real은 순수 YARN 처리 시간이 아니라 전체 명령의 경과 시간입니다. 모든 크기에서 같은 명령·클러스터·Reducer 수를 써야 비교가 됩니다. 10,000,000행은 1,000,000행 성공 뒤 공간·시간을 확인했을 때만 추가하고, 100,000,000행은 기본 실습에서 실행하지 않습니다. set -o pipefail과 || break는 중간 단계가 실패하면 반복을 멈추게 합니다.',
  refs:[R('ch5',[6,7,8,9])],
  code:String.raw`cd /home/hadoop/week05
set -o pipefail
for n in 100000 1000000; do
  input="/user/hadoop/week05/input/wc-input-$n.txt"
  output="/user/hadoop/week05/output-$n-01"
  python3 generate_sentences.py --lines "$n" --output "wc-input-$n.txt" || break
  hdfs dfs -put "wc-input-$n.txt" "$input" || break
  time -p bash run_wordcount.sh "$input" "$output" || break
done`,
  codeExplanation:'ch5 8쪽 반복문에서 wc -l·wc -c·hdfs dfs -cat 확인 줄을 빼고 핵심만 발췌했습니다. 행 수마다 새 입력 파일과 새 출력 경로를 사용합니다.',
  extra:'',
  examples:['쉽게 말하면, 같은 요리를 1인분, 10인분, 100인분으로 늘려 걸린 시간을 재 보는 실험입니다.','처리 흐름: 행 수 n 생성 → wc로 확인 → HDFS에 -put → time -p로 Streaming 실행 → real과 YARN 상태 기록 → 행 수-시간 그래프','꼭 구별할 점: 기록할 값은 real이며, user·sys는 CPU 시간이라 경과 시간 대신 쓰지 않습니다.']}
 ]});

Object.assign(window.BEGINNER_LESSONS,{
'u6-why':{
 intro:'데이터가 한 컴퓨터의 디스크나 처리 능력을 넘어서면 한 대로는 끝낼 수 없습니다. MapReduce는 일을 여러 노드에 나눠 동시에 처리하고, 그 결과를 정해진 규칙으로 합치는 방법입니다. 9주차 자료는 그 필요성을 네 가지로 정리합니다.',
 terms:[['노드','클러스터를 이루는 컴퓨터 한 대입니다. 실습에서는 hdfs1·hdfs2·hdfs3 컨테이너가 노드 역할을 합니다.'],['병렬 처리','여러 노드가 데이터의 다른 부분을 동시에 처리하는 것입니다.'],['확장성','데이터가 늘면 노드를 추가해 대응할 수 있는 성질입니다.'],['내결함성','일부 노드가 고장 나도 복제된 데이터와 작업 재배치로 처리를 이어 가는 성질입니다.'],['HDFS','Hadoop의 분산 파일 시스템입니다. 입력 데이터와 최종 결과가 저장됩니다.']],
 example:'보충 예시 · 전국 도서관의 책에서 단어 수 세기',
 steps:['책 더미(입력 데이터)를 지역별 도서관(노드)에 나눠 둡니다.','각 도서관이 자기 책만 세어 “단어, 1” 기록을 만듭니다(Map).','같은 단어 기록을 한 담당자에게 모읍니다(Shuffle).','담당자가 단어별로 더해 최종 표를 중앙 서고(HDFS)에 보관합니다(Reduce).'],
 result:'MapReduce의 핵심은 “나눠서 동시에, 같은 키끼리 모아서 합친다”입니다. 노드를 늘리면 확장되고, 복제와 재배치 덕분에 장애에도 버팁니다.'
},
'u6-map':{
 intro:'Map 단계는 원본 문장을 키-값 쌍으로 바꾸는 단계입니다. WordCount에서 키는 단어, 값은 “한 번 나왔다”는 뜻의 1입니다. Mapper는 아직 아무것도 더하지 않습니다.',
 terms:[['표준 입력(stdin)','프로그램이 읽어 들이는 기본 입력 통로입니다. Hadoop Streaming은 입력 줄을 여기로 넣어 줍니다.'],['표준 출력(stdout)','print가 내보내는 기본 출력 통로입니다. Hadoop은 이 줄들을 중간 결과로 받습니다.'],['키-값 쌍','묶는 기준(키)과 그에 딸린 값의 짝입니다. 예: apple과 1'],['탭 문자','키와 값을 구분하는 보이지 않는 문자입니다. 코드에서는 \\t로 씁니다.'],['정규식 [a-z]+','소문자 알파벳이 한 글자 이상 이어진 부분을 찾는 패턴입니다. 숫자·문장부호는 빠집니다.']],
 example:'보충 예시 · “Docker starts each Hadoop node.” 한 줄을 넣으면',
 steps:['lower()로 “docker starts each hadoop node.”가 됩니다.','[a-z]+가 docker, starts, each, hadoop, node 다섯 단어를 찾습니다. 마침표는 빠집니다.','단어마다 단어 탭 1을 출력해 다섯 줄이 나옵니다.','같은 단어가 두 번 나왔다면 그 단어의 줄도 두 번 출력됩니다.'],
 result:'Mapper 출력 줄 수는 입력에 나온 단어 수와 같습니다. fruit.txt는 단어가 5개이므로 apple 1, banana 1, apple 1, banana 1, orange 1의 다섯 줄입니다.',
 lines:['이 파일을 python3로 실행하라는 셔뱅 줄입니다.','정규식 모듈 re를 불러옵니다.','표준 입력을 읽기 위해 sys 모듈을 불러옵니다.','표준 입력에서 한 줄씩 꺼냅니다.','줄을 소문자로 바꾸고 영어 단어만 하나씩 꺼냅니다.','단어와 1을 탭으로 구분해 한 줄 출력합니다.']
},
'u6-shuffle':{
 intro:'Mapper들은 여러 노드에서 제각각 순서로 결과를 냅니다. Reducer가 단어별로 정확히 더하려면 같은 단어의 줄이 같은 Reducer에, 그것도 연달아 도착해야 합니다. 이 정리 작업이 Shuffle·Sort이며 Hadoop이 대신해 줍니다.',
 terms:[['분배(Partition)','키를 보고 어느 Reducer로 보낼지 정하는 일입니다. 같은 키는 항상 같은 Reducer로 갑니다.'],['전송(Shuffle)','Reducer가 각 Mapper 노드에서 자기 몫의 중간 결과를 네트워크로 가져오는 일입니다.'],['정렬·병합(Sort)','가져온 결과를 키 순서로 합쳐 같은 키가 이웃하게 만드는 일입니다.'],['Reducer 수','mapreduce.job.reduces로 정합니다. 5장 실습은 1개라 모든 키가 한 곳으로 갑니다.'],['로컬 sort','리눅스 sort 명령입니다. 한 컴퓨터에서 정렬만 재현합니다.']],
 example:'보충 예시 · 수업 시뮬레이션의 hadoop 추적',
 steps:['10문장 입력이 split 0(1~6행)과 split 1(7~10행)로 나뉩니다.','Map Task 0은 hadoop 1을 세 줄, Map Task 1은 한 줄 출력합니다.','Reduce Task 1개가 두 Map 노드에서 결과를 가져와 키 순서로 병합합니다.','Reducer 입력에는 hadoop 1 네 줄이 연속으로 놓이고, Reducer가 hadoop 4를 출력합니다.'],
 result:'Shuffle·Sort 뒤에는 “같은 키는 같은 Reducer, 같은 키끼리 연속”이 보장됩니다. 그래서 Reducer는 바로 앞 단어와만 비교해도 정확히 셀 수 있습니다.'
},
'u6-reduce':{
 intro:'Reducer는 정렬되어 들어오는 단어 1 줄들을 위에서부터 읽으며 같은 단어의 1을 더합니다. 단어가 바뀌는 순간 앞 단어의 합계를 내보내고, 입력이 끝나면 마지막 단어의 합계를 내보냅니다.',
 terms:[['previous','바로 앞 줄의 단어를 기억하는 변수입니다. 처음에는 None입니다.'],['count','현재 단어의 누적 합계입니다. 단어가 바뀌면 0으로 돌아갑니다.'],['rstrip("\\n")','줄 끝의 줄바꿈 문자를 지웁니다.'],['split("\\t", 1)','첫 번째 탭을 기준으로 한 번만 나눠 단어와 수를 얻습니다.'],['키 경계','정렬된 입력에서 단어가 바뀌는 지점입니다. 여기서 합계를 출력합니다.']],
 example:'보충 예시 · 입력 apple 1, apple 1, banana 1, banana 1, orange 1',
 steps:['apple 두 줄: previous=apple, count가 1, 2로 늘어납니다.','banana가 오면 apple 2를 출력하고 count를 0으로 만든 뒤 banana를 세기 시작합니다.','orange가 오면 banana 2를 출력하고 orange를 1로 셉니다.','반복문이 끝나면 마지막 if 문이 orange 1을 출력합니다.'],
 result:'출력은 apple 2, banana 2, orange 1이고 합은 5로 입력 단어 수와 같습니다. 정렬이 빠지거나 마지막 if 문이 빠지면 결과가 틀어집니다.',
 lines:['python3로 실행하라는 셔뱅 줄입니다.','표준 입력을 읽기 위해 sys를 불러옵니다.','직전 단어를 None으로 시작합니다.','누적 합계를 0으로 시작합니다.','정렬된 입력을 한 줄씩 읽습니다.','줄바꿈을 지우고 첫 탭에서 나눠 단어와 수(문자열)를 얻습니다.','직전 단어가 있고 지금 단어와 다르면, 즉 키가 바뀌었으면',' 직전 단어와 그 합계를 탭으로 구분해 출력합니다.',' 새 단어를 세기 위해 합계를 0으로 되돌립니다.','직전 단어를 지금 단어로 바꿉니다.','수를 정수로 바꿔 합계에 더합니다.','반복문이 끝난 뒤 처리한 단어가 하나라도 있었다면',' 마지막 단어의 합계를 출력합니다.']
},
'u6-pyexample':{
 intro:'9주차 자료는 Hadoop 없이 Python 함수 세 개만으로 MapReduce의 흐름을 보여 줍니다. 실제 분산 처리는 아니지만 각 단계가 무엇을 입력받고 무엇을 내놓는지 한눈에 볼 수 있습니다.',
 terms:[['튜플 (word, 1)','단어와 1을 묶은 값입니다. Streaming의 “단어 탭 1” 한 줄에 해당합니다.'],['intermediate','map_phase가 만든 중간 결과 목록입니다.'],['defaultdict(list)','없는 키를 처음 쓰면 빈 리스트를 자동으로 만들어 주는 딕셔너리입니다.'],['grouped_data','단어별로 1들을 모은 딕셔너리입니다. 예: banana → [1, 1, 1, 1]'],['sum(values)','리스트 안의 수를 모두 더합니다.']],
 example:'보충 예시 · data 세 줄 추적',
 steps:['map_phase: 세 줄을 split해 (apple,1)(banana,1)(apple,1)(banana,1)(orange,1)(banana,1)(orange,1)(apple,1)(banana,1)의 9개를 만듭니다.','shuffle_phase: apple → [1,1,1], banana → [1,1,1,1], orange → [1,1]로 묶습니다.','reduce_phase: 각 리스트를 더해 apple 3, banana 4, orange 2를 만듭니다.','print가 Word Count Results: {\'apple\': 3, \'banana\': 4, \'orange\': 2}를 출력합니다.'],
 result:'함수 세 개의 입출력 형태(튜플 목록 → 키별 리스트 → 키별 합계)를 기억하면 Hadoop의 Map·Shuffle·Reduce가 각각 무엇을 넘기는지 바로 떠올릴 수 있습니다.',
 lines:['shuffle_phase 함수를 정의합니다. Map 결과 목록을 받습니다.','없는 키는 빈 리스트로 시작하는 딕셔너리를 만듭니다.','(키, 값) 튜플을 하나씩 꺼냅니다.','그 키의 리스트에 값을 덧붙여 같은 단어끼리 묶습니다.','묶인 딕셔너리를 돌려줍니다.','reduce_phase 함수를 정의합니다. 묶인 딕셔너리를 받습니다.','최종 결과를 담을 빈 딕셔너리를 만듭니다.','키와 값 리스트를 하나씩 꺼냅니다.','리스트를 모두 더해 그 키의 최종 빈도로 저장합니다.','최종 결과를 돌려줍니다.','Map 단계를 실행해 튜플 목록을 얻습니다.','Shuffle 단계를 실행해 키별 리스트를 얻습니다.','Reduce 단계를 실행해 키별 합계를 얻습니다.','결과 딕셔너리를 출력합니다.']
},
'u6-run':{
 intro:'Hadoop Streaming 덕분에 Java가 아닌 Python 파일도 Mapper·Reducer가 될 수 있습니다. 두 파일은 표준 입력으로 읽고 표준 출력으로 쓰기만 하면 됩니다. 그래서 클러스터에 올리기 전에 리눅스 파이프(|)로 똑같이 연결해 먼저 시험할 수 있습니다.',
 terms:[['파이프(|)','앞 명령의 출력을 뒤 명령의 입력으로 넘기는 셸 기호입니다.'],['입력 리다이렉션(<)','파일 내용을 프로그램의 표준 입력으로 넣습니다.'],['cat -T','탭 문자를 ^I로 보이게 출력합니다.'],['hdfs dfs -put / -get','로컬 파일을 HDFS로 올리기 / HDFS 파일을 로컬로 내려받기입니다.'],['part-*','Reducer가 HDFS 출력 폴더에 쓰는 결과 파일입니다. Reducer 1개면 part-00000 하나입니다.'],['YARN Applications','클러스터에 제출된 작업 목록 화면입니다(실습 http://localhost:18087).']],
 example:'보충 예시 · 로컬 결과와 분산 결과 비교',
 steps:['로컬에서 mapper → sort → reducer를 실행해 apple 2, banana 2, orange 1을 확인합니다.','HDFS에 입력 폴더를 만들고 fruit.txt를 -put으로 올립니다.','run_wordcount.sh에 HDFS 입력 경로와 새 출력 경로를 주어 제출합니다.','hdfs dfs -cat …/part-*로 결과를 보고 로컬 결과와 같은지, 합계가 5인지 확인합니다.','YARN Applications에서는 Streaming 작업만 보이고 로컬 시험은 보이지 않음을 확인합니다.'],
 result:'코드는 같고 실행 장소만 다릅니다. 로컬 파이프라인은 빠른 논리 확인용, Hadoop Streaming은 HDFS·YARN을 쓰는 실제 분산 실행입니다.',
 lines:['Mapper만 실행해 다섯 줄 출력을 확인합니다.','같은 출력을 cat -T로 보며 탭이 ^I로 보이는지 확인합니다.','Mapper 출력을 sort해 같은 단어가 연속되는지 확인합니다.','정렬 결과를 Reducer에 넣어 최종 건수 세 줄을 얻습니다.','HDFS에 입력 폴더를 만듭니다(-p는 상위 폴더까지 생성).','로컬 fruit.txt를 HDFS 입력 폴더로 올립니다.','스크립트로 Hadoop Streaming 작업을 YARN에 제출합니다(입력 경로, 새 출력 경로).','HDFS 출력 폴더의 part 파일 내용을 화면에 출력합니다.']
},
'u6-scale':{
 intro:'작은 입력으로 동작을 확인했다면 입력을 키워 시간이 어떻게 변하는지 봅니다. 같은 명령·같은 클러스터·같은 Reducer 수로 행 수만 바꿔야 공정한 비교가 됩니다.',
 terms:[['generate_sentences.py','열 문장을 반복해 원하는 행 수의 새 TXT 파일을 만드는 스크립트입니다.'],['wc -l / wc -c','파일의 행 수 / 바이트 수를 셉니다.'],['time -p','명령 실행 시간을 real·user·sys 세 값(초)으로 보여 줍니다.'],['real','명령 시작부터 끝까지 실제로 흐른 시간입니다. 비교 지표입니다.'],['user·sys','사용자 모드·커널 모드에서 CPU를 쓴 시간입니다. 경과 시간이 아닙니다.']],
 example:'보충 예시 · time -p 출력 읽기',
 steps:['real 52.3, user 9.1, sys 1.2가 나왔다면 표에는 real 52.3초만 적습니다.','명령이 오류로 끝났다면 세 값이 나와도 기록하지 않습니다.','행 수-real 그래프를 그리고, 정확히 10배가 아닌 이유를 시작 비용·블록 수·Mapper 수로 설명합니다.'],
 result:'실행 시간은 입력 크기에 정비례하지 않습니다. 작업 시작·스케줄링 같은 고정 비용이 있고, 블록 수와 Mapper 수가 함께 바뀌기 때문입니다.',
 lines:['hadoop 계정의 실습 폴더로 이동합니다.','파이프 중간 명령이 실패해도 실패로 처리되게 합니다.','행 수 100,000과 1,000,000에 대해 반복합니다.','이번 행 수의 HDFS 입력 경로를 정합니다.','이번 행 수의 새 HDFS 출력 경로를 정합니다.','해당 행 수의 로컬 입력 파일을 만들고, 실패하면 반복을 멈춥니다.','로컬 파일을 HDFS로 올리고, 실패하면 멈춥니다.','Streaming 작업을 실행하며 시간을 재고, 실패하면 멈춥니다.','반복문을 끝냅니다.']
}
});
for(const t of C.weeks.at(-1).topics){const l=window.BEGINNER_LESSONS[t.id];t.professorNotes=t.professorNotes||[];t.beginnerText=[l.intro,l.terms.flat().join(' '),l.example,...l.steps,l.result,...(l.lines||[])].join(' ');}

const P=(id,topic,difficulty,prompt,answer,opts,explanation,refs)=>{
 const options=opts.map(([text,reason],i)=>({text,reason,correct:i===answer}));
 return {id,week:U,topic,difficulty,prompt,options,answer,explanation,refs};
};
C.questions.push(
 P('f6-p01','u6-map','기초','wordcount_mapper.py에 “Docker starts each Hadoop node.” 한 줄을 입력했을 때의 출력으로 옳은 것은?',0,[
  ['docker 1, starts 1, each 1, hadoop 1, node 1의 다섯 줄(각각 단어와 1이 탭으로 구분)','소문자화 후 [a-z]+로 단어를 뽑아 단어마다 1을 출력하므로 맞습니다.'],
  ['Docker 1, starts 1, each 1, Hadoop 1, node. 1의 다섯 줄','line.lower()로 소문자가 되고 정규식이 마침표를 제외하므로 원문 대소문자·마침표가 남지 않습니다.'],
  ['docker starts each hadoop node 1의 한 줄','Mapper는 줄 전체가 아니라 단어마다 한 줄씩 출력합니다.'],
  ['hadoop 1 한 줄만 출력','특정 단어만 고르는 조건은 코드에 없습니다.'],
  ['docker 5 한 줄','값은 항상 1이며 Mapper는 합산하지 않습니다.']],
  '정규화 Mapper는 줄을 소문자로 바꾸고 영어 단어만 뽑아 단어마다 “단어 탭 1”을 출력합니다. 마침표는 단어에 포함되지 않습니다.',[R('ch5',[2])]),
 P('f6-p02','u6-map','심화','[보충] 수업 시뮬레이션의 10문장에는 “The”가 문장 첫머리에 4번, 소문자 “the”가 1번 나온다. Mapper를 공백 분리만 하는 기본 mapper.py로 바꾸어 sort와 reducer.py로 집계하면 이 단어의 결과는?',3,[
  ['the 5 한 줄','the 5는 소문자로 통일하는 wordcount_mapper.py를 썼을 때의 결과입니다.'],
  ['The 5 한 줄','기본 mapper.py는 대소문자를 바꾸지 않으므로 소문자 the가 The에 합쳐지지 않습니다.'],
  ['the 1 한 줄만 나오고 The는 집계되지 않음','대문자 The도 공백으로 분리된 단어로 출력되어 집계됩니다.'],
  ['The 4와 the 1이 서로 다른 키로 두 줄 출력됨','line.split()은 대소문자를 구분한 문자열 그대로 키로 쓰므로 두 키가 따로 집계됩니다.'],
  ['The 1이 네 줄, the 1이 한 줄 출력됨','reducer.py가 연속된 같은 키를 합산하므로 The는 한 줄로 합쳐집니다.']],
  '수업 설치 자료는 기본 mapper.py가 공백으로만 나누어 대소문자·문장부호를 정리하지 않으므로 집계값이 달라질 수 있다고 설명합니다. 그래서 검증에는 소문자화하는 wordcount_mapper.py를 씁니다.',[R('hinst',[23,30]),R('ch5',[2])]),
 P('f6-p03','u6-shuffle','적용','10문장 입력이 split 두 개로 나뉘어 Map Task 0은 hadoop 1을 세 줄, Map Task 1은 한 줄 출력했다. Reducer가 1개일 때 Shuffle·Sort 뒤 Reducer가 받는 hadoop 관련 입력과 최종 출력으로 옳은 것은?',1,[
  ['hadoop 3과 hadoop 1 두 줄을 받아 hadoop 4를 출력','Combiner가 없으므로 Map 쪽에서 3으로 미리 합쳐지지 않습니다.'],
  ['hadoop 1 네 줄을 연속으로 받아 hadoop 4를 출력','같은 키는 같은 Reducer로 분배되고 정렬·병합으로 이웃하게 놓이므로 네 줄이 연속되어 4로 합산됩니다.'],
  ['Map Task별로 따로 받아 hadoop 3과 hadoop 1 두 줄을 출력','Shuffle·Sort가 두 Mapper의 결과를 병합하므로 같은 키는 한 번에 합산됩니다.'],
  ['hadoop 1 네 줄을 받지만 사이사이 다른 단어가 끼어 hadoop 1이 네 번 출력','정렬·병합 뒤에는 같은 키가 서로 이웃합니다.'],
  ['Reducer는 hadoop을 받지 않고 Mapper가 hadoop 4를 바로 HDFS에 저장','최종 합계는 Reducer가 만들고, Map 출력은 중간 결과입니다.']],
  'Partition은 같은 키를 같은 Reducer로 보내고, Shuffle이 여러 노드의 결과를 가져오며, Sort가 키 순으로 병합해 같은 키를 연속시킵니다. 그래서 Reducer는 hadoop 1 네 줄을 더해 hadoop 4를 냅니다.',[R('ch5',[3])]),
 P('f6-p04','u6-reduce','적용','wordcount_reducer.py가 apple 1, apple 1, banana 1을 차례로 읽는다. 세 번째 줄(banana 1)을 처리한 직후의 상태로 옳은 것은?',4,[
  ['아무것도 출력하지 않았고 previous=apple, count=3','banana는 apple과 다른 키이므로 키 변경 처리가 일어납니다.'],
  ['apple 1을 출력했고 previous=banana, count=1','두 번째 apple까지 더해 apple의 합계는 2입니다.'],
  ['apple 2와 banana 1을 모두 출력했고 count=0','banana의 합계는 반복문 뒤나 다음 키 변경 때 출력됩니다.'],
  ['apple 2를 출력했고 previous=apple, count=0','출력과 초기화 뒤 previous=word로 banana가 되고 count에 1이 더해집니다.'],
  ['apple 2를 출력했고 previous=banana, count=1','word != previous여서 apple 2를 출력하고 count를 0으로 만든 뒤 previous=banana, count=1이 됩니다.']],
  '키가 바뀌는 줄에서는 ① 이전 키 합계 출력 ② count=0 ③ previous=현재 단어 ④ count += 값 순으로 진행됩니다.',[R('ch5',[3])]),
 P('f6-p05','u6-pyexample','적용','9주차 Python 예시의 data 리스트에 “kiwi apple” 한 줄을 추가해 실행하면 출력되는 결과로 옳은 것은?',2,[
  ['{\'apple\': 3, \'banana\': 4, \'orange\': 2}','추가한 줄의 apple과 kiwi가 반영되지 않은 원래 결과입니다.'],
  ['{\'apple\': 4, \'banana\': 4, \'orange\': 2}','kiwi도 map_phase에서 (kiwi, 1)로 만들어져 결과에 들어갑니다.'],
  ['{\'apple\': 4, \'banana\': 4, \'orange\': 2, \'kiwi\': 1}','apple이 하나 늘어 4가 되고 kiwi가 새 키로 처음 등장 순서대로 끝에 추가됩니다.'],
  ['{\'apple\': 4, \'banana\': 4, \'kiwi\': 1, \'orange\': 2}','defaultdict는 처음 등장한 순서를 유지하므로 kiwi는 orange 뒤에 옵니다.'],
  ['{\'kiwi\': 1, \'apple\': 1}','reduce_phase는 전체 data를 합산하므로 마지막 줄만 따로 집계되지 않습니다.']],
  '원래 결과 apple 3, banana 4, orange 2에 apple 1과 새 키 kiwi 1이 더해집니다. 키는 처음 등장한 순서로 들어가므로 kiwi는 마지막입니다(보충 설명: Python 딕셔너리의 삽입 순서 유지).',[R('w9',[19,20])]),
 P('f6-p06','u6-run','적용','hdfs dfs -get으로 결과 파일을 내려받는데 Permission denied가 났다. 5장 자료가 안내하는 대응으로 가장 알맞은 것은?',0,[
  ['whoami, pwd, ls -ld ., test -w .로 계정과 쓰기 권한을 확인하고 hadoop 계정으로 /home/hadoop/week05에서 다시 실행한다','자료는 hadoop 계정이 쓸 수 있는 실습 폴더에서 실행하라고 안내합니다.'],
  ['/opt/hadoop/lab/jobs로 이동해 원본 파일 옆에 저장한다','그 폴더는 읽기용이며 root 소유라 파일 생성이 거부될 수 있습니다.'],
  ['NameNode를 다시 포맷한다','포맷은 HDFS 데이터를 지우는 조치이며 자료는 기존 NameNode 볼륨을 다시 포맷하지 말라고 합니다.'],
  ['hadoop@hdfs1 터미널에서 chown만 입력한다','hadoop 계정의 chown은 Operation not permitted가 나며, 권한 수정은 PowerShell에서 exec -u 0으로 합니다.'],
  ['기존 결과 파일을 지우고 같은 이름으로 덮어쓴다','권한 문제를 해결하지 못하며, 자료는 같은 이름 파일이 있으면 다른 이름을 쓰라고 합니다.']],
  'hdfs dfs -get은 현재 컨테이너의 로컬 폴더에 파일을 저장합니다. 따라서 실행 계정과 현재 폴더 쓰기 권한이 핵심입니다.',[R('ch5',[5,6])]),
 P('f6-p07','u6-why','기초','9주차 7.4절의 Hadoop MapReduce 동작 순서로 옳은 것은?',3,[
  ['Map 작업 할당 → 데이터 분산 → Reduce 작업 할당 → Shuffle → HDFS 저장','데이터가 먼저 HDFS에 분산되어 있어야 블록을 Map 작업에 할당할 수 있고, Shuffle은 Reduce 전입니다.'],
  ['데이터 분산 → Shuffle → Map 작업 할당 → Reduce 작업 할당 → HDFS 저장','Shuffle은 Map 결과(중간 결과)를 정리하는 단계라 Map 뒤에 옵니다.'],
  ['데이터 분산 → Map 작업 할당 → Reduce 작업 할당 → Shuffle → HDFS 저장','Reduce는 Shuffle로 그룹화된 데이터를 받아야 하므로 Shuffle이 먼저입니다.'],
  ['데이터 분산 → Map 작업 할당 → Shuffle과 그룹화 → Reduce 작업 할당 → HDFS에 결과 저장','7.4절의 다섯 단계 순서와 같습니다.'],
  ['HDFS 저장 → 데이터 분산 → Map 작업 할당 → Shuffle → Reduce 작업 할당','최종 결과 저장은 Reduce 뒤의 마지막 단계입니다.']],
  '입력 블록이 노드에 분산되고, 블록마다 Map 작업이 할당되며, Shuffle로 같은 키를 모은 뒤 Reduce가 합산하고, 결과는 HDFS에 저장됩니다.',[R('w9',[20,21])]),
 P('f6-p08','u6-scale','심화','100,000행 Streaming 작업을 time -p로 실행해 real 48.20, user 12.50, sys 2.10이 출력되고 작업은 정상 완료되었다. 5장 측정표에 적을 값과 그 이유로 옳은 것은?',1,[
  ['user+sys인 14.60초, CPU를 실제로 쓴 시간이므로','user·sys는 CPU 시간이라 경과 시간 비교에 쓰지 않고 real과 합산하지도 않습니다.'],
  ['real 48.20초, 명령 시작부터 종료까지 실제로 흐른 시간이 비교 지표이므로','자료는 real을 이 실습의 비교 지표로 정합니다.'],
  ['real+user+sys인 62.80초, 전체 비용을 모두 반영해야 하므로','세 값을 단순 합산하지 말라고 명시되어 있습니다.'],
  ['user 12.50초, Python Mapper·Reducer가 실행된 시간이므로','user는 사용자 모드 CPU 시간이며 경과 시간이 아닙니다.'],
  ['기록하지 않는다, real에는 결과 출력 시간까지 포함되므로','결과 출력까지 포함된 전체 경과 시간임을 알고 같은 조건으로 비교하면 됩니다. 기록하지 않는 경우는 실패한 실행입니다.']],
  'real은 실제 경과 시간이라 표에 적고, user와 sys는 CPU 시간이라 대신 쓰거나 더하지 않습니다. run_wordcount.sh 전체의 경과 시간이므로 순수 YARN 처리 시간은 아닙니다.',[R('ch5',[8])])
);
C.practiceIds.push('f6-p01','f6-p02','f6-p03','f6-p04','f6-p05','f6-p06','f6-p07','f6-p08');

C.examSets.push({id:`week-${U}`,title:'5장 모의고사',subtitle:'MapReduce 필요성 · Map · Shuffle·Sort · Reduce · 로컬/분산 실행 · 입력 크기 실험',ids:[]});
const add=(topic,source,pages,rows)=>window.addMockQuestions(`week-${U}`,U,topic,source,pages,rows);
add('u6-why','w9',[18],`
한 컴퓨터로 처리하기 어려운 대량 데이터를 MapReduce가 다루는 기본 방식으로 9주차 자료가 설명한 것은?|데이터를 여러 노드에 나눠 각 노드에서 병렬로 처리한다|모든 데이터를 가장 성능 좋은 노드 한 대로 모아 순차 처리한다~분산 병렬 처리가 핵심이므로 한 노드 집중은 반대 개념이다|데이터를 압축해 하나의 파일로 만든 뒤 한 번에 읽는다~압축은 자료가 든 MapReduce의 필요성과 관계가 없다|사용자가 노드마다 직접 접속해 같은 명령을 손으로 반복한다~MapReduce는 프레임워크가 작업을 나눠 배치하는 모델이다|Reduce 단계만 사용해 원본 데이터를 바로 합산한다~Map 단계에서 키-값 쌍으로 바꾸는 과정이 먼저 필요하다|7.1절은 대량 데이터를 여러 노드에 분산해 병렬로 처리하는 것을 첫 번째 필요성으로 든다.
데이터 양이 계속 늘어날 때 MapReduce 환경이 대응하는 방법으로 자료가 말한 ‘확장성’의 내용은?|클러스터의 노드를 추가해 처리 능력을 늘린다|입력 데이터 일부를 버려 처리량을 맞춘다~확장성은 데이터를 줄이는 것이 아니라 처리 자원을 늘리는 것이다|Reduce 단계를 생략해 처리 시간을 줄인다~단계를 생략하면 집계 결과가 나오지 않는다|모든 노드를 하나의 노드로 합친다~노드를 줄이는 것은 확장과 반대이다|복제 계수를 1로 낮춘다~복제 계수는 내결함성과 관련되며 확장 방법이 아니다|자료는 데이터가 늘어도 노드를 확장해 처리할 수 있고 필요에 따라 노드 수를 조정한다고 설명한다.
일부 노드에 장애가 생겨도 MapReduce가 처리를 이어 갈 수 있는 근거로 자료가 든 것은?|데이터가 여러 노드에 복제되어 있고 작업을 다른 노드로 재배치한다|장애 노드의 작업은 버리고 남은 결과만 출력한다~자료는 작업을 다른 노드로 재배치해 안정적으로 처리한다고 했다|사용자가 장애 노드를 수리할 때까지 전체 작업이 멈춘다~그렇다면 내결함성이라고 부를 수 없다|모든 데이터를 NameNode 한 곳에만 저장한다~한 곳에만 저장하면 장애에 취약하다|Map 단계를 두 번 실행해 결과를 비교한다~자료가 든 내결함성 근거는 복제와 재배치이다|내결함성은 데이터 복제와 작업 재배치 덕분에 일부 노드 장애에도 처리를 유지하는 성질이다.
9주차 자료가 말하는 ‘일관된 데이터 처리 모델’의 의미로 가장 알맞은 것은?|처리 작업을 Map 단계와 Reduce 단계로 나눠 같은 구조로 수행한다|모든 데이터를 같은 크기의 파일로 맞춘다~파일 크기 통일은 처리 모델과 관계가 없다|모든 노드가 같은 결과를 중복 계산한다~중복 계산은 일관된 처리 모델의 의미가 아니다|하나의 프로그래밍 언어만 쓰도록 강제한다~Streaming은 Python 같은 다른 언어도 쓸 수 있다|데이터를 한 번만 읽고 다시는 처리하지 않는다~자료의 설명과 관계없다|작업을 Map과 Reduce 두 단계 구조로 나눠 대규모 분석을 단순하고 일관성 있게 수행한다는 뜻이다.
`);
add('u6-map','ch5',[2],`
fruit.txt(apple banana apple / banana orange)를 wordcount_mapper.py로 처리하면 출력되는 줄 수는?|5줄|3줄~3은 서로 다른 단어 수이며 Mapper는 같은 단어도 나올 때마다 따로 출력한다|2줄~2는 입력 줄 수이다|1줄~Mapper는 단어마다 한 줄씩 출력한다|10줄~단어 하나에 한 줄이므로 단어 출현 수 5와 같다|Mapper는 단어가 나올 때마다 단어와 1을 한 줄 출력하므로 출력 줄 수는 단어 출현 수 5와 같다.
Mapper 출력 한 줄 ‘banana(탭)1’에서 키와 값으로 옳은 것은?|키는 banana, 값은 1|키는 1, 값은 banana~WordCount에서는 단어가 키, 건수가 값이다|키는 banana, 값은 banana가 나온 전체 횟수~Mapper 단계의 값은 항상 1이며 합산하지 않는다|키와 값 없이 한 덩어리 문자열이다~탭을 기준으로 키와 값이 나뉜다|키는 탭 문자, 값은 banana1~탭은 구분자일 뿐 키가 아니다|단어가 키, 숫자 1이 값이며 둘 사이는 탭 한 개로 구분된다.
입력 줄 ‘Hadoop stores data across three nodes.’를 wordcount_mapper.py에 넣었을 때 첫 번째와 마지막 출력의 키는?|hadoop과 nodes|Hadoop과 nodes.~lower()로 소문자가 되고 정규식 [a-z]+가 마침표를 제외한다|hadoop과 three~마지막 단어는 nodes이다|stores와 nodes~첫 단어 Hadoop도 hadoop으로 출력된다|hadoop stores data across three nodes 하나뿐~Mapper는 줄 전체가 아니라 단어마다 출력한다|소문자화 후 영어 단어만 뽑으므로 hadoop 1부터 nodes 1까지 여섯 줄이 나온다.
wordcount_mapper.py의 print 문에 쓴 \\t가 실제로 하는 일은?|키와 값 사이에 실제 탭 문자 한 개를 넣는다|화면에 백슬래시와 t 두 글자를 그대로 찍는다~교재는 \\t가 글자가 아니라 탭 문자 표기라고 설명한다|줄을 바꾼다~줄바꿈은 \\n이다|공백 네 칸을 넣는다~탭은 공백 여러 칸과 다른 하나의 문자이다|값 1을 정수형으로 바꾼다~형 변환과 관계없다|\\t는 실제 탭 문자 한 개를 뜻하며 cat -T로 보면 ^I로 표시된다.
한 줄에 apple이 두 번 나오면 Mapper 단계에서 apple은 어떻게 출력되는가?|apple 1이 두 줄 출력되고 이 단계에서는 합산하지 않는다|apple 2가 한 줄 출력된다~합산은 Reducer의 역할이다|apple 1이 한 줄만 출력되고 중복은 버려진다~중복을 제거하는 코드는 없다|apple 0이 두 줄 출력된다~값은 항상 1이다|출력되지 않는다~단어가 나올 때마다 출력한다|교재는 같은 단어가 두 번 나오면 두 줄을 출력하며 이 단계에서는 합산하지 않는다고 설명한다.
`);
add('u6-shuffle','ch5',[3],`
Hadoop이 Mapper 출력의 키를 보고 어느 Reducer가 받을지 정하는 단계는?|분배(Partition)|전송(Shuffle)~전송은 정해진 몫을 Reducer가 네트워크로 가져오는 단계이다|정렬·병합(Sort)~정렬·병합은 가져온 결과를 키 순서로 합치는 단계이다|합산(Reduce)~합산은 Python Reducer가 하는 마지막 단계이다|입력 분할(Split)~입력 분할은 Map 이전에 입력을 나누는 일이다|분배 단계는 키를 기준으로 받을 Reducer를 정하며 같은 키는 같은 Reducer로 보낸다.
Reducer가 여러 노드의 Mapper에서 자신에게 배정된 중간 결과를 네트워크로 가져오는 과정은?|전송(Shuffle)|분배(Partition)~분배는 어느 Reducer가 받을지 정하는 단계이다|정렬·병합(Sort)~정렬·병합은 가져온 뒤 키 순서로 합치는 단계이다|Map~Map은 중간 결과를 만드는 단계이다|HDFS 복제~복제는 저장 안정성을 위한 기능이며 Shuffle 단계가 아니다|전송 단계에서 여러 노드의 Mapper 결과가 한 Reducer로 모인다.
Shuffle·Sort가 끝나 Reducer에 전달되는 입력의 특징으로 옳은 것은?|같은 키의 줄이 서로 이웃하도록 키 순서로 정렬되어 있다|Mapper가 출력한 순서 그대로 섞여 있다~그렇다면 연속 비교 방식 Reducer가 정확히 셀 수 없다|같은 키의 값이 이미 모두 더해져 있다~합산은 Reducer가 한다|키는 사라지고 값 1만 남아 있다~Reducer는 키와 값을 함께 받는다|입력 원문 문장이 그대로 들어 있다~Reducer는 Mapper의 키·값 줄을 받는다|정렬·병합으로 같은 단어의 줄이 이웃하게 되어 Reducer가 연속된 같은 키를 합산할 수 있다.
로컬 파이프라인의 sort와 Hadoop Shuffle을 비교한 설명으로 옳은 것은?|로컬 sort는 정렬만 재현하고 Reducer 배정과 노드 간 네트워크 전송은 하지 않는다|로컬 sort도 여러 노드에서 결과를 네트워크로 가져온다~한 컴퓨터의 파이프라인에서 정렬할 뿐이다|Hadoop Shuffle은 정렬을 하지 않는다~Hadoop은 가져온 결과를 키 순서로 병합한다|둘 다 YARN Applications에 기록된다~로컬 실행은 YARN에 나타나지 않는다|로컬 sort는 같은 단어의 1을 더해 준다~sort는 정렬만 하고 합산은 Reducer가 한다|교재는 로컬 sort가 같은 단어를 연속시키지만 Hadoop Shuffle의 분배·전송은 수행하지 않는다고 설명한다.
5장 실습에서 Reducer를 1개로 지정한 이유로 교재가 든 것은?|로컬 결과와 쉽게 비교하기 위해서|Reducer가 2개 이상이면 Hadoop Streaming이 동작하지 않아서~Reducer 수는 늘릴 수 있으며 1개는 비교를 쉽게 하려는 선택이다|Reducer 1개일 때만 Shuffle이 생략되어서~Reducer가 1개여도 분배·전송·정렬은 일어난다|Mapper도 반드시 1개여야 해서~Mapper 수는 입력 분할 방식에 따라 달라질 수 있다|Python은 Reducer 하나만 실행할 수 있어서~언어 제약과 관계없다|Reducer가 1개면 모든 키가 한 곳으로 가므로 결과가 로컬 실행 결과와 같은 한 파일로 나온다.
두 Mapper가 각각 ‘apple banana apple’과 ‘banana orange’를 처리했다. Shuffle·Sort 뒤 하나의 Reducer가 받는 입력 순서로 옳은 것은?|apple 1, apple 1, banana 1, banana 1, orange 1|apple 1, banana 1, apple 1, banana 1, orange 1~정렬 전 Mapper 출력 순서이다|apple 2, banana 2, orange 1~합산된 최종 결과이며 Reducer의 출력이다|banana 1, banana 1, apple 1, apple 1, orange 1~키 순서(사전순)로 정렬되므로 apple이 먼저다|orange 1, banana 1, banana 1, apple 1, apple 1~역순 정렬은 하지 않는다|키 순서로 병합되어 같은 단어가 이웃하므로 apple 두 줄, banana 두 줄, orange 한 줄 순서가 된다.
`);
add('u6-reduce','ch5',[3],`
정렬된 입력 apple 1, apple 1, banana 1, banana 1, orange 1을 wordcount_reducer.py에 넣었을 때 출력은?|apple 2, banana 2, orange 1의 세 줄|apple 2, banana 2의 두 줄~반복문 뒤의 if 문이 마지막 키 orange 1도 출력한다|apple 1, apple 1, banana 1, banana 1, orange 1~Reducer는 연속된 같은 키를 합산한다|5 한 줄~단어별 합계를 출력한다|apple, banana, orange의 세 줄(숫자 없음)~단어와 합계를 탭으로 구분해 출력한다|연속된 같은 키의 값을 더하고 마지막 키도 반복문 뒤에서 출력하므로 세 줄이 나온다.
Reducer 코드에서 word != previous 조건이 참이 되었을 때 하는 일은?|이전 단어의 합계를 출력하고 count를 0으로 되돌린다|현재 단어의 합계를 출력한다~현재 단어는 아직 다 세지 않았으므로 이전 단어를 출력한다|프로그램을 종료한다~다음 단어를 계속 센다|count에 2를 더한다~값은 int(raw_count)만큼 더한다|아무것도 하지 않고 다음 줄로 넘어간다~키 경계에서는 출력과 초기화를 한다|키가 바뀌는 순간 직전 키의 누적 합계를 출력하고 새 키를 세기 위해 count를 초기화한다.
Reducer 코드 끝의 ‘if previous is not None:’ 출력 블록을 지우고 fruit 예제를 실행하면 결과에서 빠지는 줄은?|orange 1|apple 2~apple 2는 banana가 나올 때 반복문 안에서 출력된다|banana 2~banana 2는 orange가 나올 때 반복문 안에서 출력된다|모든 줄~반복문 안 출력은 그대로 일어난다|빠지는 줄은 없다~마지막 키는 다음 키가 없어 반복문 안에서 출력되지 않는다|마지막 단어는 뒤에 다른 키가 없으므로 반복문 뒤에서 출력해야 빠뜨리지 않는다.
WordCount 최종 결과의 건수를 모두 더한 값과 항상 같아야 하는 것은?|입력의 단어 출현 수(Mapper 출력 줄 수)|입력 파일의 줄 수~fruit.txt는 2줄이지만 합계는 5이다|서로 다른 단어의 개수~서로 다른 단어는 3개이다|Reducer의 수~Reducer 수와 합계는 관계없다|HDFS 블록 수~블록 수와 관계없다|교재는 결과 세 건의 합계 5가 입력 단어 다섯 개와 같아야 한다고 검산법을 제시한다.
정렬하지 않은 Mapper 출력(apple, banana, apple, banana, orange 순, 값은 모두 1)을 그대로 wordcount_reducer.py에 넣으면 출력은?|apple 1, banana 1, apple 1, banana 1, orange 1의 다섯 줄|apple 2, banana 2, orange 1~이 Reducer는 연속된 같은 키만 합치므로 떨어진 apple은 합쳐지지 않는다|오류가 나서 아무것도 출력되지 않는다~형식은 맞으므로 실행은 된다|apple 1, banana 1, orange 1의 세 줄~다시 나온 apple과 banana도 새 키 경계로 출력된다|orange 1 한 줄~앞의 키들도 키가 바뀔 때마다 출력된다|매 줄마다 키가 바뀌므로 각각 1로 출력되어 sort를 빼면 집계가 달라진다.
`);
add('u6-pyexample','w9',[19,20],`
9주차 Python 예시(data: apple banana apple / banana orange banana / orange apple banana)의 실행 결과는?|Word Count Results: {'apple': 3, 'banana': 4, 'orange': 2}|Word Count Results: {'apple': 2, 'banana': 2, 'orange': 1}~5장 fruit.txt 두 줄의 결과와 혼동한 것이다|Word Count Results: {'apple': 3, 'banana': 3, 'orange': 3}~banana는 네 번 나온다|Word Count Results: 9~단어별로 합계를 낸다|Word Count Results: {'banana': 4, 'apple': 3, 'orange': 2}~키는 처음 등장한 순서로 들어가므로 apple이 먼저이다|세 줄에서 apple 3번, banana 4번, orange 2번이 나오므로 자료의 실행 결과와 같다.
9주차 예시의 shuffle_phase가 만든 grouped_data에서 banana 키의 값은?|[1, 1, 1, 1]|4~합계 4는 reduce_phase의 결과이다|[4]~shuffle은 더하지 않고 값을 리스트로 모으기만 한다|1~같은 키의 값을 모두 모은다|['banana', 'banana', 'banana', 'banana']~리스트에는 키가 아니라 값 1이 들어간다|shuffle_phase는 grouped_data[key].append(value)로 같은 키의 1을 리스트에 모은다.
9주차 예시의 map_phase가 반환하는 intermediate 목록의 원소 개수는?|9개|3개~3은 입력 줄 수이다|3개(apple, banana, orange)~중복 단어도 각각 튜플로 만든다|1개~줄마다 단어마다 튜플을 만든다|18개~튜플 하나가 원소 하나이므로 단어 수 9와 같다|세 줄에 단어가 3개씩 있어 (word, 1) 튜플이 9개 만들어진다.
9주차 Python 예시의 shuffle과 Hadoop Streaming 실행의 Shuffle을 비교한 설명으로 옳은 것은?|예시는 한 프로그램 안에서 딕셔너리로 그룹화하지만 Hadoop은 프레임워크가 네트워크로 같은 키를 모으고 정렬한다|예시도 여러 노드 사이에서 네트워크로 데이터를 옮긴다~예시는 하나의 Python 프로세스 안에서 실행된다|Hadoop Streaming에서는 shuffle.py를 직접 작성해야 한다~Shuffle·Sort는 Hadoop이 처리하므로 별도 파일이 필요 없다|두 방식 모두 Shuffle 단계에서 값을 합산한다~합산은 Reduce 단계가 한다|예시의 shuffle은 반드시 키를 알파벳순으로 정렬한다~defaultdict 그룹화는 정렬하지 않는다|예시는 개념 시연용 단일 프로세스 그룹화이고, Hadoop은 분배·전송·정렬을 프레임워크가 수행한다.
`);
add('u6-run','ch5',[5,6],`
Mapper 출력 뒤에 cat -T를 붙여 실행하면 fruit 예제의 첫 줄은 어떻게 보이는가?|apple^I1|apple\\t1~cat -T는 탭을 ^I로 바꿔 보여 준다|apple 1(공백 한 칸)~탭이 눈에 보이게 표시된다|apple:1~콜론은 출력하지 않는다|apple^I2~Mapper의 값은 1이다|cat -T는 탭 문자를 눈에 보이는 ^I로 표시하므로 apple^I1로 보인다.
Mapper, sort, Reducer를 파이프로 연결한 로컬 시험만 실행했을 때 YARN Applications 화면은?|이 작업이 표시되지 않는다|이 작업이 RUNNING으로 표시된다~로컬 파이프라인은 YARN에 제출되지 않는다|Mapper와 Reducer가 각각 별도 작업으로 표시된다~로컬 실행은 어느 것도 YARN에 기록되지 않는다|sort만 작업으로 표시된다~sort도 로컬 명령이다|FAILED로 표시된다~제출되지 않았으므로 상태가 없다|교재는 로컬 시험은 YARN 목록에 표시되지 않고 run_wordcount.sh로 제출한 Streaming 작업만 표시된다고 한다.
같은 출력 경로 output-fruit-01로 Streaming 작업을 다시 제출하려 한다. 5장 자료가 권하는 방법은?|output-fruit-02처럼 새 출력 경로 이름을 지정한다|기존 출력 폴더를 지우고 같은 이름으로 제출한다~자료는 기존 데이터를 지우거나 덮어쓰지 말라고 한다|NameNode를 포맷하고 다시 제출한다~기존 NameNode 볼륨은 다시 포맷하지 않는다|입력 파일 이름을 바꾸면 같은 출력 경로를 쓸 수 있다~충돌하는 것은 출력 경로이다|출력 경로 없이 제출한다~출력 경로는 스크립트의 필수 인자이다|출력 경로는 실행할 때마다 새 이름을 쓰며, 이미 있으면 output-fruit-02처럼 바꾼다.
HDFS에 저장된 분산 결과 part-00000을 컨테이너의 로컬 실습 폴더로 내려받는 명령은?|hdfs dfs -get|hdfs dfs -put~-put은 로컬 파일을 HDFS로 올린다|hdfs dfs -mkdir -p~폴더를 만들 뿐 파일을 옮기지 않는다|cat -T~탭을 표시하는 로컬 명령이다|docker compose cp~컨테이너와 Windows 사이 복사이며 HDFS에서 내려받는 명령이 아니다|hdfs dfs -get은 HDFS 파일을 현재 컨테이너의 로컬 폴더에 저장한다.
`);
add('u6-scale','ch5',[8,9],`
time -p 출력의 세 값 가운데 입력 크기별 실행 시간 비교표에 기록하는 값은?|real|user~user는 사용자 모드 CPU 시간이며 경과 시간이 아니다|sys~sys는 커널 모드 CPU 시간이다|user와 sys의 합~CPU 시간 합은 경과 시간을 대신하지 않는다|real, user, sys의 합~세 값을 단순 합산하지 말라고 했다|real은 명령 시작부터 종료까지 실제로 흐른 시간으로 이 실습의 비교 지표이다.
입력을 10,000행에서 100,000행으로 10배 늘렸는데 Mapper 수가 같을 수 있는 이유로 자료가 든 것은?|두 파일이 모두 HDFS 한 블록 안에 들어갈 수 있기 때문이다|Mapper 수는 항상 Reducer 수와 같기 때문이다~Mapper 수는 입력 분할에 따라 정해진다|generate_sentences.py가 행 수를 무시하기 때문이다~--lines로 행 수를 정확히 만든다|time -p가 Mapper 수를 고정하기 때문이다~time은 시간만 잰다|YARN이 두 번째 작업을 실행하지 않기 때문이다~두 작업 모두 실행된다|자료는 10,000행과 100,000행이 모두 한 블록에 들어가면 입력이 10배여도 Mapper 수가 같을 수 있다고 한다.
`);

const addF=(topic,source,pages,rows)=>window.addMockQuestions('final-comprehensive',U,topic,source,pages,rows);
addF('u6-map','ch5',[2],`
wordcount_mapper.py에 ‘MapReduce counts words in sentences.’ 한 줄을 넣었을 때 출력되는 줄 수와 첫 번째 키는?|5줄, mapreduce|5줄, MapReduce~lower()로 소문자가 된다|1줄, mapreduce counts words in sentences~단어마다 한 줄씩 출력한다|4줄, counts~첫 단어 MapReduce도 출력된다|6줄, mapreduce~마침표는 단어로 뽑히지 않는다|다섯 단어가 각각 소문자 키와 값 1로 출력되며 첫 키는 mapreduce이다.
`);
addF('u6-why','w9',[20],`
9주차 7.4절에서 Hadoop이 Map 작업을 시작할 때 노드가 데이터를 읽는 위치는?|데이터 블록이 저장된 자기 노드의 로컬 디스크|사용자 PC의 다운로드 폴더~입력은 HDFS 블록으로 노드에 분산되어 있다|Reducer 노드의 메모리~Reducer는 Map 이후 단계이다|YARN Applications 웹 화면~웹 화면은 작업 상태 확인용이다|항상 NameNode 한 곳~자료는 데이터가 위치한 노드의 로컬 디스크에서 읽는다고 한다|각 데이터 블록을 Map 작업에 할당하고 노드는 데이터가 있는 로컬 디스크에서 읽어 작업을 시작한다.
`);
addF('u6-shuffle','ch5',[3],`
5장 자료에서 Shuffle의 ‘전송’과 ‘정렬·병합’ 단계의 실행 관계에 대한 설명으로 옳은 것은?|실제 실행에서 일부 겹쳐 진행된다|전송이 모든 노드에서 끝나야 정렬이 시작되고 절대 겹치지 않는다~교재는 둘이 일부 겹쳐 진행된다고 한다|정렬·병합이 전송보다 먼저 끝난다~가져온 결과를 병합하므로 전송 없이 병합할 수 없다|둘 중 하나만 선택해서 실행한다~두 단계 모두 수행된다|Python Reducer가 두 단계를 직접 수행한다~분배·전송·정렬은 Hadoop이 처리한다|교재는 전송과 정렬·병합이 실제 실행에서 일부 겹쳐 진행된다고 덧붙인다.
`);
addF('u6-reduce','ch5',[3],`
wordcount_reducer.py의 line.rstrip("\\n").split("\\t", 1)이 줄 ‘banana(탭)1(줄바꿈)’에서 만들어 내는 결과는?|word는 'banana', raw_count는 문자열 '1'|word는 'banana', raw_count는 정수 1~split 결과는 문자열이며 int()로 바꾸는 것은 다음 줄이다|word는 'banana(탭)1', raw_count는 없음~탭을 기준으로 둘로 나뉜다|word는 '1', raw_count는 'banana'~앞이 키, 뒤가 값이다|word는 'banana', raw_count는 '1(줄바꿈)'~rstrip이 줄바꿈을 먼저 제거한다|줄바꿈을 지우고 첫 번째 탭에서 한 번만 나눠 단어와 수 문자열을 얻는다.
`);
addF('u6-run','ch5',[6],`
run_wordcount.sh로 제출한 WordCount 작업이 끝난 뒤 최종 결과가 저장되는 곳은?|HDFS 출력 경로 아래의 part-* 파일|hdfs1 컨테이너의 /opt/hadoop/lab/jobs 폴더~그곳은 읽기용 원본 폴더이다|Windows의 Downloads 폴더에 자동 저장~Windows로는 docker compose cp로 따로 복사한다|YARN Applications 웹 화면에만 표시되고 파일은 없다~결과는 HDFS 파일로 저장된다|Mapper가 실행된 노드의 로컬 디스크~Map 중간 결과와 달리 최종 Reduce 결과는 HDFS에 저장된다|스크립트는 완료 후 HDFS의 part-*를 출력하며 hdfs dfs -cat 출력경로/part-*로 확인한다.
`);
addF('u6-run','hinst',[17],`
[보충] 수업 설치 자료 검증 스크립트의 hadoop jar hadoop-streaming-*.jar 명령에서 -mapper 'python3 wordcount_mapper.py' 옵션이 지정하는 것은?|각 Map 작업에서 표준 입력을 받아 실행할 Mapper 명령|HDFS 입력 파일 경로~입력 경로는 -input으로 지정한다|결과를 저장할 HDFS 경로~출력 경로는 -output으로 지정한다|작업 노드로 보낼 파일 목록~파일 전달은 -files로 지정한다|Reducer 개수~Reducer 수는 mapreduce.job.reduces 같은 -D 설정으로 정한다|Streaming은 -mapper와 -reducer에 준 명령을 Map·Reduce 작업에서 실행하고 표준 입출력으로 데이터를 주고받는다.
`);
addF('u6-scale','ch5',[9],`
입력 행 수를 정확히 10배씩 늘려도 Streaming 작업의 실행 시간이 정확히 10배가 되지 않는 이유로 자료가 든 것은?|시작·스케줄링 비용과 입력 블록 수, Mapper 수가 함께 달라지기 때문|Python이 큰 파일을 자동으로 압축하기 때문~자료가 든 이유가 아니다|Reducer가 큰 입력의 일부를 건너뛰기 때문~Reducer는 모든 입력을 처리한다|time -p가 10초 이상은 재지 못하기 때문~time -p는 긴 시간도 잰다|HDFS가 큰 입력을 한 블록으로 합치기 때문~큰 입력은 오히려 여러 블록으로 나뉠 수 있다|자료는 시작·스케줄링 비용, 입력 블록 수, Mapper 수가 함께 바뀌어 비례하지 않는다고 설명한다.
`);
addF('u6-why','w9',[21],`
9주차 7.4절에 따르면 Reduce 단계가 만든 최종 결과는 어디에 저장되어 사용자가 가져다 쓰는가?|HDFS|각 Mapper 노드의 메모리~Map 쪽은 중간 결과를 만드는 곳이다|YARN ResourceManager~YARN은 자원과 작업을 관리한다|사용자 PC의 표준 출력에만 표시되고 저장되지 않는다~결과는 HDFS에 저장된다|Shuffle 단계의 임시 버퍼~Shuffle은 Reduce 이전 단계이다|자료는 Reduce 단계의 결과가 HDFS에 저장되고 사용자가 HDFS에서 가져와 활용한다고 정리한다.
`);

window.EXTRA_VISUALS[U]=(refs,K)=>{
 const tx=(x,y,s,cls='')=>`<text x="${x}" y="${y}" text-anchor="middle"${cls?` class="${cls}"`:''}>${s}</text>`;
 const diagram=K.svg('두 Mapper의 과일 단어가 Shuffle·Sort를 거쳐 하나의 Reducer에서 apple 2, banana 2, orange 1로 합산되는 흐름',
  tx(80,20,'입력(fruit.txt)')+tx(250,20,'Map 출력')+tx(425,20,'Shuffle·Sort')+tx(600,20,'Reduce 출력')+
  K.box(10,32,140,88,'')+tx(80,62,'1행')+tx(80,88,'apple banana')+tx(80,110,'apple')+
  K.box(10,148,140,88,'')+tx(80,182,'2행')+tx(80,210,'banana orange')+
  K.arrow(152,76,178,76)+K.arrow(152,192,178,192)+
  K.box(180,32,140,88,'')+tx(250,56,'apple 1')+tx(250,80,'banana 1')+tx(250,104,'apple 1')+
  K.box(180,148,140,88,'')+tx(250,184,'banana 1')+tx(250,210,'orange 1')+
  K.arrow(322,76,348,110)+K.arrow(322,192,348,160)+
  K.box(350,32,150,204,'','filled')+tx(425,70,'같은 키끼리 정렬')+tx(425,110,'apple [1, 1]')+tx(425,145,'banana [1, 1]')+tx(425,180,'orange [1]')+
  K.arrow(502,134,528,134)+
  K.box(530,32,140,204,'')+tx(600,100,'apple 2')+tx(600,140,'banana 2')+tx(600,180,'orange 1'));
 return K.figure('WordCount 한 장 요약: Map → Shuffle·Sort → Reduce',diagram,
  '5장 2.2절의 “두 Mapper가 각 줄을 처리했다고 가정한 흐름”을 다시 그렸습니다. 실제 Mapper 수는 입력 분할 방식에 따라 다르고, 실제 출력은 키와 값 사이가 탭 한 개입니다. 합계 2+2+1=5는 입력 단어 수와 같습니다.',K.R('ch5',[2,3]),refs)+
 K.figure('Hadoop에서 MapReduce가 실행되는 다섯 단계',K.flow([['① 데이터 분산','입력이 HDFS 블록으로 여러 노드에 저장됨'],['② Map 작업 할당','블록마다 Map 작업, 로컬 디스크에서 읽어 (단어, 1) 생성'],['③ Shuffle·그룹화','분배 → 네트워크 전송 → 키 순 정렬·병합'],['④ Reduce 작업 할당','같은 키의 값을 합산해 최종 빈도 생성'],['⑤ HDFS에 결과 저장','출력 경로의 part-* 파일, hdfs dfs -cat으로 확인']]),
  '9주차 7.4절의 순서에 5장 2.2절의 Shuffle 세부 단계를 겹쳐 정리했습니다.',K.R('w9',[20,21]),refs)+
 K.table('수업 WordCount 시뮬레이션(10문장)에서 두 단어 추적하기',['단계','hadoop','the'],[
  ['입력 원문','Hadoop 4회(1·2·5·10행)','The 4회(3·7·8·10행) + the 1회(9행)'],
  ['Input Split (split 0: 1~6행, split 1: 7~10행)','split 0에 3회, split 1에 1회','split 0에 1회, split 1에 4회'],
  ['Map 출력 (wordcount_mapper.py, 소문자화)','hadoop 1 × 4줄','the 1 × 5줄'],
  ['Shuffle·Sort 후 Reducer 입력','hadoop 1 네 줄이 연속','the 1 다섯 줄이 연속'],
  ['Reduce 출력 (part-00000)','hadoop 4','the 5'],
  ['기본 mapper.py(공백 분리)였다면','Hadoop 4','The 4와 the 1로 나뉨']])+
 refs([R('ch5',[2,3]),R('w9',[18,19,20,21]),R('hinst',[26,30])]);
};
})();
