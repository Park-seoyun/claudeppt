// 문서 파일에서 글자 뽑기 — Word · 엑셀 · PowerPoint · 한글(hwpx). Claude 의 Read 는 이 파일들을 열지 못해 첨부 때 글자만 .txt 로 옮겨 둔다 (attach.ts).
// 넷 다 zip 안의 XML 이라 jszip 으로 풀고 문단 · 칸의 글자만 모은다. 모양(글꼴 · 색 · 그림)은 버린다 — 발표 자료의 「내용」으로 쓰는 것이라 글이면 된다.
// 옛 이진 형식(.doc · .xls · .ppt · .hwp)은 풀 수 없어 받지 않는다. 그 파일은 새 형식으로 저장해 넣게 안내한다.
// 2026.11.30 : 처음 화면 주제 칸에 자료를 넣을 수 있게 하면서 만들었다. 회사 자료 대부분이 이 넷이다.
// 2026.11.30 : 줄바꿈을 잃던 것을 고쳤다 — PowerPoint 의 <a:br> 은 스스로 닫히지 않고 속에 <a:rPr/> 를 품는다 · 한글은 <hp:t> 안에 <hp:lineBreak/> 를 둔다.
//   전에는 「산림재난<줄바꿈>위험」이 「산림재난위험」으로 붙었다.
// attach.ts 가 문서를 붙일 때만 불러온다(동적 import) — jszip 이 첫 화면 꾸러미에 실리지 않게. PPTX 가져오기 · 내보내기와 같은 방식이다.
import JSZip from "jszip";

const decode = (s: string) => s
	.replace(/&#x([0-9a-f]+);/gi, (_, h) => String.fromCodePoint(parseInt(h, 16)))
	.replace(/&#(\d+);/g, (_, d) => String.fromCodePoint(+d))
	.replace(/&lt;/g, "<").replace(/&gt;/g, ">").replace(/&quot;/g, '"').replace(/&apos;/g, "'").replace(/&amp;/g, "&");

/** 문단 태그(p)로 끊고 글자 태그(t)의 내용을 잇는다. ns:tab · ns:br 은 탭 · 줄바꿈으로. 빈 문단은 뺀다.
 *  <w:t/> 처럼 스스로 닫힌 글자 태그는 건너뛴다 — 그렇지 않으면 다음 </w:t> 까지 삼켜 문단이 엉킨다 */
export function paragraphs(xml: string, ns: string): string[] {
	const tok = new RegExp(`<${ns}:t(?:\\s[^>]*?)?(?<!/)>([\\s\\S]*?)</${ns}:t>|<${ns}:tab\\b[^>]*/>|<${ns}:br\\b[^>]*>`, "g");
	const out: string[] = [];
	for (const p of xml.split(`</${ns}:p>`)) {
		let s = "";
		for (const m of p.matchAll(tok)) {
			if (m[1] !== undefined) s += decode(m[1].replace(/<[^>]*:tab\b[^>]*\/>/g, "\t").replace(/<[^>]*:lineBreak\b[^>]*\/>/g, "\n").replace(/<[^>]+>/g, ""));
			else s += m[0].includes(":tab") ? "\t" : "\n";
		}
		if (s.trim()) out.push(s.trimEnd());
	}
	return out;
}

/** 같은 꼴 이름의 파일들(slide1 · slide2 … slide10)을 번호 순으로. 글자 순이면 10 이 2 앞에 온다 */
const numbered = (zip: JSZip, re: RegExp) => Object.keys(zip.files)
	.map((f) => ({ f, n: +(re.exec(f)?.[1] ?? NaN) }))
	.filter((x) => !isNaN(x.n))
	.sort((a, b) => a.n - b.n)
	.map((x) => x.f);

/** A1 의 열 글자 → 0 부터 세는 번호 (A=0 · Z=25 · AA=26) */
const colOf = (ref: string) => [...(/^[A-Z]+/.exec(ref)?.[0] || "A")].reduce((n, c) => n * 26 + c.charCodeAt(0) - 64, 0) - 1;

async function xlsx(zip: JSZip): Promise<string> {
	const read = (f: string) => zip.file(f)?.async("string") ?? Promise.resolve("");
	const shared = [...(await read("xl/sharedStrings.xml")).matchAll(/<si>([\s\S]*?)<\/si>/g)]
		.map((m) => decode([...m[1].matchAll(/<t(?:\s[^>]*?)?(?<!\/)>([\s\S]*?)<\/t>/g)].map((x) => x[1]).join("")));
	// 시트 이름과 파일은 workbook.xml 의 r:id → 관계 파일로 잇는다. sheetN 의 번호는 시트 순서와 다를 수 있다
	const rels = new Map([...(await read("xl/_rels/workbook.xml.rels")).matchAll(/<Relationship\b[^>]*>/g)]
		.map((m) => [/Id="([^"]+)"/.exec(m[0])?.[1], /Target="([^"]+)"/.exec(m[0])?.[1]] as const));
	const sheets = [...(await read("xl/workbook.xml")).matchAll(/<sheet\b[^>]*>/g)].map((m) => ({
		name: decode(/name="([^"]*)"/.exec(m[0])?.[1] || ""),
		file: "xl/" + (rels.get(/r:id="([^"]+)"/.exec(m[0])?.[1]) || "").replace(/^\/?xl\//, "").replace(/^\//, ""),
	}));
	const parts: string[] = [];
	for (const sh of sheets) {
		const xml = await read(sh.file);
		const rows: string[] = [];
		for (const r of xml.matchAll(/<row\b[^>]*?(?:\/>|>([\s\S]*?)<\/row>)/g)) {
			const cells: string[] = [];
			for (const c of (r[1] || "").matchAll(/<c\b([^>]*?)(?:\/>|>([\s\S]*?)<\/c>)/g)) {
				const at = c[1], body = c[2] || "";
				const type = /\bt="([^"]+)"/.exec(at)?.[1];
				const v = /<v>([\s\S]*?)<\/v>/.exec(body)?.[1];
				const val = type === "s" ? shared[+(v ?? -1)] ?? ""
					: type === "inlineStr" ? decode([...body.matchAll(/<t(?:\s[^>]*?)?(?<!\/)>([\s\S]*?)<\/t>/g)].map((x) => x[1]).join(""))
					: decode(v ?? "");
				const col = colOf(/\br="([A-Z]+)/.exec(at)?.[1] || "");
				// 빈 칸을 건너뛴 셀은 그 자리까지 탭을 채운다 — 열이 밀리면 표를 잘못 읽는다
				while (cells.length < col) cells.push("");
				cells.push(val.replace(/[\t\r\n]+/g, " "));
			}
			if (cells.some((x) => x.trim())) rows.push(cells.join("\t").trimEnd());
		}
		if (rows.length) parts.push(`## ${sh.name}\n${rows.join("\n")}`);
	}
	return parts.join("\n\n");
}

