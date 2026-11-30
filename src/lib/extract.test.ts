// 문서 파일 글자 뽑기 — 자료로 넣은 Word · 엑셀 · PowerPoint · 한글이 Claude 가 읽을 글로 옮겨지는지 (npm test)
import JSZip from "jszip";
import { describe, expect, it } from "vitest";
import { officeText, paragraphs } from "./extract";

const zipOf = async (files: Record<string, string>) => {
	const z = new JSZip();
	for (const [k, v] of Object.entries(files)) z.file(k, v);
	return z.generateAsync({ type: "uint8array" });
};

describe("paragraphs", () => {
	it("문단마다 한 줄 · 탭 · 엔티티 · 빈 문단 빼기 · 스스로 닫힌 글자 태그", () => {
		const xml = `<w:p><w:r><w:t>가 &amp; 나</w:t><w:tab/><w:t xml:space="preserve"> 다</w:t></w:r></w:p><w:p></w:p><w:p><w:r><w:t/><w:t>라</w:t></w:r></w:p>`;
		expect(paragraphs(xml, "w")).toEqual(["가 & 나\t 다", "라"]);
	});
});

describe("officeText", () => {
	it("docx", async () => {
		const b = await zipOf({ "word/document.xml": `<w:document><w:body><w:p><w:r><w:t>사업 개요</w:t></w:r></w:p><w:p><w:r><w:t>예산 3억</w:t></w:r></w:p></w:body></w:document>` });
		expect(await officeText("a.docx", b)).toBe("사업 개요\n예산 3억");
	});
	it("pptx — 쪽 번호 순서 · 발표자 메모", async () => {
		const s = (x: string) => `<p:sld><a:p><a:r><a:t>${x}</a:t></a:r></a:p></p:sld>`;
		const b = await zipOf({ "ppt/slides/slide10.xml": s("열"), "ppt/slides/slide2.xml": s("둘"), "ppt/notesSlides/notesSlide2.xml": `<a:p><a:r><a:t>말할 것</a:t></a:r></a:p><a:p><a:r><a:t>2</a:t></a:r></a:p>` });
		expect(await officeText("a.pptx", b)).toBe("## 슬라이드 1\n둘\n[메모] 말할 것\n\n## 슬라이드 2\n열");
	});
	it("xlsx — 시트 이름 · 공유 문자열 · 건너뛴 칸", async () => {
		const b = await zipOf({
			"xl/workbook.xml": `<workbook><sheets><sheet name="실적" sheetId="1" r:id="rId1"/></sheets></workbook>`,
			"xl/_rels/workbook.xml.rels": `<Relationships><Relationship Id="rId1" Type="x" Target="worksheets/sheet1.xml"/></Relationships>`,
			"xl/sharedStrings.xml": `<sst><si><t>지역</t></si><si><r><t>건</t></r><r><t>수</t></r></si></sst>`,
			"xl/worksheets/sheet1.xml": `<worksheet><sheetData><row r="1"><c r="A1" t="s"><v>0</v></c><c r="C1" t="s"><v>1</v></c></row><row r="2"><c r="A2" t="inlineStr"><is><t>강원</t></is></c><c r="C2"><v>12</v></c></row><row r="3"/></sheetData></worksheet>`,
		});
		expect(await officeText("a.xlsx", b)).toBe("## 실적\n지역\t\t건수\n강원\t\t12");
	});
	it("hwpx", async () => {
		const b = await zipOf({ "Contents/section0.xml": `<hs:sec><hp:p><hp:run><hp:t>첫 문단<hp:tab/>끝</hp:t></hp:run></hp:p><hp:p><hp:run><hp:t>둘째</hp:t></hp:run></hp:p></hs:sec>` });
		expect(await officeText("a.hwpx", b)).toBe("첫 문단\t끝\n둘째");
	});
	it("줄바꿈 — PowerPoint 의 <a:br> 은 속을 품고, 한글의 줄바꿈은 글자 태그 안에 있다", async () => {
		const p = await zipOf({ "ppt/slides/slide1.xml": `<a:p><a:r><a:t>산림재난</a:t></a:r><a:br><a:rPr lang="ko-KR"/></a:br><a:r><a:t>위험</a:t></a:r></a:p>` });
		expect(await officeText("a.pptx", p)).toBe("## 슬라이드 1\n산림재난\n위험");
		const h = await zipOf({ "Contents/section0.xml": `<hp:p><hp:run><hp:t>위<hp:lineBreak/>아래</hp:t></hp:run></hp:p>` });
		expect(await officeText("a.hwpx", h)).toBe("위\n아래");
	});
	it("zip 이 아닌 파일(문서보안 등)은 던진다 · 본문 파일이 없으면 빈 글", async () => {
		await expect(officeText("a.docx", new TextEncoder().encode("DRM-ONE"))).rejects.toThrow();
		expect(await officeText("a.docx", await zipOf({ "x.xml": "<x/>" }))).toBe("");
	});
	it("글자가 없으면 빈 글", async () => {
		const b = await zipOf({ "ppt/slides/slide1.xml": `<p:sld><p:pic/></p:sld>` });
		expect(await officeText("a.pptx", b)).toBe("");
	});
});
