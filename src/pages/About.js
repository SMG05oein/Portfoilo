import React from 'react';
import { Link } from 'react-router-dom';
import { skills, personalInfo, awards, certifications } from '../data/portfolioData';
import { FaBolt, FaBullseye, FaTrophy, FaCertificate } from 'react-icons/fa';
import './About.css';

const ScrollableSection = ({ titleComponent, children, wrap = false }) => {
  const scrollRef = React.useRef(null);
  const scroll = (offset) => {
    if (scrollRef.current) scrollRef.current.scrollBy({ left: offset, behavior: 'smooth' });
  };
  return (
    <div className="mb-4">
      <div className="section-scroll-header mb-2">
        {titleComponent}
        {!wrap && (
          <div className="d-flex gap-2 mb-1 flex-shrink-0">
            <button onClick={() => scroll(-250)} className="scroll-btn" aria-label="이전">‹</button>
            <button onClick={() => scroll(250)} className="scroll-btn" aria-label="다음">›</button>
          </div>
        )}
      </div>
      <div ref={scrollRef} className={`skills-container pb-2 pt-1 ${wrap ? 'skills-wrap' : ''}`}>
        {children}
      </div>
    </div>
  );
};

const About = () => {
  return (
    <div className="page-container">
      <div className="container">
        <header className="page-header">
          <h1 className="page-title">나에 <span className="text-gradient">대하여</span></h1>
        </header>

        <div className="row mt-5">
          <div className="col-lg-6 mb-5 mb-lg-0">
            <div className="glass-panel p-4 h-100">
              <h2 className="mb-4" style={{ fontSize: 'clamp(1.4rem, 3.5vw, 1.85rem)', wordBreak: 'keep-all', textWrap: 'balance', lineHeight: '1.3' }}>개발 철학 & 실무 강점 (Core Competency)</h2>
              <div style={{ marginBottom: '1.5rem' }}>
                <span className="badge-primary px-3 py-1 rounded-pill d-inline-block mb-3" style={{ fontSize: '0.85rem' }}>
                  {personalInfo.role}
                </span>
                <p style={{ color: 'var(--color-text-main)', fontSize: '1.15rem', fontWeight: '600', lineHeight: '1.6', marginBottom: '1rem' }}>
                  "{personalInfo.headline}"
                </p>
                <p style={{ color: 'var(--color-text-muted)', fontSize: '1.05rem', lineHeight: '1.8' }}>
                  {personalInfo.bio}
                </p>
              </div>

              {personalInfo.highlights && (
                <div className="about-highlights-list mb-4">
                  {personalInfo.highlights.map((item, idx) => (
                    <div key={idx} className="highlight-box mb-2 p-3 rounded" style={{ background: 'var(--color-bg-alt)', border: '1px solid var(--color-border)' }}>
                      <div style={{ fontWeight: '700', color: 'var(--color-primary)', fontSize: '0.95rem' }}>✓ {item.title}</div>
                      <div style={{ color: 'var(--color-text-muted)', fontSize: '0.9rem', marginTop: '0.2rem' }}>{item.desc}</div>
                    </div>
                  ))}
                </div>
              )}

              <div className="mt-4">
                <div className="mb-3">
                  <h5 style={{ color: 'var(--color-primary)', fontWeight: '600' }}><FaBolt className="me-2" style={{ verticalAlign: 'text-bottom' }} />풀스택 설계 및 배포 운영 (Fullstack Delivery)</h5>
                  <p style={{ color: 'var(--color-text-main)', fontSize: '1rem', fontWeight: '500' }}>
                    React 19와 최신 상태관리, Spring Boot 4 기반의 RESTful API 아키텍처, MySQL/Redis를 주력으로 구축하며, OCI 단일 서버 환경에서 Front·API·DB 통합 배포 및 무중단 운영, 보안(JWT/AES)을 직접 다룹니다.
                  </p>
                  <p style={{ color: 'var(--color-text-muted)', fontSize: '0.95rem' }}>
                    실무 외주 현장에서는 PHP(CodeIgniter) 기반의 레거시 및 커스텀 비즈니스 로직을 빠르게 파악해 고객사 요구사항을 안정적으로 실체화하고 있습니다.
                  </p>
                </div>
                <div className="mb-3">
                  <h5 style={{ color: 'var(--color-secondary)', fontWeight: '600' }}><FaBullseye className="me-2" style={{ verticalAlign: 'text-bottom' }} />현장 중심의 문제 정의 (Field Problem Solving)</h5>
                  <p style={{ color: 'var(--color-text-muted)', fontSize: '0.95rem' }}>
                    '내가 일하는 매장의 비효율'에서 출발하여 완성한 '노란돼지 근무관리'처럼, 사용자 현장의 진짜 불편함을 기술로 해결하고 실제 필드에 도입해 가치를 검증하는 것에 가장 큰 즐거움을 느낍니다.
                  </p>
                </div>
              </div>
            </div>
          </div>

          <div className="col-lg-6">
            <div className="glass-panel p-4 h-100">
              <h2 className="mb-4" style={{ fontSize: 'clamp(1.4rem, 3.5vw, 1.85rem)', wordBreak: 'keep-all' }}>보유 기술 (Tech Stack)</h2>

              {/* Core Expertise Highlight */}
              <ScrollableSection 
                wrap
                titleComponent={<h6 style={{ color: 'var(--color-primary)', marginBottom: 0, textTransform: 'uppercase', letterSpacing: '1px', fontWeight: '800' }}>Main Stack</h6>}
              >
                  <div className="skill-item" style={{
                    padding: '0.8rem 1.5rem',
                    fontSize: '1.1rem',
                    fontWeight: '700',
                    border: '2px solid var(--color-primary)',
                    background: 'var(--color-tint)',
                    color: 'var(--color-primary)',
                    boxShadow: 'var(--shadow-glow)'
                  }}>React</div>
                  <div className="skill-item" style={{
                    padding: '0.8rem 1.5rem',
                    fontSize: '1.1rem',
                    fontWeight: '700',
                    border: '2px solid var(--color-secondary)',
                    background: 'rgba(16, 185, 129, 0.15)',
                    color: 'var(--color-secondary)',
                    boxShadow: '0 0 15px rgba(16, 185, 129, 0.2)'
                  }}>Spring Boot</div>
                  <div className="skill-item" style={{
                    padding: '0.8rem 1.5rem',
                    fontSize: '1.1rem',
                    fontWeight: '700',
                    border: '2px solid var(--color-accent)',
                    background: 'rgba(251, 191, 36, 0.15)',
                    color: 'var(--color-accent)',
                    boxShadow: '0 0 15px rgba(251, 191, 36, 0.2)'
                  }}>MySQL</div>
                  <div className="skill-item" style={{
                    padding: '0.8rem 1.5rem',
                    fontSize: '1.1rem',
                    fontWeight: '700',
                    border: '2px solid #8892BF',
                    background: 'rgba(136, 146, 191, 0.15)',
                    color: '#8892BF',
                    boxShadow: '0 0 15px rgba(136, 146, 191, 0.2)'
                  }}>PHP</div>
              </ScrollableSection>

              <ScrollableSection 
                wrap
                titleComponent={<h6 style={{ color: 'var(--color-text-muted)', marginBottom: 0, textTransform: 'uppercase', letterSpacing: '1px', fontSize: '0.8rem' }}>Frontend</h6>}
              >
                  {skills.frontend.map((skill, index) => (
                    <div key={index} className="skill-item">{skill.name}</div>
                  ))}
              </ScrollableSection>

              <ScrollableSection 
                wrap
                titleComponent={<h6 style={{ color: 'var(--color-text-muted)', marginBottom: 0, textTransform: 'uppercase', letterSpacing: '1px', fontSize: '0.8rem' }}>Backend</h6>}
              >
                  {skills.backend.map((skill, index) => (
                    <div key={index} className="skill-item">{skill.name}</div>
                  ))}
              </ScrollableSection>

              <ScrollableSection 
                wrap
                titleComponent={<h6 style={{ color: 'var(--color-text-muted)', marginBottom: 0, textTransform: 'uppercase', letterSpacing: '1px', fontSize: '0.8rem' }}>Database</h6>}
              >
                  {skills.database.map((skill, index) => (
                    <div key={index} className="skill-item">{skill.name}</div>
                  ))}
              </ScrollableSection>

              <ScrollableSection 
                wrap
                titleComponent={<h6 style={{ color: 'var(--color-text-main)', marginBottom: 0, textTransform: 'uppercase', letterSpacing: '1px' }}>AI & Hardware</h6>}
              >
                  {skills.ai_hardware.map((skill, index) => (
                    <div key={index} className="skill-item">{skill.name}</div>
                  ))}
              </ScrollableSection>

            </div>
          </div>
        </div>

        {/* Awards and Certifications Section */}
        <div className="row mt-5">
          <div className="col-12 mb-4">
            <div className="glass-panel p-4">
              <ScrollableSection 
                titleComponent={
                  <h2 className="mb-0 d-flex align-items-center">
                    <FaTrophy className="me-2" style={{ color: 'var(--color-primary)', verticalAlign: 'baseline' }} /> 수상 경력
                    <span className="badge rounded-pill ms-3" style={{ backgroundColor: 'var(--color-primary)', color: 'var(--color-on-primary)', fontSize: '1.1rem', verticalAlign: 'middle' }}>총 {awards.length}개</span>
                  </h2>
                }
              >
                {awards.map((award, index) => (
                  <div key={index} className="scroll-card">
                    <div>
                      {award.projectId ? (
                        <Link
                          to={`/projects/${award.projectId}`}
                          style={{ textDecoration: 'none' }}
                        >
                          <h5 className="mb-3" style={{ fontWeight: '600', color: 'var(--color-primary)' }}>
                            {award.title} <span style={{ fontSize: '0.9rem', verticalAlign: 'middle' }}>↗</span>
                          </h5>
                        </Link>
                      ) : (
                        <h5 className="mb-3" style={{ fontWeight: '600', color: 'var(--color-text-main)' }}>{award.title}</h5>
                      )}
                      <span className="badge rounded-pill mb-3 px-3 py-2" style={{ background: 'var(--color-primary)', color: 'var(--color-on-primary)' }}>{award.award}</span>
                    </div>
                    <small style={{ color: 'var(--color-text-muted)', fontSize: '0.9rem' }}>{award.date}</small>
                  </div>
                ))}
              </ScrollableSection>
            </div>
          </div>

          <div className="col-12">
            <div className="glass-panel p-4">
              <ScrollableSection 
                titleComponent={
                  <h2 className="mb-0 d-flex align-items-center">
                    <FaCertificate className="me-2" style={{ color: 'var(--color-secondary)', verticalAlign: 'baseline' }} /> 교육 및 수료
                    <span className="badge rounded-pill ms-3" style={{ backgroundColor: 'var(--color-secondary)', color: 'var(--color-on-primary)', fontSize: '1.1rem', verticalAlign: 'middle' }}>총 {certifications.length}개</span>
                  </h2>
                }
              >
                {certifications.map((cert, index) => (
                  <div key={index} className="scroll-card" style={{ minWidth: '320px' }}>
                    <div>
                      <h5 className="mb-2" style={{ fontWeight: '600', color: 'var(--color-text-main)' }}>{cert.name}</h5>
                      <p className="mb-3 mt-3" style={{ color: 'var(--color-secondary)', fontWeight: '500' }}>{cert.issuer}</p>
                    </div>
                    <small style={{ color: 'var(--color-text-muted)', fontSize: '0.9rem' }}>{cert.date}</small>
                  </div>
                ))}
              </ScrollableSection>
            </div>
          </div>
        </div>

        {/* AI Collaboration Section */}
        <div className="row mt-5">
          <div className="col-12">
            <div className="glass-panel p-4" style={{ borderLeft: '5px solid var(--color-primary)' }}>
              <h2 className="mb-4 d-flex align-items-center">
                <FaBolt className="me-2" style={{ color: 'var(--color-primary)' }} /> AI Collaboration & Workflow
              </h2>
              <div className="row align-items-center">
                <div className="col-lg-8">
                  <p style={{ color: 'var(--color-text-main)', fontSize: '1.1rem', lineHeight: '1.8' }}>
                    현장 문제 정의, 시스템 아키텍처 설계 및 서비스 운영 전반을 엔지니어 본인이 주도하며, 컴포넌트 설계와 데이터 정제 단계에서 <strong>에이전틱 AI(Antigravity)</strong>와의 페어 프로그래밍을 통해 개발 생산성을 극대화했습니다.
                  </p>
                  <p style={{ color: 'var(--color-text-muted)', fontSize: '1rem', lineHeight: '1.8' }}>
                    이는 최신 도구를 주도적으로 제어해 기술적 완성도를 높이고 빠른 이터레이션을 만들어내는 저의 <strong>'AI 리터러시'</strong>와 <strong>'엔지니어링 실행력'</strong>을 증명합니다.
                    도구에 의존하는 것이 아니라 비즈니스 가치 창출을 위해 AI를 능숙하게 리드하는 개발자로 성장하고 있습니다.
                  </p>
                </div>
                <div className="col-lg-4 text-center mt-4 mt-lg-0">
                  <div style={{
                    padding: '2rem',
                    background: 'var(--color-bg-alt)',
                    borderRadius: '16px',
                    border: '1px dashed var(--color-primary)'
                  }}>
                    <h4 className="text-gradient mb-2" style={{ fontWeight: '800' }}>AGENTIC WORKFLOW</h4>
                    <span style={{ fontSize: '0.9rem', color: 'var(--color-text-muted)' }}>Powered by Antigravity</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default About;
