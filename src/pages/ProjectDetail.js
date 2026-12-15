import React, { useEffect } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { FaSearch, FaGithub, FaExternalLinkAlt } from 'react-icons/fa';
import { projects } from '../data/portfolioData';

const ProjectDetail = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const project = projects.find(p => p.id === parseInt(id));

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  if (!project) {
    return (
      <div className="page-container text-center d-flex flex-column justify-content-center align-items-center">
        <h2>프로젝트를 찾을 수 없습니다.</h2>
        <button onClick={() => navigate('/')} className="btn-primary mt-4 border-0">홈으로 돌아가기</button>
      </div>
    );
  }

  return (
    <div className="page-container" style={{ paddingTop: '80px', paddingBottom: 'var(--space-xl)' }}>
      {/* Hero Header */}
      <div style={{ 
        position: 'relative', 
        width: '100%', 
        minHeight: '380px', 
        overflow: 'hidden', 
        display: 'flex', 
        alignItems: 'flex-end',
        background: 'linear-gradient(135deg, var(--color-surface), var(--color-bg-alt))',
        borderBottom: '1px solid var(--color-border)'
      }}>
        <div style={{ 
          position: 'absolute', 
          top: 0, 
          left: 0, 
          width: '100%', 
          height: '100%', 
          zIndex: 1, 
          backgroundImage: 'radial-gradient(var(--color-border) 1px, transparent 1px)',
          backgroundSize: '24px 24px',
          opacity: 0.4
        }}></div>

        <div className="container" style={{ position: 'relative', zIndex: 2, paddingBottom: '3rem', paddingTop: '3rem' }}>
          <Link to={project.category === 'in-school' ? '/in-school' : '/extracurricular'} className="text-decoration-none" style={{ color: 'var(--color-primary)', display: 'inline-flex', alignItems: 'center', marginBottom: '1.5rem', fontWeight: '600', transition: 'transform 0.3s ease' }}>
            <span style={{ marginRight: '0.5rem' }}>&larr;</span> {project.category === 'in-school' ? '교내 활동' : '교외 활동'} 목록으로
          </Link>
          <div className="d-flex align-items-center flex-wrap gap-3 mb-3">
            {project.badge && <span className={`project-badge badge-${project.badgeType} position-relative top-0 left-0`} style={{ transform: 'none', boxShadow: 'none' }}>{project.badge}</span>}
            <span style={{ color: 'var(--color-text-muted)', fontWeight: '500' }}>{project.period}</span>
          </div>
          <h1 style={{ fontSize: 'clamp(1.75rem, 4vw, 3rem)', fontWeight: '800', lineHeight: '1.25', marginBottom: '1.25rem', color: 'var(--color-text-main)', wordBreak: 'keep-all', textWrap: 'balance' }}>{project.title}</h1>
          <p style={{ fontSize: '1.1rem', color: 'var(--color-text-muted)', maxWidth: '900px', fontWeight: '400', lineHeight: '1.7', wordBreak: 'keep-all' }}>{project.description}</p>
        </div>
      </div>

      <div className="container mt-4 mt-lg-5">
        <div className="row">
          {/* Left Column - Tech Analysis */}
          <div className="col-lg-8 pe-lg-5">
            <h2 className="mb-4 d-flex align-items-center" style={{ fontSize: 'clamp(1.35rem, 3.5vw, 1.85rem)', wordBreak: 'keep-all' }}>
              <FaSearch className="me-2" style={{ color: 'var(--color-primary)', flexShrink: 0 }} /> 기술 스택 분석 (Tech Analysis)
            </h2>

            <div className="glass-panel p-4 mb-5" style={{ borderRadius: '16px' }}>
              <h4 style={{ color: 'var(--color-primary)', marginBottom: '1rem', fontWeight: '700' }}>기획 배경 및 문제 의식</h4>
              <p style={{ color: 'var(--color-text-main)', lineHeight: '1.8', fontSize: '1.05rem', opacity: 0.9, wordBreak: 'keep-all', overflowWrap: 'break-word' }}>{project.detailedAnalysis.background}</p>

              <hr style={{ borderColor: 'var(--color-border)', margin: '2rem 0' }} />

              <h4 style={{ color: 'var(--color-primary)', marginBottom: '1rem', fontWeight: '700' }}>시스템 아키텍처</h4>
              <p style={{ color: 'var(--color-text-main)', lineHeight: '1.8', fontSize: '1.05rem', opacity: 0.9, wordBreak: 'keep-all', overflowWrap: 'break-word' }}>{project.detailedAnalysis.architecture}</p>

              <hr style={{ borderColor: 'var(--color-border)', margin: '2rem 0' }} />

              <h4 style={{ color: 'var(--color-primary)', marginBottom: '1rem', fontWeight: '700' }}>핵심 구현 및 기술적 판단</h4>
              <div style={{ background: 'var(--color-bg-alt)', padding: '1.5rem', borderRadius: '8px', borderLeft: '4px solid var(--color-secondary)' }}>
                <p style={{ color: 'var(--color-text-main)', lineHeight: '1.8', fontSize: '1.05rem', margin: 0, wordBreak: 'keep-all', overflowWrap: 'break-word' }}>{project.detailedAnalysis.techDetails}</p>
              </div>
            </div>
          </div>

          {/* Right Column - Info Sidebar */}
          <div className="col-lg-4 mt-4 mt-lg-0">
            <div className="glass-panel p-4 sticky-top" style={{ top: '100px', borderRadius: '16px' }}>
              {project.image && (
                <div className="mb-4 text-center overflow-hidden" style={{ borderRadius: '12px', border: '1px solid var(--color-border)', background: 'var(--color-bg-alt)' }}>
                  <img 
                    src={`${process.env.PUBLIC_URL}${project.image}`} 
                    alt={project.title} 
                    style={{ width: '100%', height: 'auto', maxHeight: '220px', objectFit: 'cover', display: 'block' }}
                  />
                </div>
              )}
              <h4 className="mb-4">프로젝트 정보</h4>

              <div className="mb-4">
                <p style={{ color: 'var(--color-text-muted)', fontSize: '0.9rem', marginBottom: '0.2rem', textTransform: 'uppercase' }}>내 역할 (Role)</p>
                <p style={{ fontWeight: '600', fontSize: '1.1rem' }}>{project.role}</p>
              </div>

              <div className="mb-4">
                <p style={{ color: 'var(--color-text-muted)', fontSize: '0.9rem', marginBottom: '0.8rem', textTransform: 'uppercase' }}>사용 기술 (Technologies)</p>
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem' }}>
                  {project.technologies.map((tech, index) => (
                    <span key={index} className="tech-badge m-0">{tech}</span>
                  ))}
                </div>
              </div>

              {(project.liveLink || project.githubLink || (project.links && project.links.length > 0)) && (
                <div className="mt-5">
                  {project.liveLink && (
                    <a href={project.liveLink} target="_blank" rel="noreferrer" className="btn-primary w-100 d-block text-center text-decoration-none mb-3">
                      서비스 라이브 보기
                    </a>
                  )}
                  {project.githubLink && (
                    <a href={project.githubLink} target="_blank" rel="noreferrer" className="btn-secondary w-100 d-block text-center text-decoration-none mb-3">
                      <FaGithub className="me-2" /> 소스 코드 확인 (GitHub)
                    </a>
                  )}
                  {project.links && project.links.map((link, index) => (
                    <a 
                      key={index} 
                      href={link.url} 
                      target="_blank" 
                      rel="noreferrer" 
                      className={`w-100 d-block text-center text-decoration-none mb-3 ${link.name === 'GitHub' ? 'btn-secondary' : 'btn-outline-primary'}`}
                      style={link.name !== 'GitHub' ? {
                        padding: '12px 24px',
                        borderRadius: '8px',
                        fontWeight: '600',
                        border: '2px solid var(--color-primary)',
                        color: 'var(--color-primary)',
                        backgroundColor: 'transparent',
                        transition: 'all 0.3s ease'
                      } : {}}
                    >
                      {link.name === 'GitHub' ? <FaGithub className="me-2" /> : <FaExternalLinkAlt className="me-2" size="0.9em" />} {link.name} 확인
                    </a>
                  ))}
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProjectDetail;
