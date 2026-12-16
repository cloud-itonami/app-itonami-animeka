<!-- Auto-generated from osdk/ontology.mts + osdk/ontology.oac.kotoba. Do not hand-edit. -->
# cloud-itonami/app-itonami-animeka — Palantir OSDK & Kotoba OaC

- **Ontology RID**: `ri.ontology.main.ontology.cloud-itonami-app-itonami-animeka-v1`
- **Display Name**: Animeka Production Pipeline Ontology
- **Verification State**: `hypothesis`
- **Canonical Interface**: `gov.DomainGovernedArtifact` (zero local interface duplication)
- **Canonical Parent Target**: `oac.SekaiShushuDomain`
- **Cross-Ontology Links (2)**: `animekaProductionPipelineToRepositoryAnchor` -> `gov.RepositoryAnchor`, `animekaProductionPipelineToCanonicalParent` -> `oac.SekaiShushuDomain`
- **Indexed Markdown Artifacts**: 7 (`osdk/docs-manifest.oac.kotoba`)

## Local ObjectTypes (6)
- `AnimekaCut` (PK: `entityId`) — The atomic unit of anime production — a single shot or frame sequence, not a manga page/panel.
- `AnimekaActor` (PK: `entityId`) — A LangGraph StateGraph node representing a production role in the anime pipeline.
- `AnimekaScene` (PK: `entityId`) — A higher-level grouping of cuts, representing a narrative scene within an episode.
- `KotobaPublication` (PK: `entityId`) — A published work or episode entry in the Kotoba TypeScript publication catalog targeting AT PDS.
- `AnimekaPipelineBoard` (PK: `entityId`) — A Kanban-style board tracking cut progression through the 12-stage pipeline.
- `AnimekaReviewRoom` (PK: `entityId`) — A review session where cuts are evaluated by production actors before approval.
