<!-- workflowhub:doc-conventions:start -->
## WorkflowHub Doc Conventions

WorkflowHub project docs live in the repository under contexts/ and are synced into the app automatically.
- Layout: contexts/<category>/<YYYY-MM-DD>/<HHMMSS>-<slug>.md, using the local date and time when the doc is written. Markdown files directly under contexts/ belong to category "general".
- Categories: task = execution logs and milestones; plan = implementation plans; specs = designs and architecture decisions; issue, bug, architecture = only if the project already uses them. Do not create a new category folder unless the user asks for it.
- Put the title on the first line as "# <Title>". Never add YAML frontmatter.
- These locations override skill defaults: write specs to contexts/specs/<YYYY-MM-DD>/<HHMMSS>-<topic>-design.md and plans to contexts/plan/<YYYY-MM-DD>/<HHMMSS>-<feature>.md. Never write to docs/superpowers/.
- Docs synced from contexts/ are read-only inside WorkflowHub: change them by editing or deleting the file in the repository.

Categories currently present in contexts/: general
<!-- workflowhub:doc-conventions:end -->
