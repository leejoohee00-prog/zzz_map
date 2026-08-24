import type { GeocodingResult } from '@/types/weather'

// Open-Meteo's geocoding search only matches romanized text, so Korean-script
// queries (e.g. "서울") return no results even though that's a valid city.
// This local list covers common Korean cities for Korean-script search.
const KOREAN_CITIES: Omit<GeocodingResult, 'id'>[] = [
  { name: '서울', country: '대한민국', admin1: '서울특별시', latitude: 37.5665, longitude: 126.978 },
  { name: '부산', country: '대한민국', admin1: '부산광역시', latitude: 35.1796, longitude: 129.0756 },
  { name: '대구', country: '대한민국', admin1: '대구광역시', latitude: 35.8714, longitude: 128.6014 },
  { name: '인천', country: '대한민국', admin1: '인천광역시', latitude: 37.4563, longitude: 126.7052 },
  { name: '광주', country: '대한민국', admin1: '광주광역시', latitude: 35.1595, longitude: 126.8526 },
  { name: '대전', country: '대한민국', admin1: '대전광역시', latitude: 36.3504, longitude: 127.3845 },
  { name: '울산', country: '대한민국', admin1: '울산광역시', latitude: 35.5384, longitude: 129.3114 },
  { name: '세종', country: '대한민국', admin1: '세종특별자치시', latitude: 36.4801, longitude: 127.289 },
  { name: '수원', country: '대한민국', admin1: '경기도', latitude: 37.2636, longitude: 127.0286 },
  { name: '성남', country: '대한민국', admin1: '경기도', latitude: 37.4201, longitude: 127.1262 },
  { name: '고양', country: '대한민국', admin1: '경기도', latitude: 37.6584, longitude: 126.832 },
  { name: '용인', country: '대한민국', admin1: '경기도', latitude: 37.2411, longitude: 127.1776 },
  { name: '부천', country: '대한민국', admin1: '경기도', latitude: 37.5035, longitude: 126.766 },
  { name: '안산', country: '대한민국', admin1: '경기도', latitude: 37.3219, longitude: 126.8309 },
  { name: '안양', country: '대한민국', admin1: '경기도', latitude: 37.3943, longitude: 126.9568 },
  { name: '남양주', country: '대한민국', admin1: '경기도', latitude: 37.636, longitude: 127.2165 },
  { name: '화성', country: '대한민국', admin1: '경기도', latitude: 37.1996, longitude: 126.831 },
  { name: '평택', country: '대한민국', admin1: '경기도', latitude: 36.9921, longitude: 127.1129 },
  { name: '의정부', country: '대한민국', admin1: '경기도', latitude: 37.7381, longitude: 127.0338 },
  { name: '시흥', country: '대한민국', admin1: '경기도', latitude: 37.38, longitude: 126.803 },
  { name: '파주', country: '대한민국', admin1: '경기도', latitude: 37.7599, longitude: 126.7802 },
  { name: '김포', country: '대한민국', admin1: '경기도', latitude: 37.6152, longitude: 126.7156 },
  { name: '광명', country: '대한민국', admin1: '경기도', latitude: 37.4787, longitude: 126.8646 },
  { name: '군포', country: '대한민국', admin1: '경기도', latitude: 37.3617, longitude: 126.9352 },
  { name: '하남', country: '대한민국', admin1: '경기도', latitude: 37.5392, longitude: 127.2148 },
  { name: '오산', country: '대한민국', admin1: '경기도', latitude: 37.1499, longitude: 127.0772 },
  { name: '이천', country: '대한민국', admin1: '경기도', latitude: 37.2723, longitude: 127.4348 },
  { name: '여주', country: '대한민국', admin1: '경기도', latitude: 37.2983, longitude: 127.6373 },
  { name: '동두천', country: '대한민국', admin1: '경기도', latitude: 37.9034, longitude: 127.0606 },
  { name: '양주', country: '대한민국', admin1: '경기도', latitude: 37.7853, longitude: 127.0456 },
  { name: '춘천', country: '대한민국', admin1: '강원도', latitude: 37.8813, longitude: 127.7298 },
  { name: '원주', country: '대한민국', admin1: '강원도', latitude: 37.3422, longitude: 127.9202 },
  { name: '강릉', country: '대한민국', admin1: '강원도', latitude: 37.7519, longitude: 128.8761 },
  { name: '속초', country: '대한민국', admin1: '강원도', latitude: 38.207, longitude: 128.5918 },
  { name: '청주', country: '대한민국', admin1: '충청북도', latitude: 36.6424, longitude: 127.489 },
  { name: '충주', country: '대한민국', admin1: '충청북도', latitude: 36.991, longitude: 127.9259 },
  { name: '천안', country: '대한민국', admin1: '충청남도', latitude: 36.8151, longitude: 127.1139 },
  { name: '공주', country: '대한민국', admin1: '충청남도', latitude: 36.4465, longitude: 127.1189 },
  { name: '아산', country: '대한민국', admin1: '충청남도', latitude: 36.7898, longitude: 127.0018 },
  { name: '서산', country: '대한민국', admin1: '충청남도', latitude: 36.7848, longitude: 126.4503 },
  { name: '전주', country: '대한민국', admin1: '전라북도', latitude: 35.8242, longitude: 127.148 },
  { name: '군산', country: '대한민국', admin1: '전라북도', latitude: 35.9678, longitude: 126.7368 },
  { name: '익산', country: '대한민국', admin1: '전라북도', latitude: 35.9483, longitude: 126.9576 },
  { name: '목포', country: '대한민국', admin1: '전라남도', latitude: 34.8118, longitude: 126.3922 },
  { name: '여수', country: '대한민국', admin1: '전라남도', latitude: 34.7604, longitude: 127.6622 },
  { name: '순천', country: '대한민국', admin1: '전라남도', latitude: 34.9506, longitude: 127.4872 },
  { name: '나주', country: '대한민국', admin1: '전라남도', latitude: 35.0161, longitude: 126.711 },
  { name: '포항', country: '대한민국', admin1: '경상북도', latitude: 36.019, longitude: 129.3435 },
  { name: '경주', country: '대한민국', admin1: '경상북도', latitude: 35.8562, longitude: 129.2247 },
  { name: '구미', country: '대한민국', admin1: '경상북도', latitude: 36.1195, longitude: 128.3446 },
  { name: '안동', country: '대한민국', admin1: '경상북도', latitude: 36.5684, longitude: 128.7294 },
  { name: '김천', country: '대한민국', admin1: '경상북도', latitude: 36.1398, longitude: 128.1136 },
  { name: '상주', country: '대한민국', admin1: '경상북도', latitude: 36.4109, longitude: 128.159 },
  { name: '창원', country: '대한민국', admin1: '경상남도', latitude: 35.228, longitude: 128.6811 },
  { name: '진주', country: '대한민국', admin1: '경상남도', latitude: 35.18, longitude: 128.1076 },
  { name: '김해', country: '대한민국', admin1: '경상남도', latitude: 35.2285, longitude: 128.8894 },
  { name: '거제', country: '대한민국', admin1: '경상남도', latitude: 34.8806, longitude: 128.6212 },
  { name: '양산', country: '대한민국', admin1: '경상남도', latitude: 35.335, longitude: 129.0374 },
  { name: '통영', country: '대한민국', admin1: '경상남도', latitude: 34.8544, longitude: 128.4331 },
  { name: '밀양', country: '대한민국', admin1: '경상남도', latitude: 35.5037, longitude: 128.7469 },
  { name: '제주', country: '대한민국', admin1: '제주특별자치도', latitude: 33.4996, longitude: 126.5312 },
  { name: '서귀포', country: '대한민국', admin1: '제주특별자치도', latitude: 33.254, longitude: 126.5601 },
]

export function searchKoreanCities(query: string): GeocodingResult[] {
  const q = query.trim()
  if (!q) return []
  return KOREAN_CITIES.filter((city) => city.name.includes(q)).map((city, i) => ({
    ...city,
    id: -(i + 1), // negative ids to avoid clashing with Open-Meteo's numeric ids
  }))
}
