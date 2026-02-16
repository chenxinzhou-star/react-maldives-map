import React, { useState } from 'react';
import './MaldivesMap.css';

const atolls = [
  { id: 'HN', name: 'Haa Alif', name_cn: '哈阿里夫', resorts: 3 },
  { id: 'HD', name: 'Haa Dhaalu', name_cn: '哈达卢', resorts: 4 },
  { id: 'SH', name: 'Shaviyani', name_cn: '沙维亚尼', resorts: 2 },
  { id: 'N', name: 'Noonu', name_cn: '诺努', resorts: 5 },
  { id: 'R', name: 'Raa', name_cn: '拉', resorts: 6 },
  { id: 'B', name: 'Baa', name_cn: '巴', resorts: 12, unesco: true },
  { id: 'L', name: 'Lhaviyani', name_cn: '拉维亚尼', resorts: 7 },
  { id: 'K', name: 'Kaafu', name_cn: '卡夫', resorts: 35 },
  { id: 'AA', name: 'Alif Alif', name_cn: '阿里夫阿里夫', resorts: 8 },
  { id: 'AD', name: 'Alif Dhaalu', name_cn: '阿里夫达卢', resorts: 10 },
  { id: 'V', name: 'Vaavu', name_cn: '瓦武', resorts: 3 },
  { id: 'M', name: 'Meemu', name_cn: '梅穆', resorts: 4 },
  { id: 'F', name: 'Faafu', name_cn: '法夫', resorts: 2 },
  { id: 'D', name: 'Dhaalu', name_cn: '达卢', resorts: 8 },
  { id: 'T', name: 'Thaa', name_cn: '塔', resorts: 3 },
  { id: 'LH', name: 'Laamu', name_cn: '拉穆', resorts: 6 },
  { id: 'G', name: 'Gaafu Alif', name_cn: '加夫阿里夫', resorts: 9 },
  { id: 'GD', name: 'Gaafu Dhaalu', name_cn: '加夫达卢', resorts: 7 },
  { id: 'Gn', name: 'Gnaviyani', name_cn: '加纳维亚尼', resorts: 2 },
  { id: 'S', name: 'Seenu', name_cn: '锡努', resorts: 5 }
];

const MaldivesMap = ({ 
  onAtollClick, 
  selectedAtoll, 
  language = 'en',
  showResortCount = true 
}) => {
  const [hoveredAtoll, setHoveredAtoll] = useState(null);

  const handleClick = (atoll) => {
    if (onAtollClick) {
      onAtollClick(atoll);
    }
  };

  return (
    <div className="maldives-map-container">
      <h2 className="map-title">
        {language === 'zh' ? '马尔代夫环礁地图' : 'Maldives Atoll Map'}
      </h2>
      
      <div className="atolls-grid">
        {atolls.map((atoll) => (
          <div
            key={atoll.id}
            className={`atoll-card ${selectedAtoll === atoll.id ? 'selected' : ''} ${atoll.unesco ? 'unesco' : ''}`}
            onClick={() => handleClick(atoll)}
            onMouseEnter={() => setHoveredAtoll(atoll.id)}
            onMouseLeave={() => setHoveredAtoll(null)}
          >
            <div className="atoll-id">{atoll.id}</div>
            <div className="atoll-name">
              {language === 'zh' ? atoll.name_cn : atoll.name}
            </div>
            {showResortCount && (
              <div className="resort-count">
                {atoll.resorts} {language === 'zh' ? '个度假村' : 'resorts'}
              </div>
            )}
            {atoll.unesco && (
              <div className="unesco-badge">UNESCO</div>
            )}
          </div>
        ))}
      </div>

      {hoveredAtoll && (
        <div className="atoll-tooltip">
          {language === 'zh' 
            ? '点击查看详情' 
            : 'Click for details'}
        </div>
      )}

      <div className="map-footer">
        <a href="https://yein.cn" target="_blank" rel="noopener">
          {language === 'zh' ? '更多马尔代夫信息 →' : 'More Maldives info →'}
        </a>
      </div>
    </div>
  );
};

export default MaldivesMap;
