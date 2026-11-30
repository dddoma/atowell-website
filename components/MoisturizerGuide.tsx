import MoisturizerLinkCopy from "./MoisturizerLinkCopy";
import styles from "./MoisturizerGuide.module.css";

const sectionId = "moisturizer-use";

export default function MoisturizerGuide({ pagePath }: { pagePath: string }) {
  return (
    <section id={sectionId} aria-labelledby={`${sectionId}-title`} className={styles.guide}>
      <div className={styles.header}>
        <h3 id={`${sectionId}-title`}>피부 보습제, 이렇게 바르세요</h3>
        <MoisturizerLinkCopy url={`https://atowell.kr${pagePath}#${sectionId}`} />
      </div>
      <p>보습제는 피부의 수분이 빠져나가는 것을 줄여 건조함과 가려움을 덜어줍니다. 아토피 피부염이 좋아져서 가렵지 않은 날에도 꾸준히 바르세요.</p>
      <ol>
        <li><strong>씻고 나서 바로 바르세요.</strong> 미지근한 물로 짧게 씻고, 수건으로 문지르지 말고 톡톡 눌러 물기를 닦으세요. 피부가 살짝 촉촉할 때 바로 바르세요.</li>
        <li><strong>아침저녁으로 하루 두 번 이상 바르세요.</strong> 붉거나 가려운 곳뿐 아니라 주변의 건조한 피부에도 충분히 펴 바르세요. 손을 씻은 뒤나 피부가 당길 때는 덧바르세요.</li>
        <li><strong>향료가 없고 자극이 적은 제품을 고르세요.</strong> 로션은 넓은 부위에 펴 바르기 쉽고, 많이 건조한 부위에는 크림이 더 오래 촉촉함을 유지하는 데 도움이 됩니다. 새 제품을 바른 뒤 따갑거나 붉어지는 증상이 계속되면 사용을 중단하고 상담하세요.</li>
        <li><strong>처방받은 바르는 약은 안내받은 대로 쓰세요.</strong> 보습제로 약을 대신하거나 손바닥에서 둘을 섞어 바르지 마세요. 바르는 순서와 간격은 진료 때 안내받은 방법을 따르세요.</li>
      </ol>
      <p className={styles.warning}><strong>진물, 노란 딱지, 물집이 새로 생기거나 피부가 갑자기 더 붉어지고 아프면</strong> 보습제만 바르며 기다리지 말고 진료를 받으세요.</p>
    </section>
  );
}
