import React, { useEffect, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import ProjectCard from '../components/ui/ProjectCard';
import { projects } from '../data/portfolioData';
import { FaSearch } from 'react-icons/fa';

const SearchPage = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const query = searchParams.get('q') || '';
  const [inputValue, setInputValue] = useState(query);
  const [filteredProjects, setFilteredProjects] = useState([]);

  useEffect(() => {
    setInputValue(query);
  }, [query]);

  const handleSubmit = (e) => {
    e.preventDefault();
    setSearchParams(inputValue.trim() ? { q: inputValue.trim() } : {});
  };

  useEffect(() => {
    if (!query.trim()) {
      setFilteredProjects([]);
      return;
    }

    const lowerQuery = query.toLowerCase();
    const results = projects.filter(p => {
      const titleMatch = p.title.toLowerCase().includes(lowerQuery);
      const descMatch = p.description.toLowerCase().includes(lowerQuery);
      const techMatch = p.technologies?.some(t => t.toLowerCase().includes(lowerQuery));
      const badgeMatch = p.badge?.toLowerCase().includes(lowerQuery);
      
      return titleMatch || descMatch || techMatch || badgeMatch;
    });

    setFilteredProjects(results);
  }, [query]);

  return (
    <div className="page-container">
      <div className="container">
        <header className="page-header text-center">
          <h1 className="page-title d-flex align-items-center justify-content-center">
            <FaSearch className="me-3" style={{ color: 'var(--color-primary)', fontSize: '2.5rem' }} />
            통합 검색 결과
          </h1>
          <p className="page-subtitle mx-auto mb-4">
            {query.trim() ? `"${query}"에 대한 검색 결과입니다.` : '프로젝트 제목, 설명, 기술 스택으로 검색할 수 있습니다.'}
          </p>
          <form onSubmit={handleSubmit} className="d-flex justify-content-center">
            <div style={{ position: 'relative', width: '100%', maxWidth: '500px' }}>
              <input
                type="text"
                placeholder="프로젝트 검색... (예: React, CCTV, Spring)"
                value={inputValue}
                onChange={(e) => {
                  setInputValue(e.target.value);
                  setSearchParams(e.target.value.trim() ? { q: e.target.value } : {});
                }}
                className="glass-panel w-100"
                style={{ padding: '0.8rem 1rem 0.8rem 3rem', borderRadius: '30px', color: 'var(--color-text-main)', border: '1px solid var(--color-border)', outline: 'none', background: 'var(--color-surface)' }}
              />
              <FaSearch style={{ position: 'absolute', left: '20px', top: '50%', transform: 'translateY(-50%)', color: 'var(--color-text-muted)' }} />
            </div>
          </form>
        </header>

        {query.trim() === '' ? (
          <div className="text-center mt-5" style={{ color: 'var(--color-text-muted)' }}>
            <h4>검색어를 입력해 주세요.</h4>
          </div>
        ) : filteredProjects.length > 0 ? (
          <div className="row g-4 mt-4">
            {filteredProjects.map((project) => (
              <div key={project.id} className="col-12 col-md-6 col-xl-4 d-flex">
                <div className="w-100" style={{ height: '100%' }}>
                  <ProjectCard project={project} />
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="text-center mt-5" style={{ color: 'var(--color-text-muted)' }}>
            <h4>검색 결과가 없습니다.</h4>
            <p>다른 키워드로 검색해 보세요.</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default SearchPage;
