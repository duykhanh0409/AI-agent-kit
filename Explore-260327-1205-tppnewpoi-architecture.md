# TPPNewPoiCard Module Architecture Report

**Date:** 2026-03-27  
**Module:** TPPQuckViewCards/NewPoiCard  
**Structure:** Complete 3-layer clean architecture with reactive data flow

---

## 1. PROTOCOLS & CONTRACTS

### 1.1 Main Coordinator Protocol
**File:** `Protocol/POICardProtocols.swift`

```
@MainActor protocol NewPOICardCoordinating
├── showPOICard(for:in:shouldShowStopOptions:completion:dismissHandler:onTapHandler:onQuickAdd:onStopSelected:)
├── hidePOICard()
└── shouldShowPOICard(for:) -> Bool
```

- Controls card lifecycle and presentation
- Manages stop options visibility (picker vs. quick-add modes)
- Delegates: `onTapHandler` (detail view), `onQuickAdd` (default stop), `onStopSelected` (custom stop)

**File:** `Protocol/POICardProtocols.swift`
```
protocol StopModelBuilding
└── buildStopModel(from:) -> TPPTripPlanStopModel
```

---

## 2. DOMAIN LAYER

### 2.1 POI Type & State Models
**File:** `Domain/POIType.swift`
```
enum POIType: Int
├── case place = 1       // Regular ExtendedPlace
└── case facility = 2    // TPPFacility
```

**File:** `Domain/Models/AsyncState.swift`
```
enum AsyncState<Success>
├── case noData(Error?)
└── case hasData(Success)
```
Tracks async operation progress for network calls.

**File:** `Domain/Models/NonFacilityData.swift`
```
struct NonFacilityData
├── fuel: TPFuelDiscountFromSearchModel?
├── loads: TPPLoadListInfoModel?
└── hasFuelDeals: Bool { computed }
```

### 2.2 POI Data Adapters (Protocol Composition)
**File:** `Domain/POIDataAdapter.swift`

Core protocols define capabilities:
```
protocol POIDisplayData
├── rating: Float?
├── reviewCount: Int?
└── place: ExtendedPlace?

protocol POITypeData
└── type: TPType

protocol POICommonFeatures
├── isFuelStation: Bool
└── hasParkingState: Bool

protocol POIPromotional
├── hasPromo: Bool
└── promoMessage: String?

protocol POIParkingReservable
└── reservedParking: Bool

protocol POIPresentation
└── supportsGradient: Bool
```

**Composition hierarchy:**
```
POIDataAdapter
├── POIDisplayData + POITypeData + POICommonFeatures + POIPresentation

PlacePOIAdapter (extends POIDataAdapter)
├── POIPromotional + POIParkingReservable
├── supportsGradient = hasParkingState

FacilityPOIAdapter (extends POIDataAdapter)
└── facility: TPPFacility

SuggestionPOIAdapter (extends POIDataAdapter)
├── suggestion: HereMapSuggestion
├── coordinate: CLLocationCoordinate2D?
├── city: String?
└── state: String?
```

### 2.3 Concrete Adapters

**`Domain/FacilityDataAdapter.swift`**
- Maps `TPPFacility` to `POIDataAdapter`
- Provides `displayName`, `displayAddress` computed properties
- `hasParkingState = false`

**`Domain/PlaceDataAdapter.swift`**
- Maps `ExtendedPlace` to `POIDataAdapter`
- Supports promotional messages
- Supports parking reservation tracking

**`Domain/SuggestionDataAdapter.swift`**
- Maps `HereMapSuggestion` to `POIDataAdapter`
- Infers POI type from category string (fuel, truck stop, parking, etc.)
- No review data (requires network call)

### 2.4 Service Protocols

**File:** `Domain/Protocols/LocationServiceProtocol.swift`
```
protocol LocationServiceProtocol
├── currentLocation: CLLocation?
└── isLocationAvailable() -> Bool
```

**File:** `Domain/Protocols/NonFacilityNetworkServiceProtocol.swift`
```
protocol NonFacilityNetworkServiceProtocol
├── fetchFuelDiscount(coordinate:) async throws -> TPFuelDiscountFromSearchModel?
└── fetchLoadsAggregation(fromLocation:toLocation:) async throws -> TPPLoadListInfoModel?
```

### 2.5 Cell Provider Protocol

**File:** `Domain/Protocols/POICardCellProvider.swift`
```
@MainActor protocol POICardCellManaging
├── buildInitialCells(for:context:) -> [TPPNewPoiCardCellType]
├── insertPosition(for:in:) -> Int
├── start(with:context:) -> AnyPublisher<POICellActionRequest, Never>
├── cellProvider(for:) -> POICellProviding?
├── delegate: POICellDelegate?
├── priorityOrder: [TPPNewPoiCardCellType]
└── registerAllCells(in:)

@MainActor protocol POICellProviding
├── delegate: POICellDelegate?
├── cellType: TPPNewPoiCardCellType
├── cellClass: AnyClass
├── start(with:context:) -> AnyPublisher<POICellStateUpdate, Never>
├── dequeueAndConfigure(for:in:at:adapter:context:) -> UITableViewCell
├── requiredHeight(for:adapter:context:width:) -> CGFloat
└── registerCell(in:)

enum POISingleCellEvent
├── case dataLoaded
└── case dataEmpty

typealias POICellStateUpdate = (TPPNewPoiCardCellType, POISingleCellEvent)
typealias POICellActionRequest = insert(TPPNewPoiCardCellType) | remove(TPPNewPoiCardCellType)

protocol POICellDelegate: AnyObject
├── poiCardOnHeightChange()
├── poiCardDidTapUnlockParking()
├── poiCardDidTapParkingPrediction()
├── poiCardDidTapFuelDetails(suggestion:)
└── poiCardDidTapLoadDetails(loadInfo:address:suggestion:)
```

