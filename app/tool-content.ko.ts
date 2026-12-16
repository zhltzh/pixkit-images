import type { ToolContent, ToolId } from "./tool-content";

/**
 * Korean translations for tool pages & the home page.
 * Slugs stay identical (URLs are language-neutral); only copy changes.
 * Structure mirrors tool-content.ts 1:1 — keep fields in sync there.
 */

export const toolContentKo: Record<ToolId, ToolContent> = {
  format: {
    slug: "image-format-converter",
    title: "형식 변환",
    metaTitle: "무료 이미지 형식 일괄 변환｜JPG·PNG·WebP·AVIF",
    description: "JPG, JPEG, PNG, WebP, AVIF를 브라우저에서 로컬로 일괄 변환하세요. BMP, ICO, SVG도 가져와서 자주 쓰는 형식으로 변환할 수 있습니다.",
    eyebrow: "로컬 이미지 형식 일괄 변환",
    h1: "JPG·PNG·WebP·AVIF 일괄 변환",
    intro: "여러 이미지를 한 번에 추가해 JPG, PNG, WebP 또는 AVIF로 통일 출력하세요. BMP, ICO, SVG도 가져올 수 있습니다.",
    aboutTitle: "JPG·PNG·WebP·AVIF 이미지를 일괄 변환하는 방법",
    aboutText: "JPG, JPEG, PNG, WebP, AVIF, BMP, ICO, SVG를 추가한 뒤 출력 형식을 하나로 정하고 일괄 처리를 시작하세요. BMP, ICO, SVG는 가져오기 형식으로 취급되어 JPG, PNG, WebP, AVIF 중 하나로 변환됩니다. 투명 배경이 필요하면 PNG 또는 WebP를 선택하세요.",
    steps: [
      { title: "이미지 추가", text: "JPG, JPEG, PNG, WebP, AVIF, BMP, ICO, SVG를 끌어다 놓으세요. 다중 선택과 폴더 선택을 지원합니다." },
      { title: "출력 형식 선택", text: "호환성, 투명 배경, 파일 크기에 따라 JPG, PNG, WebP 또는 AVIF를 고르세요." },
      { title: "변환 후 다운로드", text: "일괄 처리를 시작하고, 완료되면 한 장씩 내려받거나 ZIP으로 묶으세요." },
    ],
    facts: [
      { title: "투명 배경", text: "PNG, WebP, AVIF는 투명 배경을 유지할 수 있습니다. JPG는 투명 채널을 지원하지 않습니다." },
      { title: "브라우저 호환성", text: "WebP의 범용성이 좋습니다. AVIF 내보내기 가능 여부는 현재 브라우저에 따라 다릅니다." },
      { title: "원본 보호", text: "형식 변환은 새 파일을 생성하며 원본 이미지를 덮어쓰거나 수정하지 않습니다." },
      { title: "가져오기와 출력", text: "BMP, ICO, SVG는 가져와서 변환할 수 있고, 주요 출력 형식은 JPG, PNG, WebP, AVIF입니다." },
    ],
    related: ["compress", "resize", "crop"],
    faq: [
      { question: "변환하면 원본 이미지가 바뀌나요?", answer: "아니요. Pixkit(image.aixuno.com)은 새 결과 파일을 생성하고 원본 이미지는 그대로 유지됩니다." },
      { question: "어떤 형식이 투명 배경을 유지하나요?", answer: "PNG, WebP, AVIF는 투명 배경을 지원합니다. JPG로 변환할 때는 투명 영역에 배경색이 채워집니다." },
      { question: "브라우저에서 AVIF를 내보낼 수 없는 이유는요?", answer: "AVIF 인코딩은 브라우저가 제공합니다. 지원하지 않으면 WebP, PNG, JPG를 사용하세요." },
      { question: "BMP, ICO, SVG도 원본 형식 그대로 출력되나요?", answer: "현재는 가져오기 형식으로만 취급합니다. 처리 후에는 JPG, PNG, WebP, AVIF 중 하나로 출력하세요." },
    ],
  },
  compress: {
    slug: "batch-image-compressor",
    title: "일괄 압축",
    metaTitle: "무료 이미지 일괄 압축｜JPG·PNG·WebP 로컬 압축",
    description: "업로드 없이 브라우저에서 JPG, PNG, WebP, AVIF를 일괄 압축하세요. 원본 형식 유지 또는 더 작은 WebP·AVIF로 변환할 수 있습니다.",
    eyebrow: "브라우저 로컬 이미지 압축",
    h1: "이미지 일괄 압축으로 용량 줄이기",
    intro: "출력 형식과 품질을 통일해서 설정하고, 선명도와 파일 크기의 균형을 찾으세요.",
    aboutTitle: "이미지를 일괄 압축하면서 선명도를 지키는 방법",
    aboutText: "이미지를 추가한 뒤 원본 형식 유지 또는 WebP, AVIF, JPG, PNG 출력을 선택하고 품질 값을 조정하세요. 사진에는 보통 WebP나 JPG가, 투명 소재에는 PNG나 WebP가 어울립니다. 품질은 75%–85%에서 시작하는 것을 권장합니다.",
    steps: [
      { title: "이미지 가져오기", text: "JPG, PNG, WebP, AVIF 이미지를 한 번에 여러 장 선택하세요." },
      { title: "형식과 품질 선택", text: "원본 형식을 유지하거나 WebP, AVIF, JPG, PNG를 고르고, 품질은 82% 정도부터 조정하세요." },
      { title: "압축 후 다운로드", text: "일괄 압축 결과를 생성한 뒤 한 장씩 내려받거나 ZIP으로 저장하세요." },
    ],
    facts: [
      { title: "품질과 용량", text: "품질 값을 낮추면 대개 파일이 작아지지만, 너무 낮으면 흐림이나 색띠가 생길 수 있습니다." },
      { title: "사진 형식", text: "사진은 WebP나 JPG가 용량 절감 효과가 더 큽니다." },
      { title: "PNG 압축", text: "PNG는 원본 형식 유지 시 품질 슬라이더의 영향이 제한적입니다. 용량을 크게 줄이려면 투명 배경을 지원하는 WebP를 선택하세요." },
    ],
    related: ["format", "resize", "brand"],
    faq: [
      { question: "압축할 때 이미지가 서버로 올라가나요?", answer: "아니요. 디코딩, 압축, 생성이 모두 현재 브라우저에서 이루어집니다." },
      { question: "품질 값이 높을수록 좋나요?", answer: "값이 높을수록 디테일이 더 남지만 파일도 커집니다. 웹 이미지는 선명도와 용량의 균형이 중요합니다." },
      { question: "PNG 압축 효과가 왜 적은가요?", answer: "PNG는 투명 이미지와 그래픽 소재에 적합합니다. 사진은 WebP나 JPG가 더 작아집니다." },
    ],
  },
  resize: {
    slug: "batch-image-resizer",
    title: "크기 조정",
    metaTitle: "이미지 크기 일괄 조정｜JPG·PNG·WebP 등비 축소",
    description: "브라우저 로컬에서 이미지 너비와 크기를 일괄 조정하세요. 최대 너비 하나만 설정하면 전부 등비율로 축소되고, 원본 수정 없이 ZIP로 받을 수 있습니다.",
    eyebrow: "이미지 크기 일괄 조정",
    h1: "이미지 크기·너비 일괄 조정",
    intro: "여러 이미지에 동일한 최대 너비를 설정하면 원본 비율이 자동으로 유지됩니다.",
    aboutTitle: "이미지를 일괄 리사이즈하면서 비율을 유지하는 방법",
    aboutText: "최대 너비를 통일해서 설정하면 Pixkit이 원본 종횡비에 맞춰 출력 크기를 계산합니다. 기본적으로 큰 이미지만 축소하고, 작은 이미지를 확대해 손상시키지 않습니다.",
    steps: [
      { title: "이미지 여러 장 추가", text: "이미지를 끌어다 놓거나 이미지가 든 폴더를 선택하세요." },
      { title: "최대 너비 설정", text: "목표 너비를 입력하거나 800, 1200, 1600, 1920 픽셀 프리셋을 고르세요." },
      { title: "축소 후 다운로드", text: "원본 비율대로 일괄 축소한 뒤 결과를 한 번에 내려받으세요." },
    ],
    facts: [
      { title: "비율 유지", text: "높이는 원본 종횡비로 자동 계산되어 이미지가 늘어나지 않습니다." },
      { title: "확대 방지", text: "작은 이미지는 기본적으로 확대하지 않아 흐림·계단현상과 무의미한 용량 증가를 막습니다." },
      { title: "웹 활용", text: "콘텐츠 이미지는 보통 1200–1600 픽셀을 쓰며, 실제 페이지 표시 너비에 맞추는 것이 좋습니다." },
    ],
    related: ["compress", "crop", "format"],
    faq: [
      { question: "너비를 바꾸면 이미지가 일그러지나요?", answer: "아니요. 등비율 축소가 켜져 있으면 높이가 원본 종횡비로 자동 계산됩니다." },
      { question: "작은 이미지를 확대할 수 있나요?", answer: "기본적으로 확대하지 않습니다. 확대 시 흐림과 계단현상이 뚜렷해지기 때문입니다." },
      { question: "웹용 이미지 너비는 얼마가 적당한가요?", answer: "일반적인 콘텐츠 이미지는 1200 또는 1600 픽셀이 무난합니다. 페이지 컨테이너와 고해상도 화면 요구에 맞춰 정하세요." },
    ],
  },
  crop: {
    slug: "batch-image-crop-rotate",
    title: "자르기·회전",
    metaTitle: "이미지 일괄 자르기·회전｜비율 통일",
    description: "브라우저에서 이미지 비율을 일괄 자르고, 유지 영역을 고르고, 회전·반전까지 한 번에 처리하세요. 정사각형·가로·세로 비율을 지원합니다.",
    eyebrow: "일괄 자르기와 회전",
    h1: "이미지 일괄 자르기·회전 방향 통일",
    intro: "이미지 비율을 통일하고, 남길 화면 영역을 고르고, 회전·반전까지 일괄 처리하세요.",
    aboutTitle: "이미지를 통일 비율로 일괄 자르는 방법",
    aboutText: "1:1, 4:3, 3:4, 16:9, 9:16 중에서 비율을 고른 뒤 아홉 위치 중 남길 영역을 지정하고, 90·180·270도 회전이나 수평·수직 반전을 통일 적용할 수 있습니다.",
    steps: [
      { title: "이미지 추가", text: "구도나 방향을 통일할 여러 이미지를 선택하세요." },
      { title: "구도·방향 설정", text: "자르기 비율과 유지 영역을 고른 뒤 회전 각도나 반전 방향을 정하세요." },
      { title: "확인 후 처리", text: "구도를 확인한 뒤 일괄 생성하세요. 원본 파일은 그대로 유지됩니다." },
    ],
    facts: [
      { title: "9점 위치 지정", text: "왼쪽 위, 위, 오른쪽 위, 왼쪽, 중앙, 오른쪽, 왼쪽 아래, 아래, 오른쪽 아래 중 남길 영역을 선택할 수 있습니다." },
      { title: "자주 쓰는 비율", text: "1:1은 프로필·상품 이미지에, 16:9는 가로 화면에, 9:16은 세로 콘텐츠에 적합합니다." },
      { title: "한 번에 처리", text: "자르기·회전·반전을 한 번에 끝내 반복 저장으로 인한 화질 손실을 줄입니다." },
    ],
    related: ["resize", "format", "brand"],
    faq: [
      { question: "남길 위치를 고를 수 있나요?", answer: "네. 아홉 개 위치를 제공해 피사체가 어디 있든 맞춤 자르기가 가능합니다." },
      { question: "자르면 원본이 덮어써지나요?", answer: "아니요. Pixkit(image.aixuno.com)은 자르기·회전 결과를 새 파일로 내려받습니다." },
      { question: "자르기·회전·반전을 동시에 할 수 있나요?", answer: "네. 세 가지 작업이 한 번의 일괄 처리로 완료되어 새 파일이 생성됩니다." },
    ],
  },
  brand: {
    slug: "batch-image-watermark-rename",
    title: "워터마크·이름 변경",
    metaTitle: "이미지 워터마크·일괄 이름 변경｜브라우저 로컬 처리",
    description: "업로드 없이 텍스트 워터마크나 브랜드 이미지 워터마크를 일괄 추가하고, 크기와 투명도를 조절한 뒤 이름까지 통일하세요. 처리 결과는 ZIP로 한 번에 받습니다.",
    eyebrow: "일괄 워터마크와 파일 정리",
    h1: "이미지 워터마크 일괄 추가·이름 통일",
    intro: "오른쪽 아래 텍스트 또는 오른쪽 위 브랜드 이미지 워터마크를 넣고, 출력 파일명까지 정리하세요.",
    aboutTitle: "텍스트·이미지 워터마크를 넣고 이름까지 바꾸는 방법",
    aboutText: "텍스트 워터마크를 입력하거나 브랜드 이미지를 선택하고, 이미지 워터마크의 크기와 투명도를 조절할 수 있습니다. Pixkit이 전체 이미지에 워터마크를 적용하고 통일 접두사와 순번으로 출력합니다. 원본은 덮어써지지 않습니다.",
    steps: [
      { title: "이미지 가져오기", text: "브랜드 표시나 파일명을 통일할 여러 이미지를 선택하세요." },
      { title: "워터마크·접두사 설정", text: "텍스트를 입력하거나 브랜드 이미지를 고르고, 투명도·크기를 조절한 뒤 출력 파일명 접두사를 정하세요." },
      { title: "생성 후 정리", text: "텍스트·이미지 워터마크를 일괄 적용하고 순서대로 이름을 지어 ZIP으로 내려받으세요." },
    ],
    facts: [
      { title: "두 가지 워터마크", text: "오른쪽 아래 텍스트 워터마크와 오른쪽 위 이미지 워터마크를 지원하며 동시에 쓸 수 있습니다." },
      { title: "일괄 이름 변경", text: "출력 파일은 통일 접두사와 순번으로 저장되어 보관·업로드가 편합니다." },
      { title: "로컬 미리보기", text: "워터마크 이미지는 기기에 남고, 처리 전 썸네일에서 크기와 투명도를 확인할 수 있습니다." },
    ],
    related: ["resize", "compress", "crop"],
    faq: [
      { question: "워터마크 이미지가 서버로 올라가나요?", answer: "아니요. 워터마크 그리기와 이름 변경이 모두 현재 브라우저에서 이루어집니다." },
      { question: "워터마크 없이 이름만 바꿀 수 있나요?", answer: "가능합니다. 텍스트를 비우고 워터마크 이미지를 선택하지 않으면 파일명만 일괄 정리됩니다." },
      { question: "이미지 워터마크 크기·투명도 조절이 되나요?", answer: "됩니다. 워터마크 이미지를 고른 뒤 처리 전에 상대 크기와 투명도를 조절할 수 있습니다." },
    ],
  },
};

