"use client";

import { useEffect, useCallback } from "react";
import Script from "next/script";

declare global {
  interface Window {
    kakao: any;
  }
}

export default function KakaoMap() {
  const initMap = useCallback(() => {
    if (!window.kakao || !window.kakao.maps) return;
    window.kakao.maps.load(() => {
      const container = document.getElementById("map");
      if (!container) return;
      const locPosition = new window.kakao.maps.LatLng(37.536257, 126.89499);
      const options = {
        center: locPosition,
        level: 4,
      };

      const mapInstance = new window.kakao.maps.Map(container, options);
      const marker = new window.kakao.maps.Marker({
        position: locPosition,
      });
      marker.setMap(mapInstance);
    });
  }, []);
  // 이미 스크립트가 로드되어 있는 경우(페이지 이동 시) 대응
  useEffect(() => {
    if (window.kakao && window.kakao.maps) {
      initMap();
    }
  }, [initMap]);

  return (
    <>
      <Script
        type="text/javascript"
        src="https://dapi.kakao.com/v2/maps/sdk.js?appkey=d11420107e73916ff98f033cf648ad18&autoload=false"
        onLoad={initMap}
      />
      <div id="map" className="w-full h-full" />
    </>
  );
}