"use client";

import { publicPartnerApi, Partner } from "@/lib/api/partner";
import { useEffect, useState } from "react";
import Image from "next/image";
import Button from "@/components/ui/Button";
import { PageHeader } from "@/components/ui/Card";

// 주요 고객사 전체 데이터수
const INITIAL_CLIENT_COUNT = 20;

export default function BusinessPartners() {
  const [partners, setPartners] = useState<Partner[]>([]);
  const [isExpanded, setIsExpanded] = useState<boolean>(false); // 고객사 더보기 펼침 상태

  useEffect(() => {
    publicPartnerApi.list().then(setPartners);
  }, []);

  // 1. 카테고리별 데이터 분리
  const clientList = partners.filter((p) => p.category === "CLIENT");
  const partnerList = partners.filter((p) => p.category === "PARTNER");

  // 더보기 상태에 따른 표시 목록 제어
  const visibleClients = isExpanded
    ? clientList
    : clientList.slice(0, INITIAL_CLIENT_COUNT);

  return (
    <section id="page-biz-partners" className="py-12 px-4 sm:px-6 sm:py-16 lg:px-8 max-w-7xl mx-auto">
      {/* 서브 네비게이션 경로 */}
      <PageHeader
        title="고객사 및 협력사"
      />

      {/* 주요 고객사 */}
      <div className="mb-16 mt-4">
        <h3 className="text-xl font-bold text-gray-900 mb-6 flex items-center gap-2">
          <i className="fa-solid fa-building text-igo-blue"></i>
          주요 고객사
        </h3>
        
        <div id="clients-grid" className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-4">
          {visibleClients.map((client) => (
            <div
              key={client.partnerId}
              className="bg-white p-4 h-20 rounded-xl border border-gray-200 shadow-sm flex items-center justify-center font-bold text-xs text-gray-600 transition-all hover:shadow-md hover:border-gray-300"
            >
              {client.logoPath && (
                <Image 
                  src={client.logoPath} 
                  alt="고객사 로고" 
                  width={120} 
                  height={50} 
                  unoptimized={true}
                  className="object-contain max-h-full"
                />
              )}
            </div>
          ))}
        </div>

        {/* 고객사 더보기 / 접기 버튼 */}
        {clientList.length > INITIAL_CLIENT_COUNT && (
          <div className="text-center mt-6">
            <Button variant="plus" className="font-semibold shadow-sm" size="xm" onClick={() => setIsExpanded((prev) => !prev)}>
              {isExpanded ? "고객사 접기 −" : "고객사 더보기 +"}
            </Button>
          </div>
        )}
      </div>

      {/* 협력사 */}
      <div>
        <h3 className="text-xl font-bold text-gray-900 mb-6 flex items-center gap-2">
          <i className="fa-solid fa-handshake text-indigo-600"></i>
          협력사
        </h3>
        
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-4">
          {partnerList.map((partner) => (
            <div
              key={partner.partnerId}
              className="bg-white p-4 h-20 rounded-xl border border-gray-200 shadow-sm flex items-center justify-center font-bold text-xs text-gray-600 transition-all hover:shadow-md hover:border-gray-300"
            >
              {partner.logoPath && (
                <Image 
                  src={partner.logoPath} 
                  alt="협력사 로고" 
                  width={120} 
                  height={50} 
                  className="object-contain max-h-full"
                />
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}