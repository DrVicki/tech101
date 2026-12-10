import { forwardRef } from "react";
import { LogoMark } from "./Logo";
import { Icon } from "./Icon";

type CertificateProps = {
  name: string;
  date: string;
};

function formatDate(iso: string | null): string {
  const date = iso ? new Date(iso) : new Date();
  return date.toLocaleDateString("en-US", { month: "long", day: "numeric", year: "numeric" });
}

export const Certificate = forwardRef<HTMLDivElement, CertificateProps>(function Certificate(
  { name, date },
  ref,
) {
  return (
    <div className="certificate" ref={ref} id="certificate">
      <div className="cert-corner cert-corner-tl" aria-hidden="true" />
      <div className="cert-corner cert-corner-tr" aria-hidden="true" />
      <div className="cert-corner cert-corner-bl" aria-hidden="true" />
      <div className="cert-corner cert-corner-br" aria-hidden="true" />
      <div className="cert-inner">
        <div className="cert-top">
          <LogoMark size={44} />
          <span>TECH101 // BOOT SEQUENCE</span>
          <span className="cert-xp">1,000 / 1,000 XP</span>
        </div>
        <div className="cert-kicker">LEVEL 1 CLEARED</div>
        <h2 className="cert-title">CERTIFICATE OF READINESS</h2>
        <p className="cert-presents">This certifies that</p>
        <p className="cert-name">{name || "PLAYER NAME"}</p>
        <p className="cert-body">
          has completed all five orientation quests for <strong>TECH101 Technology Fundamentals</strong> — the course
          map, the weekly loop, the 1,000-point gradebook, and the launch protocol.
        </p>
        <div className="cert-stats">
          <div>
            <span>QUESTS</span>
            <strong>5 / 5</strong>
          </div>
          <div>
            <span>RANK</span>
            <strong>LAUNCH READY</strong>
          </div>
          <div>
            <span>STATUS</span>
            <strong>READY FOR MODULE 1</strong>
          </div>
        </div>
        <div className="cert-bottom">
          <div className="cert-sign">
            <span className="cert-sig-line">Dr. Vicki Bealman</span>
            <span>COURSE DIRECTOR · TECH101</span>
          </div>
          <div className="cert-seal" aria-hidden="true">
            <Icon name="trophy" size={30} />
            <span>LEVEL UP</span>
          </div>
          <div className="cert-sign cert-date">
            <span className="cert-sig-line">{formatDate(date)}</span>
            <span>DATE COMPLETED</span>
          </div>
        </div>
        <p className="cert-fine">
          Orientation completion only. This is not a course grade, transcript, or CompTIA certification.
        </p>
      </div>
    </div>
  );
});