---

## 3. DATA LAYER

### 3.1 Cell Manager Hierarchy

**Base Implementation:** `Data/Providers/BasePOICardCellManager.swift`

```
@MainActor class BasePOICardCellManager: POICardCellManaging
├── cellProvidersMap: [TPPNewPoiCardCellType: POICellProviding]
├── viewModelRegistry: TPPPOIViewModelRegistry (type-safe registry)
├── dependencyRegistry: TPPNewPoiProviderDependencyRegistry
└── delegate: POICellDelegate { didSet: propagate to all providers }

Methods:
├── buildInitialCells(for:context:) -> [TPPNewPoiCardCellType]
│   └── Returns empty, overridden in subclasses
├── insertPosition(for:in:) -> Int
│   └── Uses priorityOrder to determine insertion point
├── start(with:context:) -> AnyPublisher<POICellActionRequest, Never>
│   ├── Reset registries
│   ├── Setup dependencies (overridable)
│   ├── Setup ViewModels for providers
│   ├── Start all unique providers
│   ├── Handle cell state events (dataLoaded/dataEmpty -> insert/remove)
│   └── Batch events by 0.4s
├── handleSingleCellEvent(_:for:) -> POICellActionRequest?
│   └── Convert POISingleCellEvent to insert/remove requests
├── setupViewModels(for:adapter:context:)
│   └── Generic ViewModel setup via POIViewModelCellProviding protocol
└── registerAllCells(in:)
    └── Deduplicate providers and register
```

**Subclass 1:** `FacilityCellManager`
```
priorityOrder: [.info, .rating, .tag, .facilityAvgTime]

Cells:
├── .info → FacilityInfoCellProvider
├── .rating → FacilityRatingCellProvider (if rating exists)
├── .tag → TagsCellProvider
├── .facilityAvgTime → FacilityAvgTimeCellProvider
└── .stopOptions → StopOptionsCellProvider (if enabled)
```

**Subclass 2:** `PlaceCellManager`
```
priorityOrder: [.info, .rating, .tag, .promotionalInfo, .fuelDeals, .parkingState, .advertisement]

Cells:
├── .info → InfoCellProvider
├── .rating → RatingCellProvider (if rating exists)
├── .promotionalInfo → PromotionalInfoCellProvider (if promoMessage)
├── .parkingState → ParkingPredictionCellProvider (if hasParkingState)
├── .fuelDeals → FacilityFuelDealsCellProvider
├── .advertisement → AdvertisementCellProvider
├── .tag → TagsCellProvider
└── .stopOptions → StopOptionsCellProvider (if enabled)

Dependencies:
└── TagsCellProvider depends on FuelDeals dataLoaded event
```

**Subclass 3:** `NonFacilityCellManager`
```
priorityOrder: [.info, .nonFacilityFuelDeals, .nonFacilityNearbyLoads, .coordinates]

Cells:
├── .info → InfoCellProvider
├── .nonFacilityFuelDeals → FuelDealsCellProvider
├── .nonFacilityNearbyLoads → NearbyLoadsCellProvider
└── .coordinates → CoordinatesCellProvider
```

### 3.2 Cell Provider Hierarchy

**Generic Base:** `Data/Providers/CellProvider/BaseCellProvider.swift`

```
@MainActor class BaseCellProvider<DataProvider, UIProvider>: POICellProviding, POIViewModelCellProviding
where DataProvider: CellDataProvider, UIProvider: CellUIProvider,
      DataProvider.DataModel == UIProvider.DataModel

├── typealias CellType = UIProvider.CellType
├── typealias ViewModel = DataProvider.ViewModel
├── cellType: TPPNewPoiCardCellType (must override)
├── cellClass: AnyClass
├── delegate: POICellDelegate?
├── viewModel: ViewModel? { didSet: sync with dataProvider }
├── dataProvider: DataProvider
├── uiProvider: UIProvider
└── dummyCell: CellType (for height calculation)

Methods:
├── createViewModel(adapter:context:) -> ViewModel?
│   └── Delegates to dataProvider
├── start(with:context:) -> AnyPublisher<POICellStateUpdate, Never>
│   └── Delegates to dataProvider
├── dequeueAndConfigure(...) -> UITableViewCell
│   ├── Dequeue cell
│   ├── Get data from dataProvider.getData()
│   └── Configure via uiProvider.configureCell(_:with:context:)
├── requiredHeight(...) -> CGFloat
│   ├── Get data from dataProvider.getData()
│   └── Return uiProvider.cellHeight(for:width:context:)
└── registerCell(in:)
    └── uiProvider.registerCell(in:)
```

**Concrete Implementations (all final classes extending BaseCellProvider):**
- `FuelDealsCellProvider`
- `PlaceRatingCellProvider`
- `FacilityRatingCellProvider`
- `PromotionalInfoCellProvider`
- `CoordinatesCellProvider`
- `InfoCellProvider`
- `TagsCellProvider`
- `FacilityAvgTimeCellProvider`
- `ParkingPredictionCellProvider`
- `RatingCellProvider`
- `StopOptionsCellProvider`
- `NearbyLoadsCellProvider`
- `AdvertisementCellProvider`
- `FacilityFuelDealsCellProvider`
- `FacilityInfoCellProvider`

### 3.3 Factory

**File:** `Data/Providers/POICardProviderFactory.swift`
```
struct POICardProviderFactory
└── @MainActor static createCardCellManager(for poi: POIDataAdapter) -> POICardCellManaging
    ├── if poi is SuggestionPOIAdapter → NonFacilityCellManager
    ├── if poi.type == .facility → FacilityCellManager
    └── else (Place-based) → PlaceCellManager
```

### 3.4 Services

