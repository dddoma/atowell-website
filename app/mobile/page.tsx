import type { Metadata } from "next";
import { clinic, reservationLinks } from "@/data/clinic";
import styles from "./page.module.css";

export const metadata: Metadata = {
  title: "한 장 진료 안내",
  description: "경주 황성동 아토웰의원 진료내용, 진료시간, 예약과 주차 안내.",
  robots: { index: false, follow: true },
  alternates: {},
};
const map = (query: string) => "https://map.naver.com/p/search/" + encodeURIComponent(query);
// The mobile guide must not open the calendar at a historical date.
function bookingUrl(value: string) {
  const url = new URL(value);
  url.searchParams.delete("startDate");
  return url.href;
}
const care = [
  ["피부질환", "피부염, 여드름, 두드러기, 무좀, 사마귀"],
  ["피부치료", "피부 병변 제거, 레이저·주사 시술 상담"],
  ["비만·체중관리", "체중과 건강상태 평가, 생활관리, 필요시 약물치료 상담"],
];
export default function MobileClinicPage() {
  const telephone = "tel:" + clinic.phone.replaceAll("-", "");
  return <article className={styles.sheet}>
    <header className={styles.hero}>
      <p className={styles.label}>경주 황성동 · 한 장 진료 안내</p>
      <h1>{clinic.name}</h1>
      <p>피부질환 · 피부치료 · 비만·체중관리</p>
      <p>경주시 황성로 25, 2층</p>
      <div className={styles.actions}>
        <a href={telephone}>전화 문의</a><a href="#booking">예약 방법</a><a href={map(clinic.name)}>지도 보기</a>
      </div>
    </header>
    <nav className={styles.tabs} aria-label="안내 바로가기"><a href="#care">진료내용</a><a href="#hours">진료시간</a><a href="#visit">오시는 길</a></nav>
    <section id="care" className={styles.section}><h2>진료내용</h2>
      <dl className={styles.care}>{care.map(([label, detail]) => <div key={label}><dt>{label}</dt><dd>{detail}</dd></div>)}</dl>
    </section>
    <section id="booking" className={styles.section}><h2>예약 방법</h2>
      <div className={styles.links}><a href={bookingUrl(reservationLinks.naverVisit)}>네이버 진료 예약</a><a href={bookingUrl(reservationLinks.naverProcedure)}>네이버 시술 예약</a></div>
      <p className={styles.muted}>전화 예약은 진료시간에 <a href={telephone}>{clinic.phone}</a>로 문의하세요. <a href="/location#reservation">똑닥·비대면 진료 안내</a></p>
    </section>
    <section id="hours" className={styles.section}><h2>진료시간</h2>
      <dl className={styles.hours}>{clinic.hours.map(([day, time]) => <div key={day}><dt>{day}</dt><dd>{time}</dd></div>)}</dl>
      <p className={styles.muted}>진료시간이 바뀔 수 있으니 방문 전 확인해 주세요.</p>
    </section>
    <section id="visit" className={styles.section}><h2>오시는 길</h2><p>{clinic.address}</p><p>{clinic.parking}</p>
      <div className={styles.links}><a href={map(clinic.name)}>의원 지도</a><a href={map(clinic.parkingMapName)}>주차장 지도</a></div>
    </section>
    <section className={styles.section}><h2>의료진</h2><p><strong>권병현 원장</strong></p><p className={styles.muted}>의학박사 · 방사선종양학과 전문의</p></section>
    <footer className={styles.foot}><div className={styles.links}><a href="/">아토웰의원 홈페이지</a><a href="/location">진료시간·예약 상세 안내</a></div></footer>
  </article>;
}