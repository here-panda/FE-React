// src/hooks/useInfiniteScroll.js
import { useEffect, useRef } from "react";

// rootMargin --> 지정된 감시 영역을 지정하는 속성 --> ...px
// onLoadMore --> 이어서 더 불러오는 함수
// threshold --> 지정된 영역에 요소가 얼마나 들어와야 동작시킬지 결정하는 속성 --> 0.3
// rootRef --> 지정된 영역에 들어가는 요소 --> 이 요소가 지정된 감시 영역에 threshold 만큼 들어가면 onLoadMore를 실행한다.

export function useInfiniteScroll({
  hasNextPage, // 다음 페이지가 있는지 여부 --> True, False
  isLoading, // 로딩중인지 여부 --> True, False
  onLoadMore, //
  rootMargin = "120px",
  threshold = 0,
  rootRef,
}) {
  const sentinelRef = useRef(null);
  const onLoadMoreRef = useRef(onLoadMore);

  // 최신 onLoadMore 함수를 ref에 담아 observer 재생성을 줄임
  useEffect(() => {
    onLoadMoreRef.current = onLoadMore;
  }, [onLoadMore]);

  useEffect(() => {
    const target = sentinelRef.current;
    const root = rootRef?.current ?? null;

    // 다음 페이지가 없거나 이미 로딩 중이거나 대상 요소가 없으면 감시하지 않음
    if (!target || !hasNextPage || isLoading) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const [entry] = entries;
        if (entry?.isIntersecting) {
          onLoadMoreRef.current();
        }
      },
      {
        root,
        rootMargin,
        threshold,
      },
    );
    observer.observe(target);

    //     const observer = new IntersectionObserver(([entry]) => {
    //   if (entry.isIntersecting) console.log('화면에 진입!');
    // }, { threshold: 0.5 });

    // observer.observe(document.querySelector('#target'));

    return () => {
      observer.disconnect();
    };
  }, [hasNextPage, isLoading, rootMargin, threshold, rootRef]);

  return sentinelRef;
}