**File:** `Data/Services/NonFacilityNetworkService.swift`
```
final class NonFacilityNetworkService: NonFacilityNetworkServiceProtocol
├── network: TPNetwork
└── Methods:
    ├── fetchFuelDiscount(coordinate:) async throws -> TPFuelDiscountFromSearchModel?
    └── fetchLoadsAggregation(fromLocation:toLocation:) async throws -> TPPLoadListInfoModel?
```

**File:** `Data/Services/SharedControllerLocationAdapter.swift`
```
class SharedControllerLocationAdapter: LocationServiceProtocol
├── currentLocation: CLLocation?
└── isLocationAvailable() -> Bool
```

**Additional Services (Domain/Services):**
- `FacilityInfoService` - Fetch facility details
- `TagsNetworkService` - Fetch POI tags
- `RatingInfoService` - Fetch rating data
- `ParkingPredictionNetworkService` - Fetch parking predictions
- `FuelDealsNetworkService` - Fetch fuel deals
- `FuelDealsAnalyticsService` - Analytics tracking
- `FacilityDetentionService` - Detention time info

---

## 4. VIEW LAYER

### 4.1 Main Card View

**File:** `View/TPPNewPoiCardView.swift`

```
class TPPNewPoiCardView: TPPDraggableView, SearchPlaceResultViewEventProtocol

Data:
├── poiAdapter: POIDataAdapter?
├── place: ExtendedPlace? (shadow)
├── facility: TPPFacility? (shadow)
├── shouldShowStopOptions: Bool
├── actionConfiguration: POIActionConfiguration
├── contentView: TPPNewPoiCardContentView
├── buttonsView: TPPPinCardBottomButtonsView
└── bottomCoverView: UIView

Lifecycle:
├── configure(place:source:)
│   └── Creates PlaceDataAdapter and calls configure(adapter:)
├── configure(facility:)
│   └── Creates FacilityDataAdapter and calls configure(adapter:)
├── configure(suggestion:place:source:)
│   └── Creates SuggestionDataAdapter and calls configure(adapter:)
└── configure(adapter:)
    └── Sets poiAdapter and updates contentView

Callbacks:
├── dismissHandler: (Bool) -> Void          // manually dismissed?
├── tapHandler: (ExtendedPlace, [StatusHistory]?, TPPLoadingDockStatusHistory?) -> Void
├── routeClickCallback: (ExtendedPlace) -> Void
├── clickAddToTripCallback: (HereMapSuggestion) -> Void
├── removeFaciltiyFromTripCallback: (Int) -> Void
├── saveClickCallback: (TPHomeAddressModel?, Bool) -> Void
├── gotoLoadsCallback: (TPPLoadListInfoModel?, String?, HereMapSuggestion?) -> Void
├── gotoWeatherCallback: (String) -> Void
├── gotoFuelCallback: (HereMapSuggestion) -> Void
├── clickZoomButtonAction: (TPZoomSelectStatus, CGFloat?) -> Void
├── onAddToTrip: (HereMapSuggestion) -> Void
├── onAddToTripWithOptions: (HereMapSuggestion, TPPTripPlanStopModel?) -> Void
├── onQuickAddTrip: () -> Void
├── onStopOptionsReady: (TPPTripPlanStopModel?) -> Void
└── ... (facility-specific callbacks)

Methods:
├── show(in:animated:height:completion:)
├── closeCard(manually:)
└── cleanup()
```

### 4.2 Content View

**File:** `View/TPPNewPoiCardContentView.swift` (+ extensions)

```
class TPPNewPoiCardContentView: UITableViewController
├── contentViewModel: TPPNewPoiCardContentViewModel
├── poiAdapter: POIDataAdapter
├── context: POICardContext
├── delegate: POICellDelegate
└── callbacks:
    ├── onContentHeightChanged: () -> Void
    ├── onFuelDetailsTapped: (HereMapSuggestion) -> Void
    └── onLoadsDetailsTapped: (TPPLoadListInfoModel?, String?, HereMapSuggestion?) -> Void

UITableViewDataSource/Delegate:
├── numberOfRows(inSection:) = contentViewModel.cellTypes.count
├── cellForRow(at:) = contentViewModel.dequeueCell(...)
├── heightForRow(at:) = provider.requiredHeight(...)
└── willDisplay/didEndDisplaying for cell lifecycle

ViewModel Setup:
├── init(adapter: POIDataAdapter, context: POICardContext)
│   ├── Creates contentViewModel
│   ├── Registers all cells
│   └── Observes cellItems changes (reload table)
└── Observes lastReloadedTypes (reload specific rows)
```

### 4.3 Cell Types

**Defined in:** `Model/TPPNewPoiCardModel.swift`

```
enum TPPNewPoiCardCellType
├── info                        // Basic POI info (name, address)
├── rating                      // Rating/reviews
├── tag                         // Tags/amenities
├── promotionalInfo             // Promo message
├── parkingState                // Parking prediction
├── fuelDeals                   // Fuel deals
├── banner                      // Banner ads
├── advertisement               // Ad content
├── nonFacilityFuelDeals        // NonFacility-specific fuel
├── nonFacilityNearbyLoads      // NonFacility-specific loads
├── coordinates                 // Lat/lon display
├── facilityAvgTime             // Facility avg service time
└── stopOptions                 // Trip stop options picker
```

### 4.4 View Models

**File:** `ViewModels/TPPNewPoiCardContentViewModel.swift`