/** 문서 파일의 글자. 글자를 하나도 찾지 못하면 빈 글을 돌려준다 (스캔본 · 그림만 있는 문서) */
export async function officeText(name: string, bytes: Uint8Array): Promise<string> {
	const ext = (/\.([a-z0-9]+)$/i.exec(name)?.[1] || "").toLowerCase();
	const zip = await JSZip.loadAsync(bytes);
	// 있어야 할 본문 파일이 없으면 빈 글 — 「글자를 찾지 못함」으로 알린다
	const read = (f: string) => zip.file(f)?.async("string") ?? Promise.resolve("");
	if (ext === "docx") return paragraphs(await read("word/document.xml"), "w").join("\n");
	if (ext === "pptx") {
		const out: string[] = [];
		let any = false;
		for (const [i, f] of numbered(zip, /^ppt\/slides\/slide(\d+)\.xml$/).entries()) {
			const ps = paragraphs(await read(f), "a");
			// 발표자 메모도 내용이다 — 쪽마다 따라 붙인다. 메모의 쪽 번호 자리표시(숫자만)는 뺀다
			const nf = f.replace("slides/slide", "notesSlides/notesSlide");
			const notes = zip.file(nf) ? paragraphs(await read(nf), "a").filter((x) => !/^\d+$/.test(x.trim())) : [];
			if (ps.length || notes.length) any = true;
			out.push(`## 슬라이드 ${i + 1}\n${ps.join("\n")}${notes.length ? "\n[메모] " + notes.join("\n") : ""}`);
		}
		return any ? out.join("\n\n") : "";
	}
	if (ext === "xlsx") return xlsx(zip);
	if (ext === "hwpx") {
		const out: string[] = [];
		for (const f of numbered(zip, /^Contents\/section(\d+)\.xml$/)) out.push(...paragraphs(await read(f), "hp"));
		return out.join("\n");
	}
	throw new Error(`unsupported: ${name}`);
}
