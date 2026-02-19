addEventListener("load", () => {
  //현재 시간 표시

  //숫자가 한자리 일때 앞에 0을 붙이는 함수
  function leftPad(number) {
    //매개변수로 받아온 숫자 (number)가 10보다 작으면 (한자리 숫자면) 숫자 앞에 0을 붙여서 반환
    if (number < 10) return `0${number}`;
    //10보다 크면 숫자를 그대로 반환
    return number;
  }

  //1초에 한번씩 반복되는 함수
  setInterval(() => {
    const now = new Date();//현재 시간 데이터를 저장
    //현재 시간 데이터에서 시, 분, 초만 추출, 이때 leftPad함수의 인자로 시간 데이터를 넘겨서 한자리 숫자일때 앞에 0을 붙여줌
    const hr = leftPad(now.getHours());
    const min = leftPad(now.getMinutes());
    const sec = leftPad(now.getSeconds());

    //시, 분, 초 정보를 p태그안의 span요소에 출력
    document.querySelector("figure p span:nth-child(1)").textContent = hr;
    document.querySelector("figure p span:nth-child(2)").textContent = min;
    document.querySelector("figure p span:nth-child(3)").textContent = sec;
  }, 1000);

  //시간에 따라 화면 테마를 변경
  const now = new Date();
  const hr = now.getHours();//현재 시간 정보를 지정
  const wrap = document.querySelector("#wrap");
  const btns = document.querySelectorAll("nav li");


  //현재 시간이 5시보다 같거나 크고, 12시보다는 작을때
  if (hr >= 5 && hr < 12) {
    //wrap요소에 morning클래스를 적용
    wrap.className = "morning";
    btns.forEach(btn => btn.className = "");//모든 버튼에 클래스 제거
    //해당 버튼에 on클래스 추가
    btns[0].className = "on";
  } else if (hr >= 12 && hr < 16) {//현재 시간이 12시 ~ 16시까지
    wrap.className = "afternoon";
    btns.forEach(btn => btn.className = "");//모든 버튼에 클래스 제거
    //해당 버튼에 on클래스 추가
    btns[1].className = "on";
  } else if (hr >= 16 && hr < 20) {//16 ~ 20시까지
    wrap.className = "evening";
    btns.forEach(btn => btn.className = "");//모든 버튼에 클래스 제거
    //해당 버튼에 on클래스 추가
    btns[2].className = "on";
  } else if (hr >= 20 || hr < 5) {//현재 시간이 20시보다 크고, 5시보다는 작을떄
    //wrap 요소에 night클래스를 적용
    wrap.className = "night";
    btns.forEach(btn => btn.className = "");//모든 버튼에 클래스 제거
    //해당 버튼에 on클래스 추가
    btns[3].className = "on";
  }

  //테마 버튼 클릭시 테마 변경
  btns.forEach((btn) => {
    btn.addEventListener("click", () => {
      //클릭한 버튼의 텍스트를 변수에 할당
      const classValue = btn.textContent;
      //console.log(classValue)
      //wrap의 클래스를 className의 변수값으로 변경
      wrap.className = classValue;
      btns.forEach(btn => btn.className = "");//모든 버튼에 클래스 제거
      //해당 버튼에 on클래스 추가
      btn.className = "on";
    })
  })
})