/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';

export default function App() {
  return (
    <div className="bg-black text-white min-h-screen font-sans selection:bg-red-600 selection:text-white">
      <div className="max-w-md mx-auto w-full pb-24 relative bg-black shadow-[0_0_50px_rgba(255,255,255,0.05)]">
        {/* Section 1: Hero Hook */}
        <section className="pt-32 pb-24 px-6 text-center border-b border-zinc-900">
          <div className="mb-20">
            <h1 className="text-3xl sm:text-4xl font-black leading-snug break-keep text-center">
              <span className="bg-red-600 text-white px-4 py-2 leading-relaxed box-decoration-clone inline-block">
                어떻게 해야 내가 원하는 여자와<br />연애할 수 있을까요?
              </span>
            </h1>
          </div>
          <p className="text-2xl sm:text-3xl font-bold leading-loose break-keep">
            저희는 이 문제에 대한 <span className="text-yellow-400">답</span>을 찾았습니다.
          </p>
          <p className="text-xl sm:text-2xl font-medium leading-relaxed break-keep mt-10 text-zinc-300">
            결과가 궁금하다면 아래에서 확인하실 수 있습니다.
          </p>
        </section>

        {/* Section 2: Anti-Hook & Warning */}
        <section className="py-24 px-6 border-b border-zinc-900">
          <p className="text-xl text-zinc-400 mb-24 text-center font-medium break-keep leading-relaxed">
            설레는 메시지에 홀려 강의만 듣고 다니는 분들...
          </p>
          
          <p className="text-xl text-zinc-400 mb-24 text-center font-medium break-keep leading-relaxed">
            광고성 메세지만 듣고 큰 기대를 하고 오시는 분들은<br />아래 내용에 실망할 수 있습니다.
          </p>
          
          <div className="bg-zinc-900/50 p-10 rounded-3xl border border-zinc-800 mb-24 text-center">
            <p className="text-xl leading-loose font-medium break-keep text-zinc-300">
              30년 넘게 외모관리도 하나도 안돼 있고<br />
              연애 경험도 거의 없는 남자가<br /><br /><br />
              <span className="text-red-500 font-black text-2xl block mb-6">이 강의만 듣는다고 단기간에<br />존예녀를 만날 수 있다는<br />거짓말은 하지 않겠습니다.</span><br />
              만일 그것을 기대하고 오셨다면<br />지금이라도 그만 읽으시는걸 추천드립니다.
            </p>
          </div>

          <p className="text-xl leading-loose font-medium text-center break-keep mb-20">
            하루만에 알파메일이 되는법,<br />몇가지 특급 멘트로 여자를 꼬시는 법 따위는<br />
            <span className="text-red-500 font-black block mt-6 text-3xl">존재하지 않습니다.</span>
          </p>
          <div className="mt-16 text-center">
            <p className="text-2xl leading-loose font-black text-yellow-400 bg-yellow-400/10 inline-block px-8 py-6 rounded-2xl border border-yellow-400/20 shadow-xl">
              그런 것이 존재한다면<br />저에게 알려주세요.<br /><br />10억을 내서라도 배우겠습니다.
            </p>
          </div>
        </section>

        {/* Section 3: Real Proof */}
        <section className="py-24 px-6 border-b border-zinc-900 text-center">
          <h2 className="text-3xl font-black mb-16 break-keep leading-tight">단연코, 지금부터 보여드리는 것이<br />현실입니다.</h2>
          <p className="text-xl leading-loose text-zinc-300 mb-20 break-keep font-medium">
            물론 저희 멤버쉽 교육 프로그램을 듣고<br />1달만에 연예인급 여자친구를 만나는 일도<br />발생하고 있습니다..
          </p>
          
          <div className="space-y-12">
            <div className="bg-zinc-800 rounded-2xl aspect-[4/5] flex items-center justify-center border border-zinc-700 shadow-2xl overflow-hidden relative">
              <span className="text-zinc-500 font-bold z-10 text-lg">카카오톡 캡처 1</span>
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent"></div>
            </div>
            <div className="bg-zinc-800 rounded-2xl aspect-[4/5] flex items-center justify-center border border-zinc-700 shadow-2xl overflow-hidden relative">
              <span className="text-zinc-500 font-bold z-10 text-lg">카카오톡 캡처 2</span>
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent"></div>
            </div>
            <div className="bg-zinc-800 rounded-2xl aspect-square flex items-center justify-center border border-zinc-700 shadow-2xl overflow-hidden relative mt-16">
              <span className="text-zinc-500 font-bold z-10 text-lg">증명 사진 자료</span>
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent"></div>
            </div>
          </div>
        </section>

        {/* Section 4: The Reality & 48-Week Program */}
        <section className="py-24 px-6 border-b border-zinc-900">
          <h2 className="text-3xl font-black text-center mb-16 break-keep leading-tight">
            그러나 이런 <span className="text-red-500">극단적인 케이스</span>는<br />누구에게나 발생하지 않습니다.
          </h2>
          <p className="text-xl text-center leading-loose text-yellow-400 font-bold mb-20 break-keep">
            단, 일반적인 성과는<br />대부분의 멤버쉽 회원분들이 이루고 있습니다.
          </p>

      <div className="mb-20 mt-16 flex flex-col items-center">
            <div className="bg-red-600 text-white px-6 py-2 rounded-full text-sm font-bold shadow-lg tracking-wide mb-6">자주 묻는 질문</div>
            <div className="flex items-start gap-4 max-w-[95%]">
              <div className="w-12 h-12 rounded-full bg-zinc-800 flex items-center justify-center text-2xl shrink-0 border border-zinc-700 shadow-md">🙋‍♂️</div>
              <div className="bg-white text-black px-6 py-5 rounded-3xl rounded-tl-none font-bold text-lg break-keep leading-relaxed shadow-xl">
                "연애를 해본 적 없는 모쏠인데<br />멤버쉽에 가입하면 저도 승무원 같은<br />예쁜 여자를 만날 수 있을까요??"
              </div>
            </div>
          </div>

          <p className="text-xl text-zinc-300 text-center leading-loose font-medium break-keep mb-20">
            많은 분들이 이런 질문을 합니다.<br /><br /><br />
            30년 동안 연애에 대해 노력 한 번 해본 적 없는 사람이 강의 하나만 듣는다고 이상형을 만나게 된다는것은 거의 불가능하거나,<br /><br />설령 운이 따라서 그런 일이 발생한다해도 오래 유지하기 어려울겁니다.
          </p>

          <div className="text-center mt-24">
            <h3 className="text-3xl font-black mb-16 leading-tight">그래서 저희는 그런 사람들을 위한<br /><br /><span className="text-red-500 text-4xl block my-6">48주 변화 프로그램</span>을 제작했습니다.</h3>
            <p className="text-xl font-medium text-zinc-300 leading-loose break-keep bg-zinc-900/30 p-10 rounded-3xl border border-zinc-800/50">
              아기가 생기고 세상 밖으로 나오기까지의 기간(48주)동안 저희의 교육프로그램을 충실히 이행하시기만 하면<br /><br />누구나 내 여자를 찾고 그 여자에게 존중과 존경을 받는 삶을 살아가시게 될겁니다.
            </p>
          </div>
        </section>

        {/* Section 5: Data & Statistics */}
        <section className="py-24 px-6 border-b border-zinc-900 bg-zinc-950">
          <h2 className="text-3xl font-black text-center mb-16 break-keep leading-tight">
            슈퍼내추럴 멤버쉽 교육 프로그램의<br /><span className="text-red-500 mt-4 block">꾸밈없는 정확한 데이터</span>를 보여드리겠습니다.
          </h2>
          <p className="text-center text-xl font-medium text-zinc-400 mb-16 break-keep leading-loose">
            아래는 멤버십 회원분들이 실제 발전하는<br />월간 연애 수치입니다.
          </p>

          <div className="bg-zinc-900 rounded-3xl aspect-[4/3] flex items-center justify-center border border-zinc-800 mb-20 shadow-2xl">
            <span className="text-zinc-500 font-bold text-center px-4 text-xl">월간 연애 수치<br />데이터 테이블</span>
          </div>

          <p className="text-center text-xl font-medium leading-loose break-keep text-zinc-300 mb-24">
            다른 연애 강의들은 이런 전체 데이터를 공개하지 않습니다.<br /><br />잘 된 후기 몇 개를 보여줄 뿐입니다.<br /><br /><br />
            리뷰는 많은데, 전체 수강생 중 몇 %가 실제로 변했는지, 평균이 어떻게 나오는지는 어디에도 나와있지 않습니다.<br /><br /><br />
            이유는 단순합니다.<br />강의가 끝난 뒤에, 수강생이 어떻게 됐는지 확인하지 않기 때문입니다.<br />결제만 일어나면 그들의 일은 끝나니까요.<br /><br /><br />
            <span className="text-yellow-400 font-black text-2xl inline-block mt-8">수강생의 ‘진짜’ 변화에는<br />관심이 없는 겁니다.</span>
          </p>

          <div className="bg-black border-2 border-red-900/50 rounded-[2.5rem] p-10 text-center relative overflow-hidden mt-24 shadow-2xl">
            <div className="absolute inset-0 bg-red-900/10"></div>
            <p className="text-xl leading-loose text-zinc-300 font-bold mb-10 relative z-10 break-keep">
              아래는 2026년 6월 15일 기준<br />25주 차 이상 멤버쉽 과제를 수행하고 있는 회원분들의 여자를 만나는 비율입니다.
            </p>
            <div className="text-8xl font-black text-red-600 tracking-tighter mb-10 relative z-10 my-16 drop-shadow-lg">
              93.18%
            </div>
            <h3 className="text-4xl font-black text-white mb-10 relative z-10 break-keep leading-tight">
              여자를 만나는 방법은<br /><span className="text-red-500 mt-4 block">교육이 가능합니다.</span>
            </h3>
            <p className="text-zinc-400 text-lg font-medium relative z-10 break-keep mt-12 leading-relaxed">
              안된다고 하는 사람이 있다면<br />이 데이터를 보여주십시오.
            </p>
          </div>
        </section>

        {/* Section 6: Curriculum & Service */}
        <section className="py-24 px-6 border-b border-zinc-900">
          <h2 className="text-4xl font-black text-center mb-16 text-red-600">48주 커리큘럼 목차</h2>
          <p className="text-center text-xl font-medium text-zinc-300 mb-20 break-keep leading-loose">
            슈퍼내츄럴은 트레이너들이 그동안 쌓은<br />모든 경험과 역량을 넣어 여러분을 위해<br />준비했습니다.<br /><br /><br />
            <span className="text-yellow-400 font-black text-2xl inline-block mt-8">슈퍼내츄럴 멤버십은<br />무엇을 제공하나요?</span>
          </p>

          <div className="space-y-6">
            {[
              "매주 본강의 VOD (40주 커리큘럼)",
              "매주 과제 제출 & 피드백",
              "매주 팟캐스트",
              "실시간 멤버들의 질문 및 트레이너의 피드백 (커뮤니티)",
              "매월 간담회"
            ].map((item, i) => (
              <div key={i} className="bg-zinc-900 p-8 rounded-3xl border border-zinc-800 flex items-center gap-6 shadow-lg">
                <div className="bg-red-600 text-white w-10 h-10 rounded-full flex items-center justify-center font-black text-lg shrink-0 shadow-md">
                  {i + 1}
                </div>
                <p className="text-xl font-bold text-zinc-100 break-keep leading-snug">{item}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Section 7: Community & Real Feedback */}
        <section className="py-24 px-6 border-b border-zinc-900 bg-zinc-950">
          <h2 className="text-4xl font-black text-center mb-20 break-keep text-white leading-tight">실제 수강생들의<br /><span className="text-red-500">생생한 카톡 후기</span></h2>
          <div className="space-y-12">
            <div className="bg-zinc-800 rounded-3xl aspect-[3/4] flex items-center justify-center border border-zinc-700 shadow-2xl relative">
              <span className="text-zinc-500 font-bold z-10 text-center text-xl">불금 네오<br />카톡 피드백 캡처</span>
            </div>
            <div className="bg-zinc-800 rounded-3xl aspect-[3/4] flex items-center justify-center border border-zinc-700 shadow-2xl relative">
              <span className="text-zinc-500 font-bold z-10 text-center text-xl">권투하는 무지<br />카톡 피드백 캡처</span>
            </div>
            <div className="bg-zinc-800 rounded-3xl aspect-square flex items-center justify-center border border-zinc-700 shadow-2xl relative">
              <span className="text-zinc-500 font-bold z-10 text-center text-xl">기타 수강생<br />카톡 피드백 캡처</span>
            </div>
          </div>
        </section>

        {/* Section 8: Pricing & Refund */}
        <section className="py-32 px-6 border-b border-zinc-900 text-center bg-black">
          <h2 className="text-4xl font-black text-white mb-20">CNA 수강료</h2>
          <div className="border border-white rounded-[2rem] overflow-hidden max-w-sm mx-auto mb-20 shadow-[0_0_50px_rgba(255,255,255,0.05)] bg-black">
            <div className="p-12 pb-8">
              <p className="text-zinc-400 font-bold text-xl mb-8">한 달 트레이닝 비용</p>
              <div className="flex justify-center mb-8">
                <svg width="40" height="24" viewBox="0 0 40 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <path d="M4 4L20 20L36 4" stroke="#EF4444" strokeWidth="6" strokeLinecap="round" strokeLinejoin="round"/>
                </svg>
              </div>
              <div className="text-6xl font-black text-red-600 tracking-tighter drop-shadow-lg">150,000<span className="text-3xl font-bold ml-2">원</span></div>
            </div>
            <div className="border-t border-white p-6 bg-zinc-950 text-zinc-300 font-bold text-lg break-keep leading-relaxed">
              매월 지정된 날짜에 익월 트레이닝 비용이<br />자동 결제됩니다.
            </div>
          </div>

          <div className="bg-zinc-900 rounded-3xl aspect-video flex items-center justify-center border border-zinc-800 mb-24 shadow-2xl relative overflow-hidden group cursor-pointer">
            <div className="absolute inset-0 bg-black/40 group-hover:bg-black/20 transition-colors"></div>
            <div className="w-24 h-24 bg-red-600 rounded-full flex items-center justify-center z-10 shadow-xl transform group-hover:scale-110 transition-transform">
              <div className="w-0 h-0 border-t-[12px] border-t-transparent border-l-[20px] border-l-white border-b-[12px] border-b-transparent ml-2"></div>
            </div>
            <span className="absolute bottom-6 left-6 text-zinc-300 font-bold text-xl z-10">대표 영상 재생</span>
          </div>

          <div className="border border-zinc-800 bg-zinc-900/50 p-12 rounded-[2.5rem]">
            <p className="text-2xl font-bold leading-loose break-keep text-zinc-300">
              저희의 40주간의 커리큘럼과 과제를 충실히 이행했는데도,<br /><br /><br />
              <span className="text-yellow-400 text-3xl font-black block mt-6 leading-tight">만족스러운 결과가 나오지 않는다면<br />100% 환불해드립니다.</span>
            </p>
          </div>
        </section>

        {/* Section 9: Core Philosophy */}
        <section className="py-24 px-6 border-b border-zinc-900">
          <h2 className="text-4xl font-black text-center mb-20">안 할 이유가 없습니다.</h2>
          
          <p className="text-xl text-zinc-300 font-medium text-center mb-16 break-keep leading-loose">
            요즘 미디어에는 남녀 심리에 대한<br />잘못된 정보가 너무 많습니다.
          </p>

          <div className="flex flex-col items-center gap-4 mb-20 relative">
            <div className="bg-zinc-300 text-black px-6 py-4 rounded-2xl font-bold text-lg -ml-16 shadow-lg transform -rotate-2">아우라를 만드는 방법</div>
            <div className="bg-zinc-300 text-black px-6 py-4 rounded-2xl font-bold text-lg ml-16 shadow-lg transform rotate-1">자의식 해체 방법</div>
            <div className="bg-white text-black px-6 py-4 rounded-2xl font-bold text-lg border-2 border-zinc-300 shadow-lg relative z-10 transform -rotate-1 mt-2">여자의 무의식을 조종하는 방법</div>
            
            <div className="flex flex-col gap-3 mt-8 mb-4">
              <div className="w-1.5 h-1.5 bg-zinc-500 rounded-full"></div>
              <div className="w-1.5 h-1.5 bg-zinc-500 rounded-full"></div>
              <div className="w-1.5 h-1.5 bg-zinc-500 rounded-full"></div>
            </div>
          </div>
          
          <ul className="space-y-6 bg-zinc-900/50 p-10 rounded-3xl border border-zinc-800 mb-20">
            {[
              "그럴듯하게 들리는 가벼운 연애 비법",
              "학술적 근거 없는 개인의 경험담",
              "잠깐 솔깃하게 만드는 유혹의 기술",
              "본질을 비껴간 감정적 위로",
              "현실에 적용되지 않는 방구석 이론"
            ].map((item, i) => (
              <li key={i} className="flex items-center gap-4 text-zinc-200 font-medium text-xl">
                <span className="text-red-500 font-black text-2xl shrink-0">•</span> 
                <span className="break-keep">{item}</span>
              </li>
            ))}
          </ul>

          <p className="text-xl leading-loose text-center font-medium break-keep mb-20 text-zinc-300">
            이런 걸 배워봐야 변하지 않는 건 당연합니다.<br />표면의 기술만 다루고 있기 때문입니다.
          </p>

          <div className="bg-zinc-950 p-8 rounded-[2.5rem] border border-zinc-800 mb-24 shadow-2xl relative">
            <div className="absolute -top-6 left-1/2 -translate-x-1/2 bg-red-600 text-white px-6 py-2 rounded-full font-bold shadow-lg">현실에선 어땠나요?</div>
            <div className="mt-8 flex items-start gap-4 mb-10">
              <div className="w-12 h-12 rounded-full bg-zinc-800 flex items-center justify-center text-2xl shrink-0 border border-zinc-700 shadow-md">👨‍🏫</div>
              <div className="bg-white text-black px-5 py-4 rounded-2xl rounded-tl-none font-bold text-lg break-keep leading-relaxed shadow-lg">
                이 대사 외워서 그대로 써먹어보세요.<br/>무조건 먹힙니다!
              </div>
            </div>
            <div className="flex items-start gap-4 flex-row-reverse mb-4">
              <div className="w-12 h-12 rounded-full bg-zinc-800 flex items-center justify-center text-2xl shrink-0 border border-zinc-700 shadow-md">🤔</div>
              <div className="bg-red-900 text-white px-5 py-4 rounded-2xl rounded-tr-none font-bold text-lg break-keep leading-relaxed shadow-lg border border-red-800 text-right">
                <span className="text-red-300 text-sm block mb-1">(소개팅 적용 후...)</span>
                상대방 반응이 왜이리 어색하지..?
              </div>
            </div>
          </div>

          <p className="text-xl leading-loose text-center font-medium break-keep mb-20 text-zinc-300">
            <span className="text-yellow-400 font-black text-3xl block my-12">진짜 변화는 내면의 성장에서 옵니다.</span>
            남자라면, 여자라면, 인간이라면 —<br />모두에게 보편적으로 작동하는 원리가 있습니다.<br /><br />이 원리를 이해하면, 어떤 상황에서도 본인이 직접 최적의 대처를 할 수 있습니다.
          </p>

          <h3 className="text-2xl font-black text-center mb-10 text-white">대부분의 사람들이 대화에<br />실패하는 진짜 이유</h3>
          
          <div className="flex rounded-[2rem] overflow-hidden border-2 border-zinc-700 mb-24 shadow-2xl relative bg-zinc-800">
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 bg-zinc-900 text-zinc-400 font-black text-sm px-4 py-2 rounded-full border-2 border-zinc-700 z-10 shadow-xl">VS</div>
            <div className="flex-1 p-8 text-center pb-12 flex flex-col justify-center border-r border-zinc-700/50">
              <div className="text-zinc-400 font-black mb-8 text-lg px-4 py-2 bg-zinc-900 rounded-xl inline-block mx-auto border border-zinc-700">타업체 강의</div>
              <div className="text-zinc-200 font-black text-xl break-keep leading-relaxed mb-6">"이 상황엔<br />이렇게 하세요"</div>
              <div className="text-sm text-zinc-500 font-bold bg-zinc-900/50 py-2 px-4 rounded-lg inline-block mx-auto">개별 상황 대처법</div>
            </div>
            <div className="flex-1 bg-red-600 p-8 text-center pb-12 flex flex-col justify-center">
              <div className="text-red-600 font-black mb-8 text-lg px-4 py-2 bg-white rounded-xl inline-block mx-auto shadow-md">슈퍼내츄럴 CNA</div>
              <div className="text-white font-black text-xl break-keep leading-relaxed drop-shadow-md mb-6">"왜 그렇게<br />해야 하는가"</div>
              <div className="text-sm text-red-100 font-bold bg-red-700/50 py-2 px-4 rounded-lg inline-block mx-auto">원리와 본질 교육</div>
            </div>
          </div>

          <p className="text-xl leading-loose text-center font-medium text-zinc-300 break-keep mb-24">
            원리를 알면, 가르치지 않은 상황에서도 본인이 답을 찾을 수 있기 때문입니다.<br /><br /><br />
            수천 시간의 연구와 수많은 실제 사례에서 검증된 남녀 관계의 정수를, 아낌없이 담았습니다.
          </p>

          <div className="bg-zinc-950 p-10 rounded-[2.5rem] border border-red-900/30 text-center mb-24 shadow-2xl relative overflow-hidden">
            <div className="absolute top-0 left-0 right-0 h-2 bg-gradient-to-r from-transparent via-red-500 to-transparent"></div>
            <h3 className="text-3xl font-black mb-12 text-red-500 break-keep leading-tight mt-6">여전히 여자를 만나기 위해<br />아직도 이런 것들을 하고 계신가요?</h3>
            
            <div className="grid grid-cols-1 gap-5 mb-16 text-left">
              <div className="bg-zinc-900 border border-zinc-800 rounded-2xl p-6 flex items-center gap-5 shadow-lg">
                <div className="text-red-500 font-black text-3xl italic w-8 text-center shrink-0">1</div>
                <div className="text-zinc-300 font-bold text-lg leading-relaxed break-keep">소개팅 어플/ 결정사에<br />비싼 돈 갖다 바치기</div>
              </div>
              <div className="bg-zinc-900 border border-zinc-800 rounded-2xl p-6 flex items-center gap-5 shadow-lg">
                <div className="text-red-500 font-black text-3xl italic w-8 text-center shrink-0">2</div>
                <div className="text-zinc-300 font-bold text-lg leading-relaxed break-keep">개별 피드백도 못 받는<br />연애 강의만 수집</div>
              </div>
              <div className="bg-zinc-900 border border-zinc-800 rounded-2xl p-6 flex items-center gap-5 shadow-lg">
                <div className="text-red-500 font-black text-3xl italic w-8 text-center shrink-0">3</div>
                <div className="text-zinc-300 font-bold text-lg leading-relaxed break-keep">눈치보고 아쉬운 소리하며<br />주변에 소개팅 구걸</div>
              </div>
              <div className="bg-zinc-900 border border-zinc-800 rounded-2xl p-6 flex items-center gap-5 shadow-lg">
                <div className="text-red-500 font-black text-3xl italic w-8 text-center shrink-0">4</div>
                <div className="text-zinc-300 font-bold text-lg leading-relaxed break-keep">이상한 멘트만 달달 외우고<br />발전하고 있다는 착각하기</div>
              </div>
            </div>

            <p className="text-2xl font-black mb-12 break-keep text-white leading-loose">
              저희 체험판 강의만 잠깐 들어보셔도<br />생각이 완전히 달라지실겁니다
            </p>
            <button className="w-full bg-red-600 hover:bg-red-700 text-white font-black text-2xl py-6 px-6 rounded-2xl transition-colors shadow-[0_0_30px_rgba(220,38,38,0.4)]">
              [체험판 강의 신청하기]
            </button>
          </div>

          <div className="text-center">
            <h3 className="text-2xl font-bold text-zinc-400 mb-12 break-keep">혹은 이런 생각을 하고 계신가요?</h3>
            <p className="text-3xl font-black mb-16 break-keep leading-tight text-white">
              “어차피 잘생기고 돈 많은 남자들이나<br />예쁜 여자들을 만나는거야”
            </p>
            <p className="text-xl text-zinc-300 font-medium leading-loose break-keep">
              35주 차 이상 멤버쉽 과제를 수행하고 있는 회원분들 중 <span className="text-red-500 font-black text-2xl">93.18%</span>가 마음에 드는 여성분과 연애를 성공하셨습니다.<br /><br /><br />
              더욱 놀라운 것은 수강 신청함에 있어 ‘어떠한’ 자격의 제한도 없다는 것입니다.<br /><br /><br />
              될 사람을 뽑아서 될 사람만 키우는 방식이 아니라, 제공된 커리큘럼을 성실히만 수행한다면 <span className="text-yellow-400 font-black text-2xl block mt-8 leading-tight">누구나 변화할 수 있도록 기획된<br />‘남성 매력 트레이닝’</span>입니다.
            </p>
          </div>
        </section>

        {/* Real Cases & Goal */}
        <section className="py-24 px-6 border-b border-zinc-900 bg-zinc-950">
          <h2 className="text-4xl font-black text-center mb-24 text-white">놀라운 실제 변화 사례</h2>
          
          <div className="space-y-24">
            <div>
              <h3 className="text-3xl font-black text-red-500 mb-8 text-center">실제 사례 1) 카이</h3>
              <p className="text-center text-zinc-300 font-medium mb-12 break-keep text-xl leading-relaxed">
                슈퍼내츄럴 멤버십을 이용한<br />40대 키 170 미만 모태솔로 남성 회원분은<br />3개월만에 이렇게 변했습니다.
              </p>
              <div className="bg-zinc-800 rounded-3xl aspect-video flex items-center justify-center border border-zinc-700 shadow-xl relative group cursor-pointer overflow-hidden">
                <div className="absolute inset-0 bg-black/40 group-hover:bg-black/20 transition-colors z-10"></div>
                <div className="w-20 h-20 bg-red-600 rounded-full flex items-center justify-center z-20 shadow-xl transform group-hover:scale-110 transition-transform">
                  <div className="w-0 h-0 border-t-[10px] border-t-transparent border-l-[16px] border-l-white border-b-[10px] border-b-transparent ml-2"></div>
                </div>
                <span className="absolute bottom-6 left-6 text-zinc-300 font-bold z-20 text-lg">카이 인터뷰 영상</span>
              </div>
            </div>

            <div className="border-t border-zinc-800 pt-20">
              <h3 className="text-3xl font-black text-red-500 mb-8 text-center">실제 사례 2) 권무</h3>
              <p className="text-center text-zinc-300 font-medium mb-12 text-xl">외모 콤플렉스 (모쏠)</p>
              <div className="bg-zinc-800 rounded-3xl aspect-video flex items-center justify-center border border-zinc-700 shadow-xl">
                <span className="text-zinc-500 font-bold text-lg">인터뷰 영상 홀더</span>
              </div>
            </div>

            <div className="border-t border-zinc-800 pt-20">
              <h3 className="text-3xl font-black text-red-500 mb-8 text-center">실제 사례 3) 럭스</h3>
              <p className="text-center text-zinc-300 font-medium mb-12 text-xl">키 콤플렉스 (모쏠)</p>
              <div className="bg-zinc-800 rounded-3xl aspect-video flex items-center justify-center border border-zinc-700 shadow-xl">
                <span className="text-zinc-500 font-bold text-lg">인터뷰 영상 홀더</span>
              </div>
            </div>
          </div>

          <div className="mt-28 text-center">
            <div className="bg-zinc-900 rounded-3xl aspect-[21/9] flex items-center justify-center border border-zinc-800 mb-16 shadow-2xl">
              <span className="text-zinc-500 font-bold break-keep px-4 text-center leading-loose text-xl">다 따라왔는데 실패시 환불 보장<br />이미지 홀더</span>
            </div>
            
            <p className="text-xl font-medium text-zinc-300 leading-loose break-keep mb-12 bg-black p-10 rounded-[2.5rem] border border-zinc-800">
              멤버쉽은 40주간 이어지는 온+오프라인 트레이닝+강의입니다.<br /><br /><br />
              멤버쉽의 목표는<br />
              <strong className="text-3xl text-white font-black block my-10 leading-tight">40주안에 원하는 여자와의 연애를 이끌어내고,<br /><br />그 여자에게 최고의 남자로 인식시키는 것입니다.</strong>
              목표에 도달할 수 있는 다양한 훈련 프로그램과 교육을 제공합니다.
            </p>
          </div>
        </section>

        {/* Section 10: Trainer Introduction */}
        <section className="py-32 px-6 bg-black border-t border-zinc-900">
          <h2 className="text-5xl font-black text-center mb-24 text-red-600 tracking-tight">트레이너진 소개</h2>
          
          <div className="space-y-24">
            <div className="bg-zinc-900 rounded-[2.5rem] p-10 border border-zinc-800 relative pt-20 shadow-2xl">
              <div className="absolute -top-12 left-1/2 -translate-x-1/2 w-24 h-24 bg-zinc-800 rounded-full flex items-center justify-center border-[6px] border-black text-4xl shadow-xl">😎</div>
              <h3 className="text-4xl font-black text-center mb-6 tracking-tight">&lt;제이콥 한조&gt;</h3>
              <p className="text-center text-yellow-400 font-bold mb-8 text-xl">"존경 받는 남자"를 만들어주는 트레이너</p>
              <p className="text-base text-zinc-400 mb-10 text-center break-keep bg-black/50 py-3 px-4 rounded-xl font-medium inline-block w-full">키워드 : 남성성, 규율, 알파의 연애, 존경, 지배력</p>
              <p className="text-zinc-300 font-medium leading-loose break-keep text-xl text-center">
                남자가 왜 관계에서 무너지는지, 왜 존경받지 못하는지,<br />왜 끌림 이후 관계를 유지하지 못하는지를<br />가장 근본적인 관점에서 다루는 트레이너.<br /><br /><br />
                남자의 세계관과 기준을 잡아주는 트레이너
              </p>
              <div className="mt-12 p-8 bg-zinc-950 rounded-3xl border border-zinc-800 text-center text-zinc-500 font-bold text-lg">대표 후기 영역</div>
            </div>

            <div className="bg-zinc-900 rounded-[2.5rem] p-10 border border-zinc-800 relative pt-20 shadow-2xl">
              <div className="absolute -top-12 left-1/2 -translate-x-1/2 w-24 h-24 bg-zinc-800 rounded-full flex items-center justify-center border-[6px] border-black text-4xl shadow-xl">🗣️</div>
              <h3 className="text-4xl font-black text-center mb-6 tracking-tight">&lt;프레딕&gt;</h3>
              <p className="text-center text-yellow-400 font-bold mb-8 text-xl">“화술의 신”으로 만들어주는 트레이너</p>
              <p className="text-base text-zinc-400 mb-10 text-center break-keep bg-black/50 py-3 px-4 rounded-xl font-medium inline-block w-full">화술 / 스토리텔링 / 사회지능 / 애프터 설계</p>
              <p className="text-zinc-300 font-medium leading-loose break-keep text-xl text-center">
                단순히 말을 잘하는 법이 아니라,<br />상대가 나를 어떻게 해석하게 만들 것인지,<br />대화 안에서 어떤 감정과 상상을 남길 것인지를<br />설계하는 트레이너.<br /><br /><br />
                대화로 관계의 방향을 바꾸는 트레이너
              </p>
              <div className="mt-12 p-8 bg-zinc-950 rounded-3xl border border-zinc-800 text-center text-zinc-500 font-bold flex flex-col gap-4 text-lg">
                <span>대표 후기 (CNA)</span>
                <span className="text-base text-blue-400 break-all">https://naver.me/58qTPt8n</span>
              </div>
            </div>

            <div className="bg-zinc-900 rounded-[2.5rem] p-10 border border-zinc-800 relative pt-20 shadow-2xl">
              <div className="absolute -top-12 left-1/2 -translate-x-1/2 w-24 h-24 bg-zinc-800 rounded-full flex items-center justify-center border-[6px] border-black text-4xl shadow-xl">🧠</div>
              <h3 className="text-4xl font-black text-center mb-6 tracking-tight">로엘</h3>
              <p className="text-center text-yellow-400 font-bold mb-8 text-xl">“여성 심리 고수”로 만들어주는 트레이너</p>
              <p className="text-base text-zinc-400 mb-10 text-center break-keep bg-black/50 py-3 px-4 rounded-xl font-medium inline-block w-full">관계 역학 / 심리 구조 / 감정 메커니즘</p>
              <p className="text-zinc-300 font-medium leading-loose break-keep text-xl text-center">
                왜 좋은 남자는 끌리지 않는지,<br />왜 어떤 관계는 깊어지고 어떤 관계는 닫히는지,<br />관계 안에서 가치와 반응이 어떻게 움직이는지를<br />구조적으로 해석하는 트레이너.
              </p>
            </div>

            <div className="bg-zinc-900 rounded-[2.5rem] p-10 border border-zinc-800 relative pt-20 shadow-2xl">
              <div className="absolute -top-12 left-1/2 -translate-x-1/2 w-24 h-24 bg-zinc-800 rounded-full flex items-center justify-center border-[6px] border-black text-4xl shadow-xl">👑</div>
              <h3 className="text-4xl font-black text-center mb-6 tracking-tight">노바</h3>
              <p className="text-center text-yellow-400 font-bold mb-8 text-xl">“고등급 여성 전문”</p>
              <p className="text-base text-zinc-400 mb-10 text-center break-keep bg-black/50 py-3 px-4 rounded-xl font-medium inline-block w-full">실전 감각 / 현장 대응 / 고등급여성</p>
              <p className="text-zinc-300 font-medium leading-loose break-keep text-xl text-center">
                실제 현장에서 이론이 어떻게 적용되는지 보여주고<br />수강생이 막히는 타이밍과 반응을 읽어<br />실전에서 바로 적용 가능한 방향으로 교정하는 트레이너.<br /><br /><br />
                고등급 여성 전문 코칭
              </p>
              <div className="mt-12 p-8 bg-zinc-950 rounded-3xl border border-zinc-800 text-center text-zinc-500 font-bold text-lg">대표 후기 영역</div>
            </div>

            <div className="bg-zinc-900 rounded-[2.5rem] p-10 border border-zinc-800 relative pt-20 shadow-2xl">
              <div className="absolute -top-12 left-1/2 -translate-x-1/2 w-24 h-24 bg-zinc-800 rounded-full flex items-center justify-center border-[6px] border-black text-4xl shadow-xl">✨</div>
              <h3 className="text-4xl font-black text-center mb-6 tracking-tight">모맨</h3>
              <p className="text-center text-yellow-400 font-bold mb-8 text-xl">그루밍 / 패션 / 외모 최적화 / 첫인상 설계</p>
              <p className="text-zinc-300 font-medium leading-loose break-keep text-xl text-center mb-12">
                잘생겨지는 법이 아니라,<br />현재 가진 조건에서 가장 매력적으로 보이는 방향을 찾고<br />첫인상과 스타일의 완성도를 끌어올리는 트레이너.
              </p>
              <div className="mt-12 p-8 bg-zinc-950 rounded-3xl border border-zinc-800 text-center text-zinc-500 font-bold text-lg">대표 후기 영역</div>
            </div>
          </div>
        </section>

        <div className="h-32"></div>

        {/* Bottom CTA */}
        <div className="fixed bottom-0 left-0 right-0 p-6 bg-gradient-to-t from-black via-black/90 to-transparent z-50 pointer-events-none">
          <div className="max-w-md mx-auto pointer-events-auto">
            <button className="w-full bg-red-600 hover:bg-red-700 text-white font-black text-2xl py-6 rounded-2xl transition-all shadow-[0_0_40px_rgba(220,38,38,0.5)] active:scale-95 active:shadow-[0_0_20px_rgba(220,38,38,0.3)]">
              멤버쉽 신청하기
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