```
@MainActor final class TPPNewPoiCardContentViewModel: ObservableObject

State:
├── @Published cellItems: [TPPNewPoiCardCellType]
├── @Published lastReloadedTypes: [TPPNewPoiCardCellType]
└── tempTypes: [TPPNewPoiCardCellType] (for pre-calculation)

Dependencies:
├── poiAdapter: POIDataAdapter
├── poiCardCellManager: POICardCellManaging
└── context: POICardContext

Initialization:
├── setupInitialCellTypes() → cellItems from manager.buildInitialCells()
└── startCellProviders() → Collect manager events by 0.4s window

Event Handling:
└── handleBatchCellActionRequests([POICellActionRequest])
    ├── Track inserts/removes
    ├── Identify reloads (in both original and new set)
    ├── Sort by priority
    └── Update cellItems and lastReloadedTypes

Methods:
├── cellProvider(for:) -> POICellProviding?
├── registerAllCells(in:)
├── dequeueCell(for:in:at:) -> UITableViewCell
├── contentHeight(for:isPrecalculation:) -> CGFloat
├── heightToCell(_:for:) -> CGFloat?
└── getStopOptionsModel() -> TPPTripPlanStopModel?
```

**ViewModel Examples:**

**`ViewModels/NonFacilityFuelViewModel.swift`**
```
@MainActor final class NonFacilityFuelViewModel: ObservableObject
├── networkService: NonFacilityNetworkServiceProtocol
├── @Published fuelData: TPFuelDiscountFromSearchModel?
├── @Published isLoading: Bool
├── @Published error: Error?
├── loadFuel(coordinate:) async
└── Task-based async with cancellation support
```

**`ViewModels/NonFacilityLoadsViewModel.swift`**
```
@MainActor final class NonFacilityLoadsViewModel: ObservableObject
├── networkService: NonFacilityNetworkServiceProtocol
├── locationService: LocationServiceProtocol
├── @Published loadsData: TPPLoadListInfoModel?
├── @Published isLoading: Bool
├── @Published error: Error?
├── loadLoads(fromLocation:) async
└── Requires location availability check
```

**`ViewModels/InfoViewModel.swift`** (Protocol-based wrapper)
```
@MainActor protocol InfoViewModel: ObservableObject
├── state: POIInfoState
├── displayTitle: String
├── displaySubtitle: String
└── loadInfo()

@MainActor class InfoViewModelWrapper: ObservableObject
├── wrappedVM: any InfoViewModel
├── Observes state from concrete implementations:
│   ├── TPPFacilityInfoAddressViewModel
│   └── TPPlaceInfoViewModel
└── Provides unified state access
```

**Other ViewModels:**
- `FacilityAvgTimeViewModel` - Service time estimates
- `FuelDealsViewModel` - Facility fuel deals
- `ParkingPredictionViewModel` - Parking availability
- `TagsViewModel` - POI amenities/tags
- `TPPPoiRatingViewModel` - Rating/review data
- `TPPFacilityDetentionViewModel` - Detention times
- `TPPFacilityInfoAddressViewModel` - Facility info
- `TPPlaceInfoViewModel` - Place info
- `NonFacilityContentViewModel` - NonFacility aggregation

### 4.5 Bottom Buttons View

**File:** `View/TPPPinCardBottomButtonsView.swift`

```
class TPPPinCardBottomButtonsView
├── Displays action buttons (Add to Trip, Save, Route, etc.)
├── Adapts based on POI type
└── Handles button taps with callbacks
```

### 4.6 Fuel Deals Views

**Directory:** `View/TPPFuelDealsView/`
- `TPPNewPoiCardFuelDealsView.swift` - Main fuel deals display
- `TPPNewPoiCardFuelDealsContainerView.swift` - Container
- `TPPNewPoiCardFuelDealsListItemView.swift` - List items
- `TPPNewPoiCardPinFuelReferView.swift` - Reference/promo

### 4.7 Action Providers

**Directory:** `View/POIButtonListView/Data/Providers/`
- `POIActionProviderFactory.swift` - Creates action providers by POI type
- `POIActionAppearanceFactory.swift` - UI styling
- `TruckStopActionProvider.swift`
- `FacilityActionProvider.swift`
- `NonFacilityActionProvider.swift`
- `WeighStationActionProvider.swift`
- `ParkingActionProvider.swift`

---

## 5. DATA FLOW & LIFECYCLE

### 5.1 Entry Points (Integration)

**File:** `TruckerPath/TPP/TPPGoogleMap/TPPTripSelectStopController+NewPoiCard.swift`

```
Extension on TPPTripSelectStopController

Methods:
├── showPOICardVersionB(poiId:targetStop:)
│   ├── Fetch place from POIDBKit
│   ├── Create TPPNewPoiCardView with config
│   ├── Set callbacks (zoom, tap, dismiss, etc.)
│   ├── configure(place:)
│   └── show(in:animated:height:)
│
└── showNonFacilityPOICardVersionB(suggestion:model:source:)
    ├── Create TPPNewPoiCardView
    ├── Set zoom/fuel/loads callbacks
    ├── Set tapHandler for detail navigation
    └── configure(suggestion:place:source:)
```

### 5.2 Card Configuration Flow

```
1. TPPTripSelectStopController
   └── showPOICardVersionB(poiId:)
       └── TPPNewPoiCardView.configure(place:)
           └── PlaceDataAdapter(place:)
               └── TPPNewPoiCardView.configure(adapter:)
                   └── contentView.configure(adapter:, context:)
                       └── TPPNewPoiCardContentViewModel(poi:, context:)
                           └── POICardProviderFactory.createCardCellManager(for:)
                               ├── FacilityCellManager (if facility)
                               ├── PlaceCellManager (if place-based)
                               └── NonFacilityCellManager (if suggestion)
```

### 5.3 ViewModel Startup Sequence

```
TPPNewPoiCardContentViewModel.init()
├── 1. setupInitialCellTypes()
│   └── cellItems = manager.buildInitialCells(for:, context:)
│       └── Returns initial cells based on POI data (rating, promo, etc.)
│
├── 2. startCellProviders()
│   └── manager.start(with:, context:)
│       ├── viewModelRegistry.removeAll()
│       ├── manager.setupDependencies()
│       ├── setupViewModels(for:)
│       │   └── For each provider implementing POIViewModelCellProviding:
│       │       ├── Check if ViewModel exists in registry
│       │       ├── If not, create via provider.createViewModel(adapter:, context:)
│       │       └── Store in registry
│       ├── Start all unique providers
│       │   └── provider.start(with:, context:)
│       │       └── @Published dataProvider properties trigger emissions
│       └── Collect events into batches (0.4s window)
│
└── 3. handleBatchCellActionRequests([])
    ├── When providers emit dataLoaded/dataEmpty
    ├── Convert to POICellActionRequest (insert/remove)
    ├── Update cellItems
    └── Notify cell reloads via lastReloadedTypes
```

### 5.4 Reactive Update Flow (Example: NonFacility Fuel)

```
FuelDealsCellProvider
└── DataProvider: Creates/holds NonFacilityFuelViewModel
    └── UI Provider: Uses FuelDealsViewModel data for cell config

NonFacilityFuelViewModel.loadFuel(coordinate:)
├── Set isLoading = true
├── Fetch via networkService.fetchFuelDiscount(coordinate:)
├── On success: fuelData = model (if hasFuelDeals)
├── @Published trigger cell provider's start() publisher
└── Cell provider emits POISingleCellEvent.dataLoaded
    └── Manager converts to POICellActionRequest.insert(.nonFacilityFuelDeals)
        └── ContentViewModel adds cell to cellItems
            └── TableView reloads
```

### 5.5 Presentation/Dismissal

**Show Card:**
```
TPPNewPoiCardView.show(in:, animated:, height:, completion:)
├── Add to parentView
├── Animate slide-up
└── Call completion()
```

**Close Card:**
```
TPPNewPoiCardView.closeCard(manually:)
├── Call dismissHandler(manually)
└── Remove from view
```

**Cleanup on Dismiss:**
```
TPPNewPoiCardView.cleanup()
├── buttonsView.delegate = nil
├── All callbacks = nil
└── contentView.onContentHeightChanged = nil
```

---

## 6. KEY CLASS RELATIONSHIPS

### 6.1 Composition Diagram

```
TPPNewPoiCardView
├── contentView: TPPNewPoiCardContentView (UITableViewController)
│   ├── contentViewModel: TPPNewPoiCardContentViewModel
│   │   ├── poiCardCellManager: POICardCellManaging (FacilityCellManager | PlaceCellManager | NonFacilityCellManager)
│   │   │   ├── cellProvidersMap: [TPPNewPoiCardCellType: POICellProviding]
│   │   │   │   ├── FuelDealsCellProvider
│   │   │   │   │   ├── dataProvider: (CellDataProvider)
│   │   │   │   │   │   └── viewModel: FuelDealsViewModel (NonFacilityFuelViewModel)
│   │   │   │   │   │       └── networkService: NonFacilityNetworkServiceProtocol
│   │   │   │   │   └── uiProvider: (CellUIProvider)
│   │   │   │   ├── InfoCellProvider
│   │   │   │   └── ... (other providers)
│   │   │   ├── viewModelRegistry: TPPPOIViewModelRegistry
│   │   │   └── dependencyRegistry: TPPNewPoiProviderDependencyRegistry
│   │   ├── poiAdapter: POIDataAdapter (PlaceDataAdapter | FacilityDataAdapter | SuggestionDataAdapter)
│   │   └── context: POICardContext
│   └── UITableViewDataSource/Delegate
│       ├── cellForRow → provider.dequeueAndConfigure()
│       └── heightForRow → provider.requiredHeight()
├── buttonsView: TPPPinCardBottomButtonsView
└── callbacks: ...
```

### 6.2 Data Adapter Specialization

```
POIDataAdapter (protocol)
├── PlaceDataAdapter
│   └── ExtendedPlace
│       ├── .type: TPType
│       ├── .rating: Float?
│       ├── .promoMessage: String?
│       ├── .hasStatus: Bool (parking)
│       └── .reservedParking: Bool
├── FacilityDataAdapter
│   └── TPPFacility
│       ├── .title: String
│       ├── .address: String
│       ├── .rating: Float?
│       └── .reviewNum: Int?
└── SuggestionDataAdapter
    └── HereMapSuggestion
        ├── .title: String
        ├── .vicinity: String
        └── .category: String (infer type)
```

### 6.3 Provider Composition

```
BaseCellProvider<DataProvider, UIProvider>
├── Associates:
│   ├── DataProvider (CellDataProvider protocol)
│   │   ├── ViewModel: (type alias)
│   │   ├── DataModel: (type alias)
│   │   ├── getData() -> DataModel
│   │   ├── start(with:context:) -> Publisher
│   │   └── createViewModel(adapter:context:) -> ViewModel?
│   └── UIProvider (CellUIProvider protocol)
│       ├── CellType: (type alias)
│       ├── DataModel: (type alias)
│       ├── configureCell(_:with:context:)
│       ├── cellHeight(for:width:context:) -> CGFloat
│       └── registerCell(in:)
└── Implements POICellProviding & POIViewModelCellProviding
```

---

## 7. VIEWMODEL RESPONSIBILITIES

### 7.1 Content ViewModel (Orchestrator)
- **Owns:** Cell list state, cell provider delegation
- **Manages:** Lifecycle of all cell providers
- **Triggers:** Table updates on cell add/remove/reload
- **Height Calculations:** Pre-calculation for UI layout
- **Stop Options:** Query stop model from provider if present

### 7.2 Data Provider ViewModels
- **Owns:** Business logic for specific cell data
- **Manages:** Network calls, async state, error handling
- **Publishes:** @Published properties trigger cell updates
- **Lifecycle:** Created once per POI card show, stored in registry

### 7.3 Example: NonFacilityFuelViewModel
- **Input:** Coordinate from POI
- **Processing:** Fetch fuel deals via API
- **Output:** @Published fuelData, isLoading, error
- **Trigger:** Cell provider watches these properties
- **Cleanup:** Task cancellation on deinit

---

## 8. CONTEXT FLOW

**POICardContext** carries execution environment:
```
struct POICardContext
├── parentViewController: UIViewController? (for nav)
├── shouldShowStopOptions: Bool (mode: picker vs quick-add)
├── venueSource: SearchPlaceResultEvent.Source? (analytics)
├── searchViewType: SearchPlaceResultViewEvent.ViewType? (analytics)
└── eventLogger: SearchPlaceResultViewEventProtocol? (logging)
```

Passed through entire hierarchy for consistent behavior.

---

## 9. CELL TYPES & PROVIDER MAPPING

| Cell Type | Manager(s) | Provider Class | ViewModel |
|-----------|-----------|---|---|
| `.info` | All | InfoCellProvider | TPPlaceInfoViewModel / TPPFacilityInfoAddressViewModel |
| `.rating` | Place, Facility | RatingCellProvider / FacilityRatingCellProvider | TPPPoiRatingViewModel |
| `.tag` | Place, Facility | TagsCellProvider | TagsViewModel (depends on fuelDeals) |
| `.promotionalInfo` | Place | PromotionalInfoCellProvider | InfoViewModel wrapper |
| `.parkingState` | Place | ParkingPredictionCellProvider | ParkingPredictionViewModel |
| `.fuelDeals` | Place | FacilityFuelDealsCellProvider | FuelDealsViewModel |
| `.advertisement` | Place | AdvertisementCellProvider | (static/no VM) |
| `.nonFacilityFuelDeals` | NonFacility | FuelDealsCellProvider | NonFacilityFuelViewModel |
| `.nonFacilityNearbyLoads` | NonFacility | NearbyLoadsCellProvider | NonFacilityLoadsViewModel |
| `.coordinates` | NonFacility | CoordinatesCellProvider | (static/no VM) |
| `.facilityAvgTime` | Facility | FacilityAvgTimeCellProvider | FacilityAvgTimeViewModel |
| `.stopOptions` | All | StopOptionsCellProvider | (UI-driven) |

---

## 10. INTEGRATION POINTS

### 10.1 From TPPTripSelectStopController
- Calls `showPOICardVersionB(poiId:)` or `showNonFacilityPOICardVersionB(suggestion:)`
- Receives callbacks: `tapHandler`, `dismissHandler`, `onStopOptionsReady`, `onAddToTripWithOptions`
- Handles zoom, fuel filter, loads view navigation

### 10.2 Parent Callbacks
- **onTapHandler:** Navigate to detail view
- **onQuickAddTrip:** Add with default stop (type=1/Break, dwellMin=30)
- **onAddToTripWithOptions:** Add with custom stop from picker
- **dismissHandler:** Cleanup card reference, re-enable UI
- **clickZoomButtonAction:** Adjust map zoom
- **gotoFuelCallback / gotoLoadsCallback:** Navigate to filters/details

### 10.3 Database Access
- `POIDBKit.getPlaceBy(id:)` - Fetch place details
- `network.getFacility(facilityId:)` - Fetch facility details

### 10.4 Services Called
- `TPNetwork.tpFuelDiscountFromSearchcardAsync()` - Fuel deals
- `TPNetwork.searchLoadsAggregationAsync()` - Loads
- `DataServiceKit.getDistanceTimeEstimate()` - Distance/time
- `UserDefaults` - Distance display format preference

---

## 11. UNRESOLVED QUESTIONS

1. **Multi-Cell Providers:** `BaseMultiCellProvider` and `NonFacilityMultiCellProvider` are defined but architecture uses single-cell providers exclusively. Are these deprecated or for future use?

2. **Dependency Registry:** `TPPNewPoiProviderDependencyRegistry` enables cell dependencies (e.g., Tags depends on FuelDeals). What other dependencies exist beyond this one example?

3. **Old Card Coexistence:** How does the new card coexist with old POI card infrastructure? Are there feature flags to control version selection?

4. **CellProvider vs UIProvider/DataProvider:** The actual `CellDataProvider` and `CellUIProvider` protocol definitions are not visible in initial read. These would clarify composition fully.

5. **POIActionConfiguration:** Used in card init but not explored. Controls what button actions are available?

6. **ViewModelRegistry Type Safety:** `TPPPOIViewModelRegistry` provides type-safe access. How does it handle multiple ViewModel types without explicit registration?

---

## 12. DESIGN PATTERNS (10 Patterns)

### Categorized

| Category | Pattern | Where |
|----------|---------|-------|
| Creational | **Factory** | `POICardProviderFactory`, `POIActionProviderFactory` |
| Creational | **Registry** | `TPPPOIViewModelRegistry` — type-safe heterogeneous ViewModel storage |
| Structural | **Adapter** | `PlaceDataAdapter`, `FacilityDataAdapter`, `SuggestionDataAdapter` |
| Structural | **Protocol Composition** | 6 protocols → `POIDataAdapter` |
| Structural | **Generic Type Composition** | `BaseCellProvider<DataProvider, UIProvider>` |
| Behavioral | **Strategy** | CellManagers choose different cell sets per POI type |
| Behavioral | **Template Method** | `BasePOICardCellManager.start()` → subclass overrides `buildInitialCells()`, `setupDependencies()` |
| Behavioral | **Observer / Reactive** | Combine publishers + @Published → UI updates |
| Behavioral | **Coordinator** | `NewPOICardCoordinating` protocol — card lifecycle |
| Behavioral | **Delegate** | `POICellDelegate` + 15+ callbacks on `TPPNewPoiCardView` |

---

## 13. SOLID COMPLIANCE

### Overview

| Principle | Score | Assessment |
|-----------|-------|------------|
| **S** — Single Responsibility | ✅ 80% | Each provider handles 1 cell; DataProvider = data only, UIProvider = render only |
| **O** — Open/Closed | ✅ 95% | Add new cell = create provider + register in manager, zero changes to existing code |
| **L** — Liskov Substitution | ✅ 85% | All 3 adapters work through `POIDataAdapter` without breaking contract |
| **I** — Interface Segregation | ✅ 95% | 6 small protocols instead of 1 fat one; `FacilityAdapter` not forced to implement `POIPromotional` |
| **D** — Dependency Inversion | ⚠️ 50% | Protocols exist but no DI container; CellManagers create providers directly |

### Details with Concrete Examples

---

**S — Single Responsibility** ✅ 80%

> "Mỗi class chỉ có 1 lý do để thay đổi"

**Cách áp dụng:** Tách 1 cell thành 3 phần riêng biệt, mỗi phần chỉ lo 1 việc.

```
Ví dụ: FuelDealsCellProvider

TRƯỚC (nếu vi phạm SRP — 1 class làm hết):
┌─────────────────────────────────────┐
│ FuelDealsCell                       │
│ ├── fetchFuelDiscount() ← network  │  3 lý do thay đổi:
│ ├── configureUI()       ← UI       │  1. API thay đổi
│ └── cellHeight()        ← layout   │  2. Design thay đổi
└─────────────────────────────────────┘  3. Layout thay đổi

SAU (áp dụng SRP — tách 3 class):
┌──────────────────────────┐
│ FuelDealsDataProvider     │ ← Chỉ lo: gọi API, xử lý data
│ ├── createViewModel()     │    Thay đổi khi: API response đổi
│ └── getData() → DataModel │
└──────────────────────────┘
┌──────────────────────────┐
│ FuelDealsUIProvider       │ ← Chỉ lo: render cell
│ ├── configureCell()       │    Thay đổi khi: design đổi
│ └── cellHeight()          │
└──────────────────────────┘
┌──────────────────────────┐
│ BaseCellProvider<D, U>    │ ← Chỉ lo: nối D + U lại
│ └── dequeueAndConfigure() │    Thay đổi khi: lifecycle đổi
└──────────────────────────┘
```

**Lợi ích thực tế:** Designer muốn đổi UI fuel deals → chỉ sửa `FuelDealsUIProvider`, không đụng vào logic fetch data.

---

**O — Open/Closed** ✅✅ 95% (strongest)

> "Mở cho mở rộng, đóng cho sửa đổi"

**Cách áp dụng:** Thêm cell type mới mà KHÔNG sửa bất kỳ file nào đang hoạt động.

```
Ví dụ: PM yêu cầu thêm cell "Weather Info" vào POI card

Bước 1 — Tạo data provider (file MỚI):
┌──────────────────────────────────────┐
│ struct WeatherDataProvider            │
│   : CellDataProvider                  │
│ ├── typealias ViewModel = WeatherVM   │
│ ├── typealias DataModel = WeatherData │
│ ├── createViewModel() → WeatherVM     │
│ └── getData() → WeatherData           │
└──────────────────────────────────────┘

Bước 2 — Tạo UI provider (file MỚI):
┌──────────────────────────────────────┐
│ struct WeatherUIProvider              │
│   : CellUIProvider                    │
│ ├── configureCell(_:, with:)          │
│ └── cellHeight() → CGFloat            │
└──────────────────────────────────────┘

Bước 3 — Alias (file MỚI):
  typealias WeatherCellProvider = BaseCellProvider<WeatherDataProvider, WeatherUIProvider>

Bước 4 — Đăng ký vào PlaceCellManager:
  priorityOrder += [.weather]

KHÔNG SỬA:
  ✗ BaseCellProvider      ← không đụng
  ✗ ContentViewModel      ← không đụng
  ✗ ContentView           ← không đụng
  ✗ Các provider khác     ← không đụng
```

**Lợi ích thực tế:** Thêm feature mới không có risk break feature cũ.

---

**L — Liskov Substitution** ✅ 85%

> "Object con thay thế object cha mà chương trình vẫn chạy đúng"

**Cách áp dụng:** 3 loại POI khác nhau, nhưng code xử lý chỉ cần biết `POIDataAdapter`.

```
Ví dụ: Factory nhận bất kỳ adapter nào, luôn trả về CellManager hợp lệ

// Factory KHÔNG CẦN BIẾT concrete type bên trong
func process(poi: POIDataAdapter) {
    let manager = POICardProviderFactory.createCardCellManager(for: poi)
    let cells = manager.buildInitialCells(for: poi, context: ctx)
    // ^ Luôn hoạt động đúng dù poi là Place, Facility, hay Suggestion
}

PlaceDataAdapter:
├── rating = place.rating          ✅ Trả Float? đúng contract
├── type = place.type              ✅ Trả TPType đúng contract
└── isFuelStation = (type == .fuel)✅ Trả Bool đúng contract

FacilityDataAdapter:
├── rating = facility.rating       ✅ Trả Float? đúng contract
├── type = .facility               ✅ Trả TPType đúng contract
└── isFuelStation = false          ✅ Trả Bool đúng contract

SuggestionDataAdapter:
├── rating = nil                   ✅ Trả Float? đúng contract (nil ok)
├── type = inferred from category  ✅ Trả TPType đúng contract
└── isFuelStation = computed       ✅ Trả Bool đúng contract

KHÔNG CÓ adapter nào:
  ✗ throw "not implemented"
  ✗ return fatalError()
  ✗ crash khi gọi protocol method
```

**Lợi ích thực tế:** Thêm data source mới (ví dụ: Google Places API) → chỉ cần tạo `GooglePlaceDataAdapter` conform `POIDataAdapter`, toàn bộ card system tự hoạt động.

---

**I — Interface Segregation** ✅✅ 95% (strongest)

> "Client không bị ép phụ thuộc vào method mà nó không dùng"

**Cách áp dụng:** Tách 1 protocol lớn thành 6 protocols nhỏ.

```
Ví dụ: FacilityDataAdapter KHÔNG CẦN promotion

NẾU VI PHẠM ISP (1 protocol béo):
┌──────────────────────────────────┐
│ protocol POIDataAdapter          │
│ ├── rating: Float?               │ ← Facility cần ✅
│ ├── type: TPType                 │ ← Facility cần ✅
│ ├── isFuelStation: Bool          │ ← Facility cần ✅
│ ├── hasPromo: Bool               │ ← Facility KHÔNG CẦN ❌
│ ├── promoMessage: String?        │ ← Facility KHÔNG CẦN ❌
│ └── reservedParking: Bool        │ ← Facility KHÔNG CẦN ❌
└──────────────────────────────────┘
→ FacilityDataAdapter phải implement hasPromo, promoMessage, reservedParking
→ Trả về dummy values (false, nil, false) → code bẩn, dễ bug

ĐÚNG ISP (6 protocols nhỏ):
┌─────────────────────┐
│ POIDisplayData       │ rating, reviewCount
│ POITypeData          │ type
│ POICommonFeatures    │ isFuelStation, hasParkingState
│ POIPresentation      │ supportsGradient
└─────────────────────┘
  ↑ FacilityAdapter conform 4 protocols này ✅

┌─────────────────────┐
│ POIPromotional       │ hasPromo, promoMessage
│ POIParkingReservable │ reservedParking
└─────────────────────┘
  ↑ Chỉ PlaceAdapter conform thêm 2 protocols này ✅
  ↑ FacilityAdapter KHÔNG cần implement → sạch ✅

Code kiểm tra:
  if let promo = poi as? POIPromotional, promo.hasPromo {
      // Chỉ Place mới vào đây, Facility tự động skip
  }
```

**Lợi ích thực tế:** Thêm capability mới (ví dụ: `POIBookmarkable`) → chỉ adapter nào cần mới adopt, không ảnh hưởng adapter khác.

---

**D — Dependency Inversion** ⚠️ 50% (weakest)

> "Module cấp cao không phụ thuộc module cấp thấp. Cả hai phụ thuộc abstraction."

**Phần ĐÃ áp dụng** ✅:
```
ContentViewModel → POICardCellManaging (protocol)
                   ↑ không biết PlaceCellManager hay FacilityCellManager

CellManager → POICellProviding (protocol)
              ↑ không biết InfoCellProvider hay FuelDealsCellProvider

DataProvider → NonFacilityNetworkServiceProtocol (protocol)
               ↑ không biết NonFacilityNetworkService concrete class
```

**Phần CHƯA áp dụng** ⚠️:
```
NẾU ÁP DỤNG ĐẦY ĐỦ DIP:
┌─────────────────────────────────────────────────────────┐
│ // CellManager nhận providers từ bên ngoài (injection)  │
│ class PlaceCellManager {                                 │
│     init(providers: [POICellProviding],                  │
│          networkService: NonFacilityNetworkServiceProtocol│
│     ) { ... }                                            │
│ }                                                        │
│                                                          │
│ // Test có thể inject mock:                              │
│ let mockNetwork = MockNetworkService()                   │
│ let manager = PlaceCellManager(providers: [...],         │
│                                networkService: mockNet)  │
└─────────────────────────────────────────────────────────┘

THỰC TẾ HIỆN TẠI (tạo trực tiếp bên trong):
┌─────────────────────────────────────────────────────────┐
│ class PlaceCellManager {                                 │
│     func buildInitialCells() {                           │
│         let infoProvider = InfoCellProvider()  ← hard-coded│
│         let fuelProvider = FuelDealsCellProvider() ← hard │
│         ...                                              │
│     }                                                    │
│ }                                                        │
│                                                          │
│ // Test không thể inject mock → khó unit test            │
└─────────────────────────────────────────────────────────┘
```

**Hệ quả thực tế:** Unit test CellManager phải chạy cùng real providers + real network → chậm, flaky. Nếu inject được → test nhanh, reliable.

---

### Overall: ~81%

| Principle | Highlight |
|-----------|-----------|
| **S** | Tách DataProvider / UIProvider / BaseCellProvider = 3 concerns riêng biệt |
| **O** | Thêm cell mới = tạo files mới, KHÔNG sửa code cũ |
| **L** | 3 adapters thay thế nhau qua protocol, zero surprises |
| **I** | 6 protocols nhỏ, adapter chỉ adopt cái nó cần |
| **D** | Protocols có nhưng thiếu DI container → khó test |

ISP + OCP are standout strengths. DI is the main gap — improving it would require project-wide DI framework adoption.

---

## SUMMARY

**TPPNewPoiCard is a sophisticated reactive card system:**
- **3-Layer Architecture:** Domain (adapters), Data (managers/providers), View (UI + VMs)
- **Protocol Composition:** Flexible POI data modeling via protocol inheritance
- **Generic Cell Providers:** Type-safe composition of data + UI logic
- **Reactive Updates:** Combine-based event streaming with batching
- **Task-Based Async:** Modern async/await with cancellation support
- **Multi-POI Support:** Seamless handling of Place, Facility, Suggestion via adapter pattern
- **Extensible:** New cell types added by creating new providers without touching managers
- **Context-Driven:** Consistent POICardContext for analytics/logging/environment

**Key Innovation:** Provider dependencies allow cells to react to other cells' data state (e.g., Tags conditional on Fuel Deals).
