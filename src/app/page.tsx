"use client";

import { useState, useEffect } from "react";
import { Search, Filter, Heart, Star, Info, ExternalLink } from "lucide-react";
import { assistiveDevices, disabilityTypes, priceRanges, AssistiveDevice } from "@/data/assistiveDevices";

export default function Home() {
  const [selectedDisability, setSelectedDisability] = useState<string>("");
  const [searchTerm, setSearchTerm] = useState<string>("");
  const [priceRange, setPriceRange] = useState<string>("");
  const [selectedDevice, setSelectedDevice] = useState<AssistiveDevice | null>(null);

  // Handle keyboard navigation for modal
  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (selectedDevice && event.key === 'Escape') {
        setSelectedDevice(null);
      }
    };

    if (selectedDevice) {
      document.addEventListener('keydown', handleKeyDown);
      // Focus trap: focus the modal when it opens
      const modalElement = document.querySelector('[role="dialog"]') as HTMLElement;
      if (modalElement) {
        modalElement.focus();
      }
    }

    return () => {
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, [selectedDevice]);

  const filteredDevices = assistiveDevices.filter(device => {
    const matchesDisability = !selectedDisability || device.category === selectedDisability;
    const matchesSearch = !searchTerm ||
      device.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      device.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
      device.features.some(feature => feature.toLowerCase().includes(searchTerm.toLowerCase()));
    const matchesPrice = !priceRange || device.priceRange === priceRange;
    return matchesDisability && matchesSearch && matchesPrice;
  });

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100">
      {/* Header */}
      <header className="bg-white shadow-sm border-b" role="banner">
        <div className="max-w-6xl mx-auto px-4 py-6">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">
            장애학생 보조공학기기 추천 시스템
          </h1>
          <p className="text-gray-600">
            학생의 장애 유형에 맞는 최적의 보조공학기기를 찾아보세요
          </p>
        </div>
      </header>

      <main className="max-w-6xl mx-auto px-4 py-8" role="main">
        {/* Search and Filter Section */}
        <section className="bg-white rounded-lg shadow-md p-6 mb-8" aria-labelledby="search-section">
          <h2 id="search-section" className="text-xl font-semibold mb-4 flex items-center">
            <Filter className="mr-2" size={20} aria-hidden="true" />
            검색 및 필터
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {/* Search Input */}
            <div className="relative">
              <label htmlFor="search-input" className="sr-only">
                보조공학기기 검색
              </label>
              <Search className="absolute left-3 top-3 text-gray-400" size={20} aria-hidden="true" />
              <input
                id="search-input"
                type="text"
                placeholder="기기명 또는 기능으로 검색..."
                className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                aria-describedby="search-help"
              />
              <div id="search-help" className="sr-only">
                기기명이나 기능을 입력하여 보조공학기기를 검색할 수 있습니다.
              </div>
            </div>

            {/* Disability Type Filter */}
            <div>
              <label htmlFor="disability-filter" className="sr-only">
                장애 유형으로 필터링
              </label>
              <select
                id="disability-filter"
                className="px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                value={selectedDisability}
                onChange={(e) => setSelectedDisability(e.target.value)}
                aria-describedby="disability-help"
              >
                <option value="">모든 장애 유형</option>
                {disabilityTypes.map(type => (
                  <option key={type.id} value={type.id}>{type.name}</option>
                ))}
              </select>
              <div id="disability-help" className="sr-only">
                특정 장애 유형에 맞는 기기만 보려면 장애 유형을 선택하세요.
              </div>
            </div>

            {/* Price Range Filter */}
            <div>
              <label htmlFor="price-filter" className="sr-only">
                가격대로 필터링
              </label>
              <select
                id="price-filter"
                className="px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                value={priceRange}
                onChange={(e) => setPriceRange(e.target.value)}
                aria-describedby="price-help"
              >
                <option value="">모든 가격대</option>
                {priceRanges.map(range => (
                  <option key={range.id} value={range.id}>{range.name}</option>
                ))}
              </select>
              <div id="price-help" className="sr-only">
                특정 가격대의 기기만 보려면 가격 범위를 선택하세요.
              </div>
            </div>
          </div>
        </section>

        {/* Disability Types Info */}
        <section className="bg-white rounded-lg shadow-md p-6 mb-8" aria-labelledby="disability-types-section">
          <h2 id="disability-types-section" className="text-xl font-semibold mb-4 flex items-center">
            <Info className="mr-2" size={20} aria-hidden="true" />
            장애 유형별 정보
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {disabilityTypes.map(type => (
              <button
                key={type.id}
                className={`p-4 rounded-lg border-2 cursor-pointer transition-all text-left w-full ${
                  selectedDisability === type.id
                    ? 'border-blue-500 bg-blue-50'
                    : 'border-gray-200 hover:border-blue-300 focus:border-blue-500 focus:bg-blue-50'
                }`}
                onClick={() => setSelectedDisability(selectedDisability === type.id ? '' : type.id)}
                aria-pressed={selectedDisability === type.id}
                aria-describedby={`${type.id}-description`}
              >
                <div className="flex items-center mb-2">
                  <span className="text-2xl mr-2" aria-hidden="true">{type.icon}</span>
                  <h3 className="font-semibold text-gray-900">{type.name}</h3>
                </div>
                <p id={`${type.id}-description`} className="text-sm text-gray-600">{type.description}</p>
                <p className="text-xs text-blue-600 mt-2">
                  {assistiveDevices.filter(d => d.category === type.id).length}개 기기 이용 가능
                </p>
              </button>
            ))}
          </div>
        </section>

        {/* Results */}
        <section className="bg-white rounded-lg shadow-md p-6" aria-labelledby="results-section">
          <h2 id="results-section" className="text-xl font-semibold mb-4">
            추천 보조공학기기 ({filteredDevices.length}개)
          </h2>

          {filteredDevices.length === 0 ? (
            <div className="text-center py-8 text-gray-500">
              검색 조건에 맞는 기기가 없습니다.
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6" role="list">
              {filteredDevices.map(device => (
                <article key={device.id} className="border border-gray-200 rounded-lg p-4 hover:shadow-lg transition-shadow bg-white" role="listitem">
                  <div className="flex justify-between items-start mb-3">
                    <h3 className="font-semibold text-lg text-gray-900 line-clamp-2">{device.name}</h3>
                    <button
                      className="text-gray-400 hover:text-red-500 transition-colors focus:ring-2 focus:ring-blue-500 rounded"
                      aria-label={`${device.name} 관심 목록에 추가`}
                    >
                      <Heart size={20} aria-hidden="true" />
                    </button>
                  </div>

                  <div className="flex items-center justify-between mb-3">
                    <div className="flex items-center">
                      <Star className="text-yellow-400 fill-current" size={16} aria-hidden="true" />
                      <span className="ml-1 text-sm text-gray-600">
                        <span className="sr-only">평점 </span>
                        {device.rating}
                        <span className="sr-only"> 점</span>
                      </span>
                    </div>
                    <span className="text-sm font-medium text-green-600 bg-green-50 px-2 py-1 rounded">
                      <span className="sr-only">가격: </span>
                      {device.price}
                    </span>
                  </div>

                  <div className="mb-3">
                    <span className={`inline-block px-2 py-1 text-xs rounded-full ${
                      disabilityTypes.find(t => t.id === device.category)?.color === 'blue' ? 'bg-blue-100 text-blue-800' :
                      disabilityTypes.find(t => t.id === device.category)?.color === 'green' ? 'bg-green-100 text-green-800' :
                      disabilityTypes.find(t => t.id === device.category)?.color === 'purple' ? 'bg-purple-100 text-purple-800' :
                      disabilityTypes.find(t => t.id === device.category)?.color === 'orange' ? 'bg-orange-100 text-orange-800' :
                      disabilityTypes.find(t => t.id === device.category)?.color === 'red' ? 'bg-red-100 text-red-800' :
                      'bg-indigo-100 text-indigo-800'
                    }`}>
                      {disabilityTypes.find(t => t.id === device.category)?.name}
                    </span>
                  </div>

                  <p className="text-gray-600 text-sm mb-3 line-clamp-3">{device.description}</p>

                  <div className="mb-4">
                    <h4 className="text-sm font-medium text-gray-900 mb-2">주요 기능:</h4>
                    <ul className="text-xs text-gray-600 space-y-1">
                      {device.features.slice(0, 3).map((feature, index) => (
                        <li key={index} className="flex items-center">
                          <div className="w-1 h-1 bg-blue-500 rounded-full mr-2"></div>
                          {feature}
                        </li>
                      ))}
                      {device.features.length > 3 && (
                        <li className="text-blue-600 text-xs">+{device.features.length - 3}개 더</li>
                      )}
                    </ul>
                  </div>

                  <div className="space-y-2">
                    <button
                      onClick={() => setSelectedDevice(device)}
                      className="w-full bg-blue-600 text-white py-2 px-4 rounded-lg hover:bg-blue-700 focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 transition-colors"
                      aria-describedby={`device-${device.id}-description`}
                    >
                      자세히 보기
                    </button>
                    {device.manufacturer && (
                      <p className="text-xs text-gray-500 text-center">
                        <span className="sr-only">제조사: </span>
                        {device.manufacturer}
                      </p>
                    )}
                  </div>
                </div>
              ))}
            </div>
          )}
        </section>
      </main>

      {/* Device Detail Modal */}
      {selectedDevice && (
        <div
          className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50"
          role="dialog"
          aria-modal="true"
          aria-labelledby="modal-title"
          onClick={() => setSelectedDevice(null)}
        >
          <div
            className="bg-white rounded-lg max-w-2xl w-full max-h-[90vh] overflow-y-auto"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="p-6">
              <div className="flex justify-between items-start mb-4">
                <h2 id="modal-title" className="text-2xl font-bold text-gray-900">{selectedDevice.name}</h2>
                <button
                  onClick={() => setSelectedDevice(null)}
                  className="text-gray-400 hover:text-gray-600 focus:ring-2 focus:ring-blue-500 rounded p-1"
                  aria-label="모달 닫기"
                >
                  <span aria-hidden="true">×</span>
                </button>
              </div>

              <div className="flex items-center space-x-4 mb-4">
                <div className="flex items-center">
                  <Star className="text-yellow-400 fill-current" size={20} />
                  <span className="ml-1 font-medium">{selectedDevice.rating}</span>
                </div>
                <span className="text-lg font-semibold text-green-600">
                  {selectedDevice.price}
                </span>
                <span className={`px-3 py-1 text-sm rounded-full ${
                  disabilityTypes.find(t => t.id === selectedDevice.category)?.color === 'blue' ? 'bg-blue-100 text-blue-800' :
                  disabilityTypes.find(t => t.id === selectedDevice.category)?.color === 'green' ? 'bg-green-100 text-green-800' :
                  disabilityTypes.find(t => t.id === selectedDevice.category)?.color === 'purple' ? 'bg-purple-100 text-purple-800' :
                  disabilityTypes.find(t => t.id === selectedDevice.category)?.color === 'orange' ? 'bg-orange-100 text-orange-800' :
                  disabilityTypes.find(t => t.id === selectedDevice.category)?.color === 'red' ? 'bg-red-100 text-red-800' :
                  'bg-indigo-100 text-indigo-800'
                }`}>
                  {disabilityTypes.find(t => t.id === selectedDevice.category)?.name}
                </span>
              </div>

              <div className="space-y-6">
                <div>
                  <h3 className="text-lg font-semibold mb-2">상세 설명</h3>
                  <p className="text-gray-600">{selectedDevice.detailedDescription}</p>
                </div>

                <div>
                  <h3 className="text-lg font-semibold mb-2">주요 기능</h3>
                  <ul className="space-y-2">
                    {selectedDevice.features.map((feature, index) => (
                      <li key={index} className="flex items-center text-gray-600">
                        <div className="w-2 h-2 bg-blue-500 rounded-full mr-3"></div>
                        {feature}
                      </li>
                    ))}
                  </ul>
                </div>

                <div>
                  <h3 className="text-lg font-semibold mb-2">주요 혜택</h3>
                  <ul className="space-y-2">
                    {selectedDevice.benefits.map((benefit, index) => (
                      <li key={index} className="flex items-center text-gray-600">
                        <div className="w-2 h-2 bg-green-500 rounded-full mr-3"></div>
                        {benefit}
                      </li>
                    ))}
                  </ul>
                </div>

                <div>
                  <h3 className="text-lg font-semibold mb-2">대상 사용자</h3>
                  <div className="flex flex-wrap gap-2">
                    {selectedDevice.targetUsers.map((user, index) => (
                      <span key={index} className="bg-gray-100 text-gray-700 px-3 py-1 rounded-full text-sm">
                        {user}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <h3 className="text-lg font-semibold mb-2">설치 방법</h3>
                    <p className="text-gray-600 text-sm">{selectedDevice.installation}</p>
                  </div>
                  <div>
                    <h3 className="text-lg font-semibold mb-2">지원</h3>
                    <p className="text-gray-600 text-sm">{selectedDevice.support}</p>
                  </div>
                </div>

                {selectedDevice.manufacturer && (
                  <div>
                    <h3 className="text-lg font-semibold mb-2">제조사 정보</h3>
                    <p className="text-gray-600">{selectedDevice.manufacturer}</p>
                    {selectedDevice.website && (
                      <a
                        href={selectedDevice.website}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center text-blue-600 hover:text-blue-800 mt-1"
                      >
                        웹사이트 방문 <ExternalLink size={16} className="ml-1" />
                      </a>
                    )}
                  </div>
                )}
              </div>

              <div className="mt-8 flex space-x-4">
                <button
                  onClick={() => setSelectedDevice(null)}
                  className="flex-1 bg-gray-200 text-gray-800 py-2 px-4 rounded-lg hover:bg-gray-300 transition-colors"
                >
                  닫기
                </button>
                <button className="flex-1 bg-blue-600 text-white py-2 px-4 rounded-lg hover:bg-blue-700 transition-colors">
                  관심 기기 추가
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}