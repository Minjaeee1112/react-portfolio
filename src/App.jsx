// src/App.jsx
import React from "react";
import profileImage from "./assets/profile.png";
import test1 from "./assets/test1.png";
import test2 from "./assets/test2.png";
import test3 from "./assets/test3.png";
import test4 from "./assets/test4.png";

function App() {
  const handlePrint = () => {
    window.print();
  };

  // 🔹 상단 탭에서 섹션으로 스크롤
  const scrollToSection = (id) => {
    const section = document.getElementById(id);
    if (section) {
      const headerOffset = 80; // 고정된 탭 높이만큼 위 여유
      const elementPosition = section.offsetTop;
      const offsetPosition = elementPosition - headerOffset;

      window.scrollTo({
        top: offsetPosition,
        behavior: "smooth",
      });
    }
  };

  return (
    <div className="app-root">
      {/* 🔝 상단 고정 탭 네비게이션 */}
      <nav className="navbar">
  <div className="nav-left">
    <button onClick={() => scrollToSection("intro")}>Introduction</button>
    <button onClick={() => scrollToSection("skills")}>Skills &amp; Career</button>
    <button onClick={() => scrollToSection("portfolio1")}>Portfolio (1)</button>
    <button onClick={() => scrollToSection("portfolio2")}>Portfolio (2)</button>
  </div>

  <button className="print-button-top" onClick={handlePrint}>
    Print
  </button>
</nav>

      <div className="pages-wrapper">
        {/* ───────── 1페이지 : 프로필/기본정보 ───────── */}
        <section className="page" id="intro">
          <header className="page-header">
            <p className="page-small-title">BackEnd Develop</p>
            <h1 className="page-main-title">조민재</h1>
          </header>

          <div className="page-body">
            {/* 증명사진 + 기본 정보 표 */}
            <div className="intro-top">
              <div className="profile-photo-wrapper">
                <img
                  src={profileImage}
                  alt="조민재 프로필 사진"
                  className="profile-photo"
                />
              </div>

              <table className="info-table">
                <tbody>
                  <tr>
                    <th>Birth</th>
                    <td>2001. 11. 12</td>
                  </tr>
                  <tr>
                    <th>Major</th>
                    <td>인하공업전문대학 컴퓨터정보공학과(졸업예정)</td>
                  </tr>
                  <tr>
                    <th>Keyword</th>
                    <td>책임감 · 꼼꼼함 · 사용자 경험</td>
                  </tr>
                  <tr>
                    <th>Place</th>
                    <td>인천 연수구</td>
                  </tr>
                </tbody>
              </table>
            </div>

            {/* Education / Contact */}
            <div className="two-columns-block">
              <div>
                <h2 className="section-title">Education</h2>
                <ul className="list">
                  <li>인하공업전문대학 컴퓨터정보공학과 재학</li>
                  <li>인하공업전문대학 정보통신과 입학</li>
                  <li>연수고등학교 졸업</li>
                  <li>인천중학교 졸업</li>
                  <li>인천송도초등학교 졸업</li>
                </ul>
              </div>
              <div>
                <h2 className="section-title">Contact</h2>
                <ul className="list">
                  <li>Email : mj011112@naver.com</li>
                  <li>GitHub : https://github.com/Minjaeee1112</li>
                </ul>
              </div>
            </div>

            {/* About Me */}
            <div className="section-block">
              <h2 className="section-title">About Me</h2>
              <p className="paragraph">
                사람들에게 실제로 도움이 되는 서비스를 만들고 싶은 개발자 조민재입니다.
                시각장애인을 위한 옷 코디 앱 , 매장 관리 시스템 프로젝트 등 여러 과제를 통해
                사용자가 필요로 하는 기능을 고민하며 개발해 왔습니다.
              </p>

              <p className="paragraph">
                컴퓨터정보공학 분야에 더 깊은 흥미가 생겨 정보통신과에서 전과하여
                개발 공부에 집중해 왔습니다. 단순히 기능을 구현하는 것에 그치지 않고,
                ‘왜 이렇게 동작하는가’를 탐구하며 문제 해결 과정에서 성장하는 것을 중요하게 생각합니다.
              </p>

              <p className="paragraph">
                특히 오류나 예상치 못한 상황이 발생했을 때 포기하지 않고 끈기 있게 원인을 분석하며
                해결책을 찾는 과정에 강점을 가지고 있습니다.
              </p>

              <p className="paragraph">
                책임감을 갖고 맡은 일을 끝까지 완성하는 개발자를 목표로 하고 있으며,
                서비스 전체 흐름을 이해할 수 있는 백엔드·DB를 중심으로 개발 역량을 차근차근 넓히고 있습니다.
              </p>
            </div>
          </div>
        </section>

        {/* ───────── 2페이지 : Skills / Career / Portfolio(옷 코디 앱) ───────── */}
        <section className="page" id="skills">
          <header className="page-header">
            <p className="page-small-title">Skills &amp; Career</p>
          </header>

          <div className="page-body">
            {/* Skills */}
            <div className="section-block">
              <h2 className="section-title">Skills</h2>

              <div className="skill-row">
                <span>Java / Spring Boot</span>
                <div className="skill-bar">
                  <div className="skill-fill s80" />
                </div>
                <span className="skill-percent">80%</span>
              </div>
              <div className="skill-row">
                <span>JavaScript / React</span>
                <div className="skill-bar">
                  <div className="skill-fill s65" />
                </div>
                <span className="skill-percent">65%</span>
              </div>
              <div className="skill-row">
                <span>Android (Java)</span>
                <div className="skill-bar">
                  <div className="skill-fill s70" />
                </div>
                <span className="skill-percent">70%</span>
              </div>
              <div className="skill-row">
                <span>DB (MySQL / SQLite)</span>
                <div className="skill-bar">
                  <div className="skill-fill s70" />
                </div>
                <span className="skill-percent">70%</span>
              </div>
            </div>

            {/* Career */}
            <div className="section-block">
              <h2 className="section-title">Career</h2>
              <ul className="list">
                <li>정보처리산업기사 (필기 합격) · 2025. 08 ~</li>
                <li>인프런 김영한님 Java/Spring 강의 수강 중 · 2025. 02 ~</li>
              </ul>
            </div>

            {/* Portfolio – 옷 코디 앱 */}
            <div className="section-block" id="portfolio1">
              <h2 className="section-title">Portfolio</h2>

              <div className="project-item">
                <h3 className="project-title">
                  시각장애인을 위한 옷 코디 추천 앱
                  <span className="project-year">2025.03 ~ 2025.08</span>
                </h3>

                <p className="project-desc">
                  • 사용자가 옷을 촬영하면 색상, 패턴, 옷 종류를 자동으로 분석하고 음성으로 안내하는
                  시각장애인 전용 옷 코디 앱. 첫 화면에서 음성 안내를 통해 사용자가 기능을 쉽게
                  탐색할 수 있도록 설계했으며, 카메라 촬영 후 즉시 결과를 읽어주는 흐름으로 접근성을 높임.
                </p>
                <p className="project-desc">
                  • Spring Boot 서버로 이미지를 전송하면 백엔드에서 Google Vision API를 활용해 옷의 주요 특징을
                  분석하고, ChatGPT API로 인식 결과를 자연어 문장으로 변환해 사용자가 이해하기 쉽도록 만들었음.
                  또한 응답 지연을 줄이기 위해 서버 처리 구조를 최적화하고, 네트워크 오류 시 재시도 로직을 추가해
                  안정적인 사용성을 확보함.
                </p>
                <p className="project-tech">
                  • Tech : Android, Java, Spring Boot, MySQL, ChatGPT API, Google STT/TTS
                </p>
                <p className="project-role">
                  • Role : 전체 기능 설계, 백엔드 API 개발, 안드로이드 화면 및 음성 인터페이스 구현
                </p>
                <p className="project-link">
                  • GitHub : https://github.com/Minjaeee1112/closet-app
                </p>

                {/* 프로젝트 스크린샷 2개 */}
                <div className="project-images">
                  <img src={test1} alt="옷 코디 앱 화면 1" />
                  <img src={test2} alt="옷 코디 앱 화면 2" />
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ───────── 3페이지 : Portfolio(매장관리 시스템) ───────── */}
        <section className="page" id="portfolio" >
          <header className="page-header">
            <p className="page-small-title">Projects</p>
          </header>

          <div className="page-body">
            <div className="project-item" id="portfolio2">
              <h3 className="project-title">
                QR 코드를 활용한 매장관리 시스템
                <span className="project-year">2024.08 ~ 2024.12</span>
              </h3>

              <p className="project-desc">
                • JSP와 MySQL 기반으로 구현한 매장 주문·재고·매출 관리 웹 시스템. 고객은 테이블에 비치된 QR 코드를
                스마트폰으로 스캔해 메뉴를 확인하고 주문할 수 있으며, 주문 정보는 실시간으로 관리자 페이지에 전달.
                관리자는 대시보드에서 주문 현황, 테이블 상태, 매출 통계, 재고 수량 등을 한눈에 확인.
              </p>
              <p className="project-desc">
                • 주문 처리 로직은 MVC 구조에 따라 Controller–Service–DAO 계층을 분리하여 유지보수성과 확장성을
                고려해 구현. 특히 주문·재고·매출 데이터가 서로 연동되는 구조여서, 트랜잭션 처리와 동시성 문제를
                해결하는 과정에서 많은 학습을 얻을 수 있음.
              </p>
              <p className="project-desc">
                • 이 프로젝트를 통해 웹 기반 관리 시스템에서 필요한 구조 설계, QR 코드 연동, 데이터 흐름 관리,
                사용자·관리자 페이지 구성 등 전반적인 웹 개발 역량을 향상할 수 있었으며, 실제 매장에서 활용 가능한
                형태의 시스템을 개발해본 의미 있는 경험이었음.
              </p>

              <p className="project-tech">
                • Tech : JSP, MySQL, Java, Spring Boot
              </p>
              <p className="project-role">
                • Role : 웹 기반 관리 시스템 설계, QR코드 인식 로직, 입출금 기록 기능 구현
              </p>
              <p className="project-link">
                • GitHub : https://github.com/Minjaeee1112/JavaProJ_2024C
              </p>

              {/* 프로젝트 스크린샷 2개 */}
              <div className="project-images">
                <img src={test3} alt="매장관리 시스템 화면 1" />
                <img src={test4} alt="매장관리 시스템 화면 2" />
              </div>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}

export default App;
