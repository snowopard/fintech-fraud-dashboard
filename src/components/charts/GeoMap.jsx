import React, { useState } from 'react';
import {
  ComposableMap,
  Geographies,
  Geography,
  ZoomableGroup
} from 'react-simple-maps';
import './GeoMap.css';

// Using a simple URL for world map
const geoUrl = "https://raw.githubusercontent.com/deldersveld/topojson/master/world-countries.json";

const GeoMap = () => {
  const [selectedCountry, setSelectedCountry] = useState(null);
  const [tooltipPosition, setTooltipPosition] = useState({ x: 0, y: 0 });
  const [tooltipVisible, setTooltipVisible] = useState(false);

  // Mock data for country risk levels
  const countryRiskData = {
    USA: { risk: 'high', count: 1250, color: '#ef4444', name: 'United States' },
    GBR: { risk: 'medium', count: 850, color: '#f59e0b', name: 'United Kingdom' },
    DEU: { risk: 'low', count: 450, color: '#10b981', name: 'Germany' },
    FRA: { risk: 'medium', count: 600, color: '#f59e0b', name: 'France' },
    JPN: { risk: 'low', count: 300, color: '#10b981', name: 'Japan' },
    CAN: { risk: 'medium', count: 550, color: '#f59e0b', name: 'Canada' },
    AUS: { risk: 'low', count: 350, color: '#10b981', name: 'Australia' },
    CHN: { risk: 'high', count: 950, color: '#ef4444', name: 'China' },
    IND: { risk: 'medium', count: 700, color: '#f59e0b', name: 'India' },
    BRA: { risk: 'low', count: 400, color: '#10b981', name: 'Brazil' }
  };

  const getCountryColor = (id) => {
    const data = countryRiskData[id];
    if (data) {
      return data.color;
    }
    return 'var(--gray-200)';
  };

  const handleMouseEnter = (event, geo) => {
    const countryCode = geo.properties.iso_a2;
    const countryName = geo.properties.name;
    
    if (countryRiskData[countryCode]) {
      setSelectedCountry({
        id: countryCode,
        name: countryName,
        ...countryRiskData[countryCode]
      });
      
      setTooltipPosition({
        x: event.clientX,
        y: event.clientY
      });
      setTooltipVisible(true);
    }
  };

  const handleMouseLeave = () => {
    setTooltipVisible(false);
    setSelectedCountry(null);
  };

  const handleMouseMove = (event) => {
    if (selectedCountry) {
      setTooltipPosition({
        x: event.clientX,
        y: event.clientY
      });
    }
  };

  return (
    <div className="geo-map" onMouseMove={handleMouseMove}>
      <div className="map-container">
        <ComposableMap
          projection="geoMercator"
          projectionConfig={{
            scale: 100,
            center: [0, 20]
          }}
          style={{ width: '100%', height: '100%' }}
        >
          <ZoomableGroup center={[0, 20]} zoom={1}>
            <Geographies geography={geoUrl}>
              {({ geographies }) =>
                geographies.map((geo) => {
                  const countryCode = geo.properties.iso_a2;
                  return (
                    <Geography
                      key={geo.rsmKey}
                      geography={geo}
                      fill={getCountryColor(countryCode)}
                      stroke="#FFFFFF"
                      strokeWidth={0.5}
                      style={{
                        default: {
                          outline: 'none',
                          cursor: countryRiskData[countryCode] ? 'pointer' : 'default'
                        },
                        hover: {
                          fill: countryRiskData[countryCode] 
                            ? `${getCountryColor(countryCode)}CC` 
                            : 'var(--gray-300)',
                          outline: 'none'
                        },
                        pressed: {
                          fill: '#E42',
                          outline: 'none'
                        }
                      }}
                      onMouseEnter={(event) => handleMouseEnter(event, geo)}
                      onMouseLeave={handleMouseLeave}
                    />
                  );
                })
              }
            </Geographies>
          </ZoomableGroup>
        </ComposableMap>
      </div>

      {tooltipVisible && selectedCountry && (
        <div 
          className="map-tooltip"
          style={{
            left: `${tooltipPosition.x + 10}px`,
            top: `${tooltipPosition.y + 10}px`
          }}
        >
          <div className="tooltip-header">
            <strong>{selectedCountry.name}</strong>
          </div>
          <div className="tooltip-content">
            <div className="tooltip-item">
              <span className="tooltip-label">Risk Level:</span>
              <span className={`tooltip-value risk-${selectedCountry.risk}`}>
                {selectedCountry.risk.toUpperCase()}
              </span>
            </div>
            <div className="tooltip-item">
              <span className="tooltip-label">Transactions:</span>
              <span className="tooltip-value">
                {selectedCountry.count.toLocaleString()}
              </span>
            </div>
          </div>
        </div>
      )}

      <div className="map-legend">
        <div className="legend-title">Risk Levels</div>
        <div className="legend-items">
          <div className="legend-item">
            <div className="legend-color high"></div>
            <span>High Risk</span>
          </div>
          <div className="legend-item">
            <div className="legend-color medium"></div>
            <span>Medium Risk</span>
          </div>
          <div className="legend-item">
            <div className="legend-color low"></div>
            <span>Low Risk</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default GeoMap;