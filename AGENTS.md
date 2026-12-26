<!-- workflowhub:doc-conventions:start -->
## WorkflowHub Doc Conventions

WorkflowHub project docs live in the repository under contexts/ and are synced into the app automatically.
- Layout: contexts/<category>/<YYYY-MM-DD>/<HHMMSS>-<slug>.md, using the local date and time when the doc is written. Markdown files directly under contexts/ belong to category "general".
- Categories: task = execution logs and milestones; plan = implementation plans; specs = designs and architecture decisions; issue, bug, architecture = only if the project already uses them. Do not create a new category folder unless the user asks for it.
- Put the title on the first line as "# <Title>". Never add YAML frontmatter.
- Keep docs lean for Knowledge Graph & search: omit implementation snippets, step-by-step checklists, or commit logs from contexts/ once work is complete; preserve only Goal, Architecture/Design, File Map, and Decisions.
- Reserve level-2 headings ("## ") for domain concepts or architectural topics (avoid generic template titles like "Review Focus", "Summary", or "Verification" at "## " level).
- Mark superseded specs with "[Superseded by <path>]" at the top and never commit links pointing into .worktrees/.
- These locations override skill defaults: write specs to contexts/specs/<YYYY-MM-DD>/<HHMMSS>-<topic>-design.md and plans to contexts/plan/<YYYY-MM-DD>/<HHMMSS>-<feature>.md. Never write to docs/superpowers/.
- Docs synced from contexts/ are read-only inside WorkflowHub: change them by editing or deleting the file in the repository.

Categories currently present in contexts/: general, plan, specs
<!-- workflowhub:doc-conventions:end -->



<!-- workflowhub:mcp-context:start -->
## WorkflowHub MCP Context Bootstrap

- If the `workflowhub` MCP server is available in this session, call `context_brief` with `project_id="bev-docs"` and read `onboarding` (identity, overview, active `work_state`, `key_documents`, `next_reads`, `data_coverage`) plus modules, linked repositories, memories, and codebase graph before reading files or making changes.
- Also use `memory_search`, `kg_query`, and `project_relations_list` when researching architecture decisions or cross-repository contracts.
- Fallback: if the `workflowhub` MCP server is not connected in your environment, skip the MCP calls above and read local files in `contexts/` and the repository directly.
<!-- workflowhub:mcp-context:end -->


## Quy ước cập nhật phiên bản tài liệu BYD (Delta-first từ V1.5 trở đi)

1. **Không chép lại toàn văn (`full-spec.md`) phần không đổi** khi nhận phiên bản cập nhật mới (ví dụ `V1.5`, `V1.6`...); giữ `versions/haiwai-v1.4/full-spec.md` làm **bản nền (`baseline`) hiện hành** *(chỉ tạo lại bản toàn văn khi có phiên bản đại tu cấu trúc lớn như `V2.0`)*.
2. **Tạo tài liệu Delta riêng cho mỗi phiên bản mới:** tạo `versions/haiwai-vX.Y/changes.md` (kèm `README.md` ngắn dẫn chiếu về bản nền), chỉ gồm 3 phần rõ ràng:
   - **Mục bổ sung mới:** viết đầy đủ nội dung, quy tắc và sơ đồ minh họa cho các mục mới thêm.
   - **Mục sửa đổi / thay thế luật:** lập bảng đối chiếu rõ **Bản trước → Bản mới** (nêu rõ số Mục, điểm thay đổi và lý do/lưu ý thực hành).
   - **Mục bãi bỏ / giữ nguyên:** liệt kê mục bị gỡ bỏ (nếu có) và xác nhận toàn bộ các mục khác giữ nguyên theo bản nền.
3. **Đồng bộ đúng phần thay đổi vào lớp tra cứu hiện hành:** chỉ sửa đúng đoạn/mục bị ảnh hưởng trong `guides/00..07`, `contexts/general/2026-12-08/` (giữ Single Source of Truth luôn phản ánh phiên bản mới nhất), `README.md`, `scripts/build-pdfs.mjs`, và chạy lại `node scripts/export-ai-kb.mjs` để cập nhật gói AI chat trong `dist/`.


<!-- workflowhub:project-context:start -->
## WorkflowHub Project Context: BEVLane Documents (`bev-docs`)

- **Tech Stack:** JavaScript

Kho tài liệu Markdown chuẩn hóa cho dự án gán nhãn dữ liệu nhận thức tĩnh (BEV / 2D) của BYD — tổ chức song song theo **Mục tra cứu nhanh (`guides/`)** để người làm việc tra ngay trên web và theo **Phiên bản đầy đủ (`versions/`)** để bảo toàn nguyên văn từng đặc tả.
<!-- workflowhub:project-context:end -->
