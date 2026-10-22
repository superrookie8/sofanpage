import type { Metadata } from "next";
import PageHeader from "@/shared/ui/primitives/pageHeader";

export const metadata: Metadata = {
	title: "농구 사전",
	description: "공격과 수비 패턴을 살펴보고 나만의 농구 전술 시스템을 구성해 보세요.",
	alternates: { canonical: "/basketball-dictionary" },
	robots: { index: false, follow: false },
};

export default function BasketballDictionaryPage() {
	return (
		<div>
			<PageHeader
				eyebrow="BASKETBALL DICTIONARY"
				title="농구 사전"
				description="공격 24개와 수비 12개. 움직임을 살펴보고 나만의 전술을 연결하세요."
			/>
			<div className="mb-4 flex flex-wrap items-center justify-between gap-3 text-sm text-ink-500">
				<p>선수 스탯 없이 전술에 집중하는 2D 전술 실험실입니다.</p>
				<a
					href="/games/courtside/index.html"
					target="_blank"
					rel="noopener noreferrer"
					className="inline-flex min-h-[44px] items-center rounded-[10px] px-3 font-semibold text-brand-700 hover:bg-brand-50"
				>
					넓은 화면으로 열기 ↗
				</a>
			</div>
			<iframe
				src="/games/courtside/index.html"
				title="농구 사전: 공격·수비 패턴과 전술 시스템"
				className="h-[calc(100dvh-220px)] min-h-[760px] w-full rounded-lg border border-ink-200 bg-[#111817]"
				allowFullScreen
			/>
			<p className="mt-3 text-xs text-ink-500">
				전술 저장은 현재 브라우저에 유지됩니다. 경기 움직임과 수비는 학습용으로 단순화한 예시입니다.
			</p>
		</div>
	);
}
