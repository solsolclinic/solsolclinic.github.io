/* Adds a consistent, patient-centred next-step plan to clinic information pages. */
(function(){
 const path=(location.pathname.split("/").pop()||"index.html").toLowerCase();
 const copy={
 "index.html":["지금 겪는 불편을 어디서부터 이야기해야 할지 막막하다면","증상을 검색하는 데서 멈추지 않고, 현재 상태와 생활 속 변화를 함께 정리해 진료 방향을 상담할 수 있습니다."],
 "pain-clinic.html":["통증이 반복된다면, 아픈 부위와 함께 통증의 흐름을 살펴보세요","언제 시작됐는지, 어떤 동작에서 심해지는지, 일상에 어떤 영향을 주는지 확인하는 과정이 진료의 출발점입니다."],
 "traffic-accident.html":["사고 이후의 불편은 시간에 따라 달라질 수 있습니다","사고 경위와 현재 증상, 기존 질환 및 검사 결과 등을 확인하고 필요한 진료 방향을 상담합니다."],
 "mind-clinic.html":["불면과 불안, 몸의 불편을 혼자 감당하고 계신가요?","수면과 긴장, 신체 증상, 일상에 미치는 영향을 함께 살펴봅니다. 필요한 경우 다른 의료기관의 평가와 치료도 중요하게 안내합니다."],
 "panic-clinic.html":["불안이 반복될 때, 먼저 증상을 이해하는 것부터 시작합니다","공황발작과 예기불안, 회피 행동을 구분하고 현재 상태에 맞는 평가와 치료 선택지를 살펴봅니다."],
 "digestive-clinic.html":["검사 결과와 별개로 소화 불편이 계속된다면","증상이 나타나는 시간과 식사, 배변, 수면, 스트레스와의 관계를 정리하면 진료에 도움이 됩니다."],
 "allergy-clinic.html":["반복되는 콧물과 코막힘, 생활 속 패턴부터 확인합니다","계절과 환경, 시간대, 동반 증상을 함께 살펴 현재 상태에 맞는 관리 방향을 상담합니다."],
 "constitution-clinic.html":["체질을 한 가지 증상이나 음식 반응만으로 단정하지 않습니다","평소 몸의 특성과 현재 불편, 생활습관을 함께 살펴 체질에 관한 상담을 진행합니다."],
 "pediatric-clinic.html":["아이의 성장과 컨디션, 부모님이 관찰한 변화가 출발점입니다","식사와 수면, 배변, 활동량과 성장 경과를 함께 살펴 아이에게 필요한 관리 방향을 상담합니다."],
 "women-clinic.html":["여성의 몸은 시기와 상황에 따라 달라집니다","생리 주기와 출산 시기, 수면과 통증, 복용 중인 약 등을 확인해 현재 상태에 맞는 상담을 진행합니다."],
 "herbal-tonic-clinic.html":["보약을 생각하고 있다면, 먼저 피로의 원인과 현재 상태를 살펴보세요","피로가 지속되는 기간과 수면, 식사, 복용 약, 기저질환 등을 확인한 뒤 한약 복용이 적절한지 상담합니다."]
 };
 const data=copy[path];
 if(!data||document.querySelector(".sb-next"))return;
 const section=document.createElement("section");
 section.className="sb-next";
 section.setAttribute("aria-labelledby","sb-next-title");
 section.innerHTML='<div class="sb-next-inner"><p class="sb-eyebrow">SOLSOL CLINIC · NEXT STEP</p><h2 id="sb-next-title"></h2><p class="sb-lead"></p><div class="sb-steps"><div class="sb-step"><b>STEP 01</b><strong>현재 상태 정리</strong><span>언제부터, 어떤 상황에서 불편한지 살펴봅니다.</span></div><div class="sb-step"><b>STEP 02</b><strong>진료와 상담</strong><span>증상과 건강 상태를 확인하고 필요한 평가를 진행합니다.</span></div><div class="sb-step"><b>STEP 03</b><strong>관리 방향 안내</strong><span>상태에 따라 가능한 진료와 생활관리 방향을 설명합니다.</span></div></div><div class="sb-actions"><a href="https://booking.naver.com/booking/13/bizes/250311" target="_blank" rel="noopener">네이버 예약 확인하기</a><a class="secondary" href="tel:0415343100">전화로 문의하기 041-534-3100</a><a class="secondary" href="clinic-guide.html">처음 방문 안내</a></div><p class="sb-disclaimer">진료 방법과 처방은 개인의 증상과 건강 상태에 따라 달라집니다. 갑작스럽거나 심한 증상은 필요한 의학적 평가를 먼저 받으시기 바랍니다.</p></div>';
 section.querySelector("h2").textContent=data[0];
 section.querySelector(".sb-lead").textContent=data[1];
 const footer=document.querySelector("footer");
 if(footer)footer.parentNode.insertBefore(section,footer);
 else document.body.appendChild(section);
})();