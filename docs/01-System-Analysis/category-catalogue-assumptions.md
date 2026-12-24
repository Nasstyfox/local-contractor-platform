---
title: Category Baseline and Location Data Assumptions
status: Draft
version: 0.2
owner: Project owner
last_updated: 2026-12-18
related: FR-003, FR-013, FR-023, NFR-007, A-06, A-07, Q-02, Q-03
supersedes:
superseded_by:
---

# Category Baseline and Location Data Assumptions

The owner accepted the 12 broad service groups below as the initial design baseline, with one primary category and service tags and optional specialist/property-professional services excluded for now. This is not a final regulated-trade classification, an approved location-data source, or authorization to load production catalogue data. No catalogue rows have been loaded into Supabase.

## Assumptions and constraints

- **A-06 — Category taxonomy:** Owner-approved as the initial design baseline: use the broad parent categories below with one primary category and service tags. Optional specialist/property-professional services are excluded for now. Verify regulated-trade requirements and confirm final catalogue data before production loading.
- **A-07 — Location data:** Keep the design source-neutral and maintain a WorkNass catalogue of city/metro, suburb/locality, aliases, and approximate representative coordinates. OSM/Geofabrik and MDB are candidates only; no source is approved. Verify licensing, provenance, coverage, and maintenance before copying, transforming, or loading data.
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

### Optional scope excluded from the initial baseline

These are adjacent property/construction services but may need separate eligibility, insurance, and qualification rules. They are excluded from the initial baseline and require an explicit future scope decision:

- Architectural design/drafting
- Quantity surveying and cost estimation
- Independent building inspection
- Construction project management
- Property condition reports

## Location-source review

1. **OSM/Geofabrik — candidate only.** Geofabrik provides downloadable South Africa OSM extracts in formats such as PBF, Shapefile, and GeoPackage ([South Africa extract](https://download.geofabrik.de/africa/south-africa.html)). OSM states that its database is licensed under the [Open Database License (ODbL)](https://www.openstreetmap.org/copyright), with attribution requirements and share-alike obligations for certain adapted/distributed databases. The public [Nominatim usage policy](https://operations.osmfoundation.org/policies/nominatim/) prohibits autocomplete and systematic list extraction and limits request rates; do not build WorkNass suburb typeahead or catalogue loading on public Nominatim. The public tile service also has separate capacity/usage limits; this product does not need to depend on it for its location catalogue.
2. **South African source provenance — unresolved.** OSM’s [contributors information](https://wiki.openstreetmap.org/wiki/Contributors) names South Africa’s Chief Directorate: National Geo-Spatial Information and notes “State copyright reserved.” This makes source-level provenance and reuse terms important; do not assume every South African feature in an OSM extract can be reused without further review.
3. **MDB — boundary reference candidate.** The [Municipal Demarcation Board](https://www.demarcation.org.za/) describes its mandate for municipal boundaries and a Spatial Knowledge Hub with maps/shapefiles. Verify each product’s terms and whether its geographic level helps define metro hierarchy; ward or municipal boundaries alone do not provide the suburb/locality catalogue WorkNass needs.
4. **Source-neutral research approach.** Compare candidate locality sources, including OSM/Geofabrik and relevant official references, for lawful reuse, provenance, coverage, and update process. Select no source until those checks pass; curate the final searchable catalogue in WorkNass.

## Remaining review and data-source gates

1. Verify any regulated-trade requirements against authoritative sources before requiring documents or advertising qualifications.
2. Verify licensing, South African source provenance, coverage, and update process before selecting any locality source. OSM/Geofabrik and MDB remain candidates only.
3. Confirm who will maintain suburb aliases, corrections, and new locality requests before launch.
4. Approve actual location and category data before production loading; the design baseline alone does not authorize ingestion.

