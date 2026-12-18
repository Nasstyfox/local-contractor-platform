---
title: Draft Category Catalogue and Location Data Assumptions
status: Draft
version: 0.1
owner: Project owner
last_updated: 2026-12-18
related: FR-003, FR-013, FR-023, NFR-007, A-06, A-07, Q-02, Q-03
supersedes:
superseded_by:
---

# Draft Category Catalogue and Location Data Assumptions

This is a proposal for owner review, not an approved catalogue, legal classification, or production data source. No catalogue rows have been loaded into Supabase.

## Assumptions for review

- **A-06 — Category taxonomy:** The catalogue below is a broad starting set for nationwide home/property services and construction. It should use parent categories plus service tags rather than treating every task as a separate top-level category. The owner has not approved the names, boundaries, or completeness.
- **A-07 — Location data:** Use an admin-curated WorkNass catalogue of city/metro, suburb/locality, aliases, and approximate representative coordinates. OpenStreetMap (OSM) data distributed through Geofabrik is a candidate seed/reference source only; it is not selected for production. Review the source licence and provenance before copying, transforming, or distributing data.
- Administrative boundaries and customer-facing suburb names are different data needs. The Municipal Demarcation Board (MDB) is a possible reference for official municipal/ward boundaries; its public portal describes boundary products, but its data terms and suitability for suburb matching must be checked. Do not treat it as a complete suburb-name catalogue.
- Keep catalogue source, source date/version, verification status, and admin edits traceable. Admins must be able to correct aliases and map a free-text location to an approved locality.
- No legal certificate requirement is assigned by this proposal. Confirm any regulated-trade requirements with an authoritative source before requiring a specific document or advertising a qualification.

## Proposed top-level service categories

| Proposed category | Example service tags (illustrative, not exhaustive) |
|---|---|
| Building, construction, and renovations | General building; home extensions; renovations; bricklaying/masonry; foundations and concrete; plastering; ceilings and drywall; roofing; waterproofing |
| Plumbing and water systems | Plumbing repairs/installations; leak detection; pipework; drains/sewers; geysers; tanks and pumps; water pressure; irrigation |
| Electrical, solar, and backup power | Electrical installation/repairs; lighting; distribution boards; solar PV; inverters and batteries; generators; inspection/certification services where appropriately qualified |
| Painting, tiling, and floor finishes | Interior/exterior painting; tiling; flooring; screed; wall finishes; floor restoration |
| Carpentry, joinery, kitchens, and bathrooms | Cabinetry; cupboards; doors; shelving; kitchen/bathroom fitting; countertops; furniture assembly |
| Windows, glazing, gates, and fencing | Glass/glazing; window and frame installation; gates; garage doors; fencing; security gates |
| Heating, ventilation, and air conditioning | Air-conditioning installation/service; ventilation; extraction; refrigeration |
| Garden, landscaping, and outdoor maintenance | Garden care; lawn care; landscaping; tree/pruning work; irrigation; pool maintenance; decks; outdoor paving; gutters and exterior cleaning |
| Cleaning, waste, and pest services | Home/deep cleaning; post-construction cleaning; windows; carpets/upholstery; waste removal; pest services |
| Security and home technology | CCTV; alarms; intercoms; access control; electric fencing; smart-home installation |
| Appliance and home-equipment repair | Appliance installation/repair; ovens/stoves; laundry equipment; refrigerators; small home equipment |
| Handyman and general property maintenance | Minor repairs; fixture installation; locks/locksmith services; assembly; general maintenance |

### Optional scope for owner decision

These are adjacent property/construction services but may need separate eligibility, insurance, and qualification rules. Keep them out of the initial approved catalogue unless the owner explicitly includes them:

- Architectural design/drafting
- Quantity surveying and cost estimation
- Independent building inspection
- Construction project management
- Property condition reports

## Location-source review

1. **OSM/Geofabrik — candidate only.** Geofabrik provides downloadable South Africa OSM extracts in formats such as PBF, Shapefile, and GeoPackage ([South Africa extract](https://download.geofabrik.de/africa/south-africa.html)). OSM states that its database is licensed under the [Open Database License (ODbL)](https://www.openstreetmap.org/copyright), with attribution requirements and share-alike obligations for certain adapted/distributed databases. The public [Nominatim usage policy](https://operations.osmfoundation.org/policies/nominatim/) prohibits autocomplete and systematic list extraction and limits request rates; do not build WorkNass suburb typeahead or catalogue loading on public Nominatim. The public tile service also has separate capacity/usage limits; this product does not need to depend on it for its location catalogue.
2. **South African source provenance — unresolved.** OSM’s [contributors information](https://wiki.openstreetmap.org/wiki/Contributors) names South Africa’s Chief Directorate: National Geo-Spatial Information and notes “State copyright reserved.” This makes source-level provenance and reuse terms important; do not assume every South African feature in an OSM extract can be reused without further review.
3. **MDB — boundary reference candidate.** The [Municipal Demarcation Board](https://www.demarcation.org.za/) describes its mandate for municipal boundaries and a Spatial Knowledge Hub with maps/shapefiles. Verify each product’s terms and whether its geographic level helps define metro hierarchy; ward or municipal boundaries alone do not provide the suburb/locality catalogue WorkNass needs.
4. **Recommendation (assumption, not approval).** Compare an OSM-derived locality-name/coordinate seed against official administrative boundary references, then curate the final searchable catalogue in WorkNass. If OSM-derived data cannot be used under acceptable terms, populate from separately licensed or owner-approved sources and maintain the locality records manually.

## Questions for owner review

1. Which proposed categories should be renamed, merged, removed, or added?
2. Should the optional professional/property-specialist services be included at launch?
3. Should clients choose one primary category with optional service tags?
4. Approve or reject OSM/Geofabrik as a candidate seed after licence/provenance review; it is not approved for production use yet.
5. Who will maintain suburb aliases, corrections, and new locality requests after launch?