export const homeContentKo: ToolContent = {
  slug: "",
  title: "Pixkit",
  metaTitle: "Pixkit 이미지 일괄 처리 도구",
  description: "브라우저 로컬에서 일괄 변환·압축·크기 조정·자르기·워터마크 처리. JPG, PNG, WebP, AVIF 지원 및 BMP, ICO, SVG 가져오기.",
  eyebrow: "브라우저 로컬 이미지 일괄 도구",
  h1: "여러 이미지를, 간단하게.",
  intro: "형식 변환, 압축, 크기 조정, 자르기 — 업로드도, 가입도 없습니다.",
  aboutTitle: "JPG·PNG·WebP·AVIF 이미지 무료 일괄 처리",
  aboutText: "Pixkit은 브라우저 로컬 이미지 처리 도구입니다. JPG, JPEG, PNG, WebP, AVIF, BMP, ICO, SVG를 가져와 형식 통일 변환, 압축, 크기 제한, 자르기, 회전, 텍스트·이미지 워터마크, 일괄 이름 변경을 처리할 수 있습니다. 처리 과정에서 이미지가 업로드되지 않습니다.",
  steps: [
    { title: "도구 선택", text: "목적에 맞게 형식 변환, 압축, 크기, 자르기·회전 또는 워터마크·이름 변경을 고르세요." },
    { title: "이미지 여러 장 추가", text: "끌어다 놓기, 폴더 선택, 또는 클립보드 이미지 붙여넣기." },
    { title: "설정 후 다운로드", text: "파라미터를 조정해 일괄 처리하고, 한 장씩 저장하거나 ZIP으로 묶으세요." },
  ],
  facts: [
    { title: "로컬 처리를 선택하는 이유", text: "이미지가 기기에서 바로 디코딩·생성되어 업로드 대기가 없고, 사적인 소재가 기기를 벗어나지 않습니다." },
    { title: "지원 형식", text: "주요 입력·출력은 JPG, PNG, WebP, AVIF이며, BMP, ICO, SVG를 가져와서 자주 쓰는 형식으로 변환할 수 있습니다." },
    { title: "원본 보호", text: "일괄 처리는 새 결과 파일을 생성하고 원본 이미지를 수정하지 않습니다." },
  ],
  related: ["format", "compress", "resize", "crop", "brand"],
  faq: [
    { question: "Pixkit은 제 이미지를 업로드하거나 저장하나요?", answer: "아니요. Pixkit(image.aixuno.com)의 핵심 이미지 처리는 현재 브라우저에서 완료되며 어떤 서버로도 전송되지 않습니다." },
    { question: "한 번에 몇 장까지 처리할 수 있나요?", answer: "인위적인 횟수 제한은 없습니다. 실제 가능한 수량은 기기 메모리, 해상도, 브라우저 성능에 따릅니다." },
    { question: "일괄 처리가 원본을 바꾸나요?", answer: "아니요. Pixkit은 새 결과 파일을 생성하고 원본은 그대로 유지됩니다." },
    { question: "Pixkit은 XnConvert나 Squoosh와 어떻게 다른가요?", answer: "Pixkit(image.aixuno.com)은 브라우저에서만 동작합니다. 설치 불필요(XnConvert는 데스크톱 앱), 일괄 큐 지원(Squoosh는 한 장씩만), 업로드·가입 없이 무료입니다." },
  ],
};
