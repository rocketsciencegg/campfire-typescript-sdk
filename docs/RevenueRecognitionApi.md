# RevenueRecognitionApi

All URIs are relative to *https://api.meetcampfire.com*

|Method | HTTP request | Description|
|------------- | ------------- | -------------|
|[**createContract**](#createcontract) | **POST** /rr/api/v1/contracts | Create Contract|
|[**createContractBundle**](#createcontractbundle) | **POST** /rr/api/v1/contracts/{contract_id}/bundles | Create Contract Bundle|
|[**createContractMilestone**](#createcontractmilestone) | **POST** /rr/api/v1/contracts/{contract_id}/milestones | Create Contract Milestone|
|[**createContractSubscription**](#createcontractsubscription) | **POST** /rr/api/v1/contracts/{contract_id}/subscriptions | Create Contract Subscription|
|[**createPrepaidCommit**](#createprepaidcommit) | **POST** /rr/api/v1/contracts/{contract_id}/prepaid-commits | Create Prepaid Commit|
|[**createPrepaidCommitConsumption**](#createprepaidcommitconsumption) | **POST** /rr/api/v1/contracts/{contract_id}/prepaid-commits/{commit_id}/consumption | Create Prepaid Commit Consumption|
|[**createProduct**](#createproduct) | **POST** /rr/api/v1/product | Create Contract Product|
|[**createProductBundle**](#createproductbundle) | **POST** /rr/api/v1/product-bundles | Create Product Bundle|
|[**createRevenueTransaction**](#createrevenuetransaction) | **POST** /rr/api/v1/transactions | Create Revenue Transaction|
|[**deletePrepaidCommit**](#deleteprepaidcommit) | **DELETE** /rr/api/v1/contracts/{contract_id}/prepaid-commits/{id} | Delete Prepaid Commit (deprecated)|
|[**deletePrepaidCommitConsumption**](#deleteprepaidcommitconsumption) | **DELETE** /rr/api/v1/contracts/{contract_id}/prepaid-commits/{commit_id}/consumption/{id} | Delete Prepaid Commit Consumption|
|[**getPrepaidCommit**](#getprepaidcommit) | **GET** /rr/api/v1/contracts/{contract_id}/prepaid-commits/{id} | Retrieve Prepaid Commit|
|[**getPrepaidCommitSummary**](#getprepaidcommitsummary) | **GET** /rr/api/v1/contracts/{contract_id}/prepaid-commit-summary | Get Prepaid Commit Summary|
|[**getPrepaidCommitUsageEventDistinctValues**](#getprepaidcommitusageeventdistinctvalues) | **GET** /rr/api/v1/contracts/{contract_id}/prepaid-commits/{commit_id}/usage-events/distinct-values | Get Prepaid Commit Usage Event Distinct Values|
|[**getPrepaidCommitUsageEventsTemplate**](#getprepaidcommitusageeventstemplate) | **GET** /rr/api/v1/contracts/{contract_id}/prepaid-commits/{commit_id}/usage-events/template | Get Prepaid Commit Usage Events Template|
|[**listContractBundles**](#listcontractbundles) | **GET** /rr/api/v1/contracts/{contract_id}/bundles | List Contract Bundles|
|[**listContractMilestones**](#listcontractmilestones) | **GET** /rr/api/v1/contracts/{contract_id}/milestones | List Contract Milestones|
|[**listContractSubscriptions**](#listcontractsubscriptions) | **GET** /rr/api/v1/contracts/{contract_id}/subscriptions | List Contract Subscriptions|
|[**listContracts**](#listcontracts) | **GET** /rr/api/v1/contracts | List Contracts|
|[**listPrepaidCommitConsumption**](#listprepaidcommitconsumption) | **GET** /rr/api/v1/contracts/{contract_id}/prepaid-commits/{commit_id}/consumption | List Prepaid Commit Consumption|
|[**listPrepaidCommitUsageEvents**](#listprepaidcommitusageevents) | **GET** /rr/api/v1/contracts/{contract_id}/prepaid-commits/{commit_id}/usage-events | List Prepaid Commit Usage Events|
|[**listPrepaidCommits**](#listprepaidcommits) | **GET** /rr/api/v1/contracts/{contract_id}/prepaid-commits | List Prepaid Commits|
|[**listProductBundles**](#listproductbundles) | **GET** /rr/api/v1/product-bundles | List Product Bundles|
|[**listProducts**](#listproducts) | **GET** /rr/api/v1/product | List Contract Products|
|[**listRevenueTransactions**](#listrevenuetransactions) | **GET** /rr/api/v1/transactions | List Revenue Transactions|
|[**modifySubscriptionSchedule**](#modifysubscriptionschedule) | **POST** /rr/api/v1/modify-subscription-schedule | Modify Subscription Schedule|
|[**parseContract**](#parsecontract) | **POST** /rr/api/v1/contracts/parse | Parse Contract|
|[**partialUpdatePrepaidCommit**](#partialupdateprepaidcommit) | **PATCH** /rr/api/v1/contracts/{contract_id}/prepaid-commits/{id} | Partial Update Prepaid Commit|
|[**processPrepaidCommitAdjustments**](#processprepaidcommitadjustments) | **POST** /rr/api/v1/contracts/{contract_id}/prepaid-commits/{commit_id}/process-adjustments | Process Prepaid Commit Adjustments|
|[**reverseContractSubscriptionFully**](#reversecontractsubscriptionfully) | **POST** /rr/api/v1/contracts/{contract_id}/subscriptions/{id}/full-reversal | Fully reverse a usage-relative subscription|
|[**rrApiV1ContractsBulkSearchCreate**](#rrapiv1contractsbulksearchcreate) | **POST** /rr/api/v1/contracts/bulk-search | Bulk Search Contracts|
|[**rrApiV1ContractsBundlesDestroy**](#rrapiv1contractsbundlesdestroy) | **DELETE** /rr/api/v1/contracts/{contract_id}/bundles/{id} | Delete Contract Bundle|
|[**rrApiV1ContractsBundlesPartialUpdate**](#rrapiv1contractsbundlespartialupdate) | **PATCH** /rr/api/v1/contracts/{contract_id}/bundles/{id} | Partial Update Contract Bundle|
|[**rrApiV1ContractsBundlesRetrieve**](#rrapiv1contractsbundlesretrieve) | **GET** /rr/api/v1/contracts/{contract_id}/bundles/{id} | Retrieve Contract Bundle|
|[**rrApiV1ContractsBundlesUpdate**](#rrapiv1contractsbundlesupdate) | **PUT** /rr/api/v1/contracts/{contract_id}/bundles/{id} | Update Contract Bundle|
|[**rrApiV1ContractsDeleteCreate**](#rrapiv1contractsdeletecreate) | **POST** /rr/api/v1/contracts/{id}/delete | Delete Contract|
|[**rrApiV1ContractsDestroy**](#rrapiv1contractsdestroy) | **DELETE** /rr/api/v1/contracts/{id} | Delete Contract (deprecated)|
|[**rrApiV1ContractsDuplicateCreate**](#rrapiv1contractsduplicatecreate) | **POST** /rr/api/v1/contracts/{id}/duplicate | Duplicate Contract|
|[**rrApiV1ContractsMilestonesAllocationsPartialUpdate**](#rrapiv1contractsmilestonesallocationspartialupdate) | **PATCH** /rr/api/v1/contracts/{contract_id}/milestones/{milestone_id}/allocations | Partial Update Bundle Allocations|
|[**rrApiV1ContractsMilestonesAllocationsRetrieve**](#rrapiv1contractsmilestonesallocationsretrieve) | **GET** /rr/api/v1/contracts/{contract_id}/milestones/{milestone_id}/allocations | Get Bundle Allocations|
|[**rrApiV1ContractsMilestonesAllocationsUpdate**](#rrapiv1contractsmilestonesallocationsupdate) | **PUT** /rr/api/v1/contracts/{contract_id}/milestones/{milestone_id}/allocations | Update Bundle Allocations|
|[**rrApiV1ContractsMilestonesDeleteCreate**](#rrapiv1contractsmilestonesdeletecreate) | **POST** /rr/api/v1/contracts/{contract_id}/milestones/{id}/delete | Delete Contract Milestone|
|[**rrApiV1ContractsMilestonesDestroy**](#rrapiv1contractsmilestonesdestroy) | **DELETE** /rr/api/v1/contracts/{contract_id}/milestones/{id} | Delete Contract Milestone (deprecated)|
|[**rrApiV1ContractsMilestonesPartialUpdate**](#rrapiv1contractsmilestonespartialupdate) | **PATCH** /rr/api/v1/contracts/{contract_id}/milestones/{id} | Partial Update Contract Milestone|
|[**rrApiV1ContractsMilestonesRetrieve**](#rrapiv1contractsmilestonesretrieve) | **GET** /rr/api/v1/contracts/{contract_id}/milestones/{id} | Retrieve Contract Milestone|
|[**rrApiV1ContractsMilestonesUpdate**](#rrapiv1contractsmilestonesupdate) | **PUT** /rr/api/v1/contracts/{contract_id}/milestones/{id} | Update Contract Milestone|
|[**rrApiV1ContractsMinimumCommitPreviewRetrieve**](#rrapiv1contractsminimumcommitpreviewretrieve) | **GET** /rr/api/v1/contracts/{id}/minimum-commit-preview | Preview Contract Minimum Commit|
|[**rrApiV1ContractsPartialUpdate**](#rrapiv1contractspartialupdate) | **PATCH** /rr/api/v1/contracts/{id} | Partial Update Contract|
|[**rrApiV1ContractsPrepaidCommitsDeleteCreate**](#rrapiv1contractsprepaidcommitsdeletecreate) | **POST** /rr/api/v1/contracts/{contract_id}/prepaid-commits/{id}/delete | Delete Prepaid Commit|
|[**rrApiV1ContractsRetrieve**](#rrapiv1contractsretrieve) | **GET** /rr/api/v1/contracts/{id} | Retrieve Contract|
|[**rrApiV1ContractsSubledgerAccountsRetrieve**](#rrapiv1contractssubledgeraccountsretrieve) | **GET** /rr/api/v1/contracts/{id}/subledger-accounts | List the accounts a contract\&#39;s revenue subledger posts to|
|[**rrApiV1ContractsSubscriptionsAllocationsPartialUpdate**](#rrapiv1contractssubscriptionsallocationspartialupdate) | **PATCH** /rr/api/v1/contracts/{contract_id}/subscriptions/{subscription_id}/allocations | Partial Update Bundle Allocations|
|[**rrApiV1ContractsSubscriptionsAllocationsRetrieve**](#rrapiv1contractssubscriptionsallocationsretrieve) | **GET** /rr/api/v1/contracts/{contract_id}/subscriptions/{subscription_id}/allocations | Get Bundle Allocations|
|[**rrApiV1ContractsSubscriptionsAllocationsUpdate**](#rrapiv1contractssubscriptionsallocationsupdate) | **PUT** /rr/api/v1/contracts/{contract_id}/subscriptions/{subscription_id}/allocations | Update Bundle Allocations|
|[**rrApiV1ContractsSubscriptionsDeleteCreate**](#rrapiv1contractssubscriptionsdeletecreate) | **POST** /rr/api/v1/contracts/{contract_id}/subscriptions/{id}/delete | Delete Contract Subscription|
|[**rrApiV1ContractsSubscriptionsDestroy**](#rrapiv1contractssubscriptionsdestroy) | **DELETE** /rr/api/v1/contracts/{contract_id}/subscriptions/{id} | Delete Contract Subscription (deprecated)|
|[**rrApiV1ContractsSubscriptionsPartialUpdate**](#rrapiv1contractssubscriptionspartialupdate) | **PATCH** /rr/api/v1/contracts/{contract_id}/subscriptions/{id} | Partial Update Contract Subscription|
|[**rrApiV1ContractsSubscriptionsRetrieve**](#rrapiv1contractssubscriptionsretrieve) | **GET** /rr/api/v1/contracts/{contract_id}/subscriptions/{id} | Retrieve Contract Subscription|
|[**rrApiV1ContractsSubscriptionsUpdate**](#rrapiv1contractssubscriptionsupdate) | **PUT** /rr/api/v1/contracts/{contract_id}/subscriptions/{id} | Update Contract Subscription|
|[**rrApiV1ContractsTerminateCreate**](#rrapiv1contractsterminatecreate) | **POST** /rr/api/v1/contracts/{id}/terminate | Terminate Contract|
|[**rrApiV1ContractsTerminationSettlementPreviewRetrieve**](#rrapiv1contractsterminationsettlementpreviewretrieve) | **GET** /rr/api/v1/contracts/{id}/termination-settlement-preview | Preview Contract Termination Settlement|
|[**rrApiV1ContractsTierPriceOverridesCreate**](#rrapiv1contractstierpriceoverridescreate) | **POST** /rr/api/v1/contracts/{contract_id}/tier-price-overrides | Create Contract Tier Price Override|
|[**rrApiV1ContractsTierPriceOverridesList**](#rrapiv1contractstierpriceoverrideslist) | **GET** /rr/api/v1/contracts/{contract_id}/tier-price-overrides | List Contract Tier Price Overrides|
|[**rrApiV1ContractsUpdate**](#rrapiv1contractsupdate) | **PUT** /rr/api/v1/contracts/{id} | Update Contract|
|[**rrApiV1ContractsUsageAllocationsPartialUpdate**](#rrapiv1contractsusageallocationspartialupdate) | **PATCH** /rr/api/v1/contracts/{contract_id}/usage/{usage_id}/allocations | Partial Update Bundle Allocations|
|[**rrApiV1ContractsUsageAllocationsRetrieve**](#rrapiv1contractsusageallocationsretrieve) | **GET** /rr/api/v1/contracts/{contract_id}/usage/{usage_id}/allocations | Get Bundle Allocations|
|[**rrApiV1ContractsUsageAllocationsUpdate**](#rrapiv1contractsusageallocationsupdate) | **PUT** /rr/api/v1/contracts/{contract_id}/usage/{usage_id}/allocations | Update Bundle Allocations|
|[**rrApiV1ContractsUsageCreate**](#rrapiv1contractsusagecreate) | **POST** /rr/api/v1/contracts/{contract_id}/usage | Create Contract Usage Revenue|
|[**rrApiV1ContractsUsageDeleteCreate**](#rrapiv1contractsusagedeletecreate) | **POST** /rr/api/v1/contracts/{contract_id}/usage/{id}/delete | Delete Contract Usage Revenue|
|[**rrApiV1ContractsUsageDestroy**](#rrapiv1contractsusagedestroy) | **DELETE** /rr/api/v1/contracts/{contract_id}/usage/{id} | Delete Contract Usage Revenue (deprecated)|
|[**rrApiV1ContractsUsageList**](#rrapiv1contractsusagelist) | **GET** /rr/api/v1/contracts/{contract_id}/usage | List Contract Usage Revenue|
|[**rrApiV1ContractsUsagePartialUpdate**](#rrapiv1contractsusagepartialupdate) | **PATCH** /rr/api/v1/contracts/{contract_id}/usage/{id} | Partially Update Contract Usage Revenue|
|[**rrApiV1ContractsUsageRetrieve**](#rrapiv1contractsusageretrieve) | **GET** /rr/api/v1/contracts/{contract_id}/usage/{id} | Retrieve Contract Usage Revenue|
|[**rrApiV1ContractsUsageUpdate**](#rrapiv1contractsusageupdate) | **PUT** /rr/api/v1/contracts/{contract_id}/usage/{id} | Update Contract Usage Revenue|
|[**rrApiV1CustomersDestroy**](#rrapiv1customersdestroy) | **DELETE** /rr/api/v1/customers/{id} | Delete Contract Customer|
|[**rrApiV1CustomersList**](#rrapiv1customerslist) | **GET** /rr/api/v1/customers | List Contract Customers|
|[**rrApiV1CustomersPartialUpdate**](#rrapiv1customerspartialupdate) | **PATCH** /rr/api/v1/customers/{id} | Partial Update Contract Customer|
|[**rrApiV1CustomersRetrieve**](#rrapiv1customersretrieve) | **GET** /rr/api/v1/customers/{id} | Retrieve Contract Customer|
|[**rrApiV1CustomersUpdate**](#rrapiv1customersupdate) | **PUT** /rr/api/v1/customers/{id} | Update Contract Customer|
|[**rrApiV1ProductBulkSearchCreate**](#rrapiv1productbulksearchcreate) | **POST** /rr/api/v1/product/bulk-search | Bulk Search Products|
|[**rrApiV1ProductBundlesDestroy**](#rrapiv1productbundlesdestroy) | **DELETE** /rr/api/v1/product-bundles/{id} | Delete Product Bundle|
|[**rrApiV1ProductBundlesPartialUpdate**](#rrapiv1productbundlespartialupdate) | **PATCH** /rr/api/v1/product-bundles/{id} | Partial Update Product Bundle|
|[**rrApiV1ProductBundlesRetrieve**](#rrapiv1productbundlesretrieve) | **GET** /rr/api/v1/product-bundles/{id} | Retrieve Product Bundle|
|[**rrApiV1ProductBundlesUpdate**](#rrapiv1productbundlesupdate) | **PUT** /rr/api/v1/product-bundles/{id} | Update Product Bundle|
|[**rrApiV1ProductDeleteCreate**](#rrapiv1productdeletecreate) | **POST** /rr/api/v1/product/{id}/delete | Delete Product|
|[**rrApiV1ProductDestroy**](#rrapiv1productdestroy) | **DELETE** /rr/api/v1/product/{id} | Delete Product (deprecated)|
|[**rrApiV1ProductPartialUpdate**](#rrapiv1productpartialupdate) | **PATCH** /rr/api/v1/product/{id} | Partial Update Product|
|[**rrApiV1ProductRetrieve**](#rrapiv1productretrieve) | **GET** /rr/api/v1/product/{id} | Retrieve Product|
|[**rrApiV1ProductUpdate**](#rrapiv1productupdate) | **PUT** /rr/api/v1/product/{id} | Update Product|
|[**rrApiV1TransactionsDeleteCreate**](#rrapiv1transactionsdeletecreate) | **POST** /rr/api/v1/transactions/{id}/delete | Delete Revenue Transaction|
|[**rrApiV1TransactionsDestroy**](#rrapiv1transactionsdestroy) | **DELETE** /rr/api/v1/transactions/{id} | Delete Revenue Transaction (deprecated)|
|[**rrApiV1TransactionsPartialUpdate**](#rrapiv1transactionspartialupdate) | **PATCH** /rr/api/v1/transactions/{id} | Partial Update Revenue Transaction|
|[**rrApiV1TransactionsRetrieve**](#rrapiv1transactionsretrieve) | **GET** /rr/api/v1/transactions/{id} | Retrieve Revenue Transaction|
|[**rrApiV1TransactionsUpdate**](#rrapiv1transactionsupdate) | **PUT** /rr/api/v1/transactions/{id} | Update Revenue Transaction|
|[**updatePrepaidCommit**](#updateprepaidcommit) | **PUT** /rr/api/v1/contracts/{contract_id}/prepaid-commits/{id} | Update Prepaid Commit|
|[**updatePrepaidCommitConsumption**](#updateprepaidcommitconsumption) | **PUT** /rr/api/v1/contracts/{contract_id}/prepaid-commits/{commit_id}/consumption/{id} | Update Prepaid Commit Consumption|
|[**uploadPrepaidCommitUsageEvents**](#uploadprepaidcommitusageevents) | **POST** /rr/api/v1/contracts/{contract_id}/prepaid-commits/{commit_id}/usage-events/upload | Upload Prepaid Commit Usage Events|

# **createContract**
> Contract createContract()

     Create a new contract.      Evergreen vs standard:     - Standard contract: set is_evergreen=false and provide a fixed contract_end_date.     - Evergreen contract: set is_evergreen=true and leave contract_end_date as null.       The system manages a rolling effective_end_date, exposes working_end_date for downstream usage,       and returns evergreen_locked_date for immutable historical boundary rules.      Additional evergreen constraints:     - is_evergreen and auto_renew cannot both be true.     - billing_frequency is required for evergreen behavior.     - default_payment_term is not implemented yet for standard contracts. It can currently be set only for Evergreen       contracts and is applied to their automatically generated invoices. Other contract invoice flows retain their       existing payment-term selection behavior; support may be extended to additional contract types in the future.     - When default_payment_term is omitted or null, automatically generated Evergreen invoices retain the existing       Net 30 fallback.     - skip_evergreen_invoice_generation is creation-time only and cannot be changed on existing contracts.     - skip_evergreen_invoice_generation=true skips only Campfire\'s auto-generated evergreen invoices.       Revenue transactions still generate.     

### Example

```typescript
import {
    RevenueRecognitionApi,
    Configuration,
    ContractRequest
} from 'campfire-typescript-sdk';

const configuration = new Configuration();
const apiInstance = new RevenueRecognitionApi(configuration);

let contractRequest: ContractRequest; // (optional)

const { status, data } = await apiInstance.createContract(
    contractRequest
);
```

### Parameters

|Name | Type | Description  | Notes|
|------------- | ------------- | ------------- | -------------|
| **contractRequest** | **ContractRequest**|  | |


### Return type

**Contract**

### Authorization

[oauthApp](../README.md#oauthApp), [apiKey](../README.md#apiKey)

### HTTP request headers

 - **Content-Type**: application/json, application/x-www-form-urlencoded, multipart/form-data
 - **Accept**: application/json


### HTTP response details
| Status code | Description | Response headers |
|-------------|-------------|------------------|
|**201** | Created |  -  |

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to Model list]](../README.md#documentation-for-models) [[Back to README]](../README.md)

# **createContractBundle**
> ContractBundle createContractBundle(contractBundleRequest)

     Create a new contract bundle.      Evergreen vs standard:     - Standard contracts require a fixed bundle end_date.     - Evergreen contracts allow end_date to be null (open-ended) or set to a billing-period end date.       Evergreen bundle start/end dates must align with billing period boundaries.      Evergreen-specific option:     - rebalance_journal_entries_indefinitely=true keeps invoice-journal rebalancing in sync as the evergreen       contract extends.     

### Example

```typescript
import {
    RevenueRecognitionApi,
    Configuration,
    ContractBundleRequest
} from 'campfire-typescript-sdk';

const configuration = new Configuration();
const apiInstance = new RevenueRecognitionApi(configuration);

let contractId: number; // (default to undefined)
let contractBundleRequest: ContractBundleRequest; //

const { status, data } = await apiInstance.createContractBundle(
    contractId,
    contractBundleRequest
);
```

### Parameters

|Name | Type | Description  | Notes|
|------------- | ------------- | ------------- | -------------|
| **contractBundleRequest** | **ContractBundleRequest**|  | |
| **contractId** | [**number**] |  | defaults to undefined|


### Return type

**ContractBundle**

### Authorization

[oauthApp](../README.md#oauthApp), [apiKey](../README.md#apiKey)

### HTTP request headers

 - **Content-Type**: application/json, application/x-www-form-urlencoded, multipart/form-data
 - **Accept**: application/json


### HTTP response details
| Status code | Description | Response headers |
|-------------|-------------|------------------|
|**201** | Created |  -  |
|**202** | Draft Queue record submitted for approval; the bundle has not been created. |  -  |
|**403** | Contract permission or approval requirements are not met. |  -  |

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to Model list]](../README.md#documentation-for-models) [[Back to README]](../README.md)

# **createContractMilestone**
> ContractMilestone createContractMilestone(contractMilestoneRequest)

Create a new milestone for a contract. This will automatically create an associated revenue transaction.

### Example

```typescript
import {
    RevenueRecognitionApi,
    Configuration,
    ContractMilestoneRequest
} from 'campfire-typescript-sdk';

const configuration = new Configuration();
const apiInstance = new RevenueRecognitionApi(configuration);

let contractId: number; // (default to undefined)
let contractMilestoneRequest: ContractMilestoneRequest; //

const { status, data } = await apiInstance.createContractMilestone(
    contractId,
    contractMilestoneRequest
);
```

### Parameters

|Name | Type | Description  | Notes|
|------------- | ------------- | ------------- | -------------|
| **contractMilestoneRequest** | **ContractMilestoneRequest**|  | |
| **contractId** | [**number**] |  | defaults to undefined|


### Return type

**ContractMilestone**

### Authorization

[oauthApp](../README.md#oauthApp), [apiKey](../README.md#apiKey)

### HTTP request headers

 - **Content-Type**: application/json, application/x-www-form-urlencoded, multipart/form-data
 - **Accept**: application/json


### HTTP response details
| Status code | Description | Response headers |
|-------------|-------------|------------------|
|**201** | Created |  -  |
|**202** | Accepted |  -  |

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to Model list]](../README.md#documentation-for-models) [[Back to README]](../README.md)

# **createContractSubscription**
> ContractSubscription createContractSubscription(contractSubscriptionRequest)

     Create a new contract subscription.      Evergreen vs standard:     - Standard contract subscriptions generally provide explicit lines and fixed start/end dates.     - Evergreen contract subscriptions can provide period_amount to auto-generate lines. Their dates must align       to billing period boundaries and must not exceed the contract\'s current working_end_date.      Notes:     - Usage and milestone subscription flows are not supported for evergreen contracts.     - For evergreen contracts, period_amount is the source-of-truth amount per billing period.     - renewal_behavior:       - FOLLOW_CONTRACT: subscription follows evergreen contract extension windows.       - FIXED_END: subscription keeps its own fixed end_date and does not extend automatically.     

### Example

```typescript
import {
    RevenueRecognitionApi,
    Configuration,
    ContractSubscriptionRequest
} from 'campfire-typescript-sdk';

const configuration = new Configuration();
const apiInstance = new RevenueRecognitionApi(configuration);

let contractId: number; // (default to undefined)
let contractSubscriptionRequest: ContractSubscriptionRequest; //

const { status, data } = await apiInstance.createContractSubscription(
    contractId,
    contractSubscriptionRequest
);
```

### Parameters

|Name | Type | Description  | Notes|
|------------- | ------------- | ------------- | -------------|
| **contractSubscriptionRequest** | **ContractSubscriptionRequest**|  | |
| **contractId** | [**number**] |  | defaults to undefined|


### Return type

**ContractSubscription**

### Authorization

[oauthApp](../README.md#oauthApp), [apiKey](../README.md#apiKey)

### HTTP request headers

 - **Content-Type**: application/json, application/x-www-form-urlencoded, multipart/form-data
 - **Accept**: application/json


### HTTP response details
| Status code | Description | Response headers |
|-------------|-------------|------------------|
|**201** | Created |  -  |
|**202** | Accepted |  -  |

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to Model list]](../README.md#documentation-for-models) [[Back to README]](../README.md)

# **createPrepaidCommit**
> ContractPrepaidCommit createPrepaidCommit(contractPrepaidCommitRequest)


### Example

```typescript
import {
    RevenueRecognitionApi,
    Configuration,
    ContractPrepaidCommitRequest
} from 'campfire-typescript-sdk';

const configuration = new Configuration();
const apiInstance = new RevenueRecognitionApi(configuration);

let contractId: number; // (default to undefined)
let contractPrepaidCommitRequest: ContractPrepaidCommitRequest; //

const { status, data } = await apiInstance.createPrepaidCommit(
    contractId,
    contractPrepaidCommitRequest
);
```

### Parameters

|Name | Type | Description  | Notes|
|------------- | ------------- | ------------- | -------------|
| **contractPrepaidCommitRequest** | **ContractPrepaidCommitRequest**|  | |
| **contractId** | [**number**] |  | defaults to undefined|


### Return type

**ContractPrepaidCommit**

### Authorization

[oauthApp](../README.md#oauthApp), [apiKey](../README.md#apiKey)

### HTTP request headers

 - **Content-Type**: application/json, application/x-www-form-urlencoded, multipart/form-data
 - **Accept**: application/json


### HTTP response details
| Status code | Description | Response headers |
|-------------|-------------|------------------|
|**201** | Created |  -  |

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to Model list]](../README.md#documentation-for-models) [[Back to README]](../README.md)

# **createPrepaidCommitConsumption**
> RecordConsumptionInput createPrepaidCommitConsumption(recordConsumptionInputRequest)


### Example

```typescript
import {
    RevenueRecognitionApi,
    Configuration,
    RecordConsumptionInputRequest
} from 'campfire-typescript-sdk';

const configuration = new Configuration();
const apiInstance = new RevenueRecognitionApi(configuration);

let commitId: number; // (default to undefined)
let contractId: number; // (default to undefined)
let recordConsumptionInputRequest: RecordConsumptionInputRequest; //

const { status, data } = await apiInstance.createPrepaidCommitConsumption(
    commitId,
    contractId,
    recordConsumptionInputRequest
);
```

### Parameters

|Name | Type | Description  | Notes|
|------------- | ------------- | ------------- | -------------|
| **recordConsumptionInputRequest** | **RecordConsumptionInputRequest**|  | |
| **commitId** | [**number**] |  | defaults to undefined|
| **contractId** | [**number**] |  | defaults to undefined|


### Return type

**RecordConsumptionInput**

### Authorization

[oauthApp](../README.md#oauthApp), [apiKey](../README.md#apiKey)

### HTTP request headers

 - **Content-Type**: application/json, application/x-www-form-urlencoded, multipart/form-data
 - **Accept**: application/json


### HTTP response details
| Status code | Description | Response headers |
|-------------|-------------|------------------|
|**201** | Created |  -  |

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to Model list]](../README.md#documentation-for-models) [[Back to README]](../README.md)

# **createProduct**
> Product createProduct()

Create a new product

### Example

```typescript
import {
    RevenueRecognitionApi,
    Configuration,
    ProductRequest
} from 'campfire-typescript-sdk';

const configuration = new Configuration();
const apiInstance = new RevenueRecognitionApi(configuration);

let productRequest: ProductRequest; // (optional)

const { status, data } = await apiInstance.createProduct(
    productRequest
);
```

### Parameters

|Name | Type | Description  | Notes|
|------------- | ------------- | ------------- | -------------|
| **productRequest** | **ProductRequest**|  | |


### Return type

**Product**

### Authorization

[oauthApp](../README.md#oauthApp), [apiKey](../README.md#apiKey)

### HTTP request headers

 - **Content-Type**: application/json, application/x-www-form-urlencoded, multipart/form-data
 - **Accept**: application/json


### HTTP response details
| Status code | Description | Response headers |
|-------------|-------------|------------------|
|**201** | Created |  -  |
|**202** | Accepted |  -  |

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to Model list]](../README.md#documentation-for-models) [[Back to README]](../README.md)

# **createProductBundle**
> ProductBundle createProductBundle(productBundleRequest)

Create a new product bundle with products and percentage allocations. Total percentage must equal 100.

### Example

```typescript
import {
    RevenueRecognitionApi,
    Configuration,
    ProductBundleRequest
} from 'campfire-typescript-sdk';

const configuration = new Configuration();
const apiInstance = new RevenueRecognitionApi(configuration);

let productBundleRequest: ProductBundleRequest; //

const { status, data } = await apiInstance.createProductBundle(
    productBundleRequest
);
```

### Parameters

|Name | Type | Description  | Notes|
|------------- | ------------- | ------------- | -------------|
| **productBundleRequest** | **ProductBundleRequest**|  | |


### Return type

**ProductBundle**

### Authorization

[oauthApp](../README.md#oauthApp), [apiKey](../README.md#apiKey)

### HTTP request headers

 - **Content-Type**: application/json, application/x-www-form-urlencoded, multipart/form-data
 - **Accept**: application/json


### HTTP response details
| Status code | Description | Response headers |
|-------------|-------------|------------------|
|**201** | Created |  -  |

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to Model list]](../README.md#documentation-for-models) [[Back to README]](../README.md)

# **createRevenueTransaction**
> RevenueTransaction createRevenueTransaction()

Create a new revenue transaction

### Example

```typescript
import {
    RevenueRecognitionApi,
    Configuration,
    RevenueTransactionRequest
} from 'campfire-typescript-sdk';

const configuration = new Configuration();
const apiInstance = new RevenueRecognitionApi(configuration);

let revenueTransactionRequest: RevenueTransactionRequest; // (optional)

const { status, data } = await apiInstance.createRevenueTransaction(
    revenueTransactionRequest
);
```

### Parameters

|Name | Type | Description  | Notes|
|------------- | ------------- | ------------- | -------------|
| **revenueTransactionRequest** | **RevenueTransactionRequest**|  | |


### Return type

**RevenueTransaction**

### Authorization

[oauthApp](../README.md#oauthApp), [apiKey](../README.md#apiKey)

### HTTP request headers

 - **Content-Type**: application/json, application/x-www-form-urlencoded, multipart/form-data
 - **Accept**: application/json


### HTTP response details
| Status code | Description | Response headers |
|-------------|-------------|------------------|
|**201** | Created |  -  |
|**202** | Accepted |  -  |

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to Model list]](../README.md#documentation-for-models) [[Back to README]](../README.md)

# **deletePrepaidCommit**
> DraftQueue deletePrepaidCommit()

Deprecated: use `POST /rr/api/v1/contracts/{contract_id}/prepaid-commits/{id}/delete`, which also takes an optional reason for the audit log.

### Example

```typescript
import {
    RevenueRecognitionApi,
    Configuration
} from 'campfire-typescript-sdk';

const configuration = new Configuration();
const apiInstance = new RevenueRecognitionApi(configuration);

let contractId: number; // (default to undefined)
let id: number; // (default to undefined)

const { status, data } = await apiInstance.deletePrepaidCommit(
    contractId,
    id
);
```

### Parameters

|Name | Type | Description  | Notes|
|------------- | ------------- | ------------- | -------------|
| **contractId** | [**number**] |  | defaults to undefined|
| **id** | [**number**] |  | defaults to undefined|


### Return type

**DraftQueue**

### Authorization

[oauthApp](../README.md#oauthApp), [apiKey](../README.md#apiKey)

### HTTP request headers

 - **Content-Type**: Not defined
 - **Accept**: application/json


### HTTP response details
| Status code | Description | Response headers |
|-------------|-------------|------------------|
|**204** | No response body |  -  |
|**202** | Accepted |  -  |

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to Model list]](../README.md#documentation-for-models) [[Back to README]](../README.md)

# **deletePrepaidCommitConsumption**
> deletePrepaidCommitConsumption()


### Example

```typescript
import {
    RevenueRecognitionApi,
    Configuration
} from 'campfire-typescript-sdk';

const configuration = new Configuration();
const apiInstance = new RevenueRecognitionApi(configuration);

let commitId: number; // (default to undefined)
let contractId: number; // (default to undefined)
let id: number; // (default to undefined)

const { status, data } = await apiInstance.deletePrepaidCommitConsumption(
    commitId,
    contractId,
    id
);
```

### Parameters

|Name | Type | Description  | Notes|
|------------- | ------------- | ------------- | -------------|
| **commitId** | [**number**] |  | defaults to undefined|
| **contractId** | [**number**] |  | defaults to undefined|
| **id** | [**number**] |  | defaults to undefined|


### Return type

void (empty response body)

### Authorization

[oauthApp](../README.md#oauthApp), [apiKey](../README.md#apiKey)

### HTTP request headers

 - **Content-Type**: Not defined
 - **Accept**: Not defined


### HTTP response details
| Status code | Description | Response headers |
|-------------|-------------|------------------|
|**204** | No response body |  -  |

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to Model list]](../README.md#documentation-for-models) [[Back to README]](../README.md)

# **getPrepaidCommit**
> ContractPrepaidCommit getPrepaidCommit()


### Example

```typescript
import {
    RevenueRecognitionApi,
    Configuration
} from 'campfire-typescript-sdk';

const configuration = new Configuration();
const apiInstance = new RevenueRecognitionApi(configuration);

let contractId: number; // (default to undefined)
let id: number; // (default to undefined)

const { status, data } = await apiInstance.getPrepaidCommit(
    contractId,
    id
);
```

### Parameters

|Name | Type | Description  | Notes|
|------------- | ------------- | ------------- | -------------|
| **contractId** | [**number**] |  | defaults to undefined|
| **id** | [**number**] |  | defaults to undefined|


### Return type

**ContractPrepaidCommit**

### Authorization

[oauthApp](../README.md#oauthApp), [apiKey](../README.md#apiKey)

### HTTP request headers

 - **Content-Type**: Not defined
 - **Accept**: application/json


### HTTP response details
| Status code | Description | Response headers |
|-------------|-------------|------------------|
|**200** | OK |  -  |

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to Model list]](../README.md#documentation-for-models) [[Back to README]](../README.md)

# **getPrepaidCommitSummary**
> PrepaidCommitSummaryResponse getPrepaidCommitSummary()


### Example

```typescript
import {
    RevenueRecognitionApi,
    Configuration
} from 'campfire-typescript-sdk';

const configuration = new Configuration();
const apiInstance = new RevenueRecognitionApi(configuration);

let contractId: number; // (default to undefined)

const { status, data } = await apiInstance.getPrepaidCommitSummary(
    contractId
);
```

### Parameters

|Name | Type | Description  | Notes|
|------------- | ------------- | ------------- | -------------|
| **contractId** | [**number**] |  | defaults to undefined|


### Return type

**PrepaidCommitSummaryResponse**

### Authorization

[oauthApp](../README.md#oauthApp), [apiKey](../README.md#apiKey)

### HTTP request headers

 - **Content-Type**: Not defined
 - **Accept**: application/json


### HTTP response details
| Status code | Description | Response headers |
|-------------|-------------|------------------|
|**200** | OK |  -  |

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to Model list]](../README.md#documentation-for-models) [[Back to README]](../README.md)

# **getPrepaidCommitUsageEventDistinctValues**
> PrepaidUsageEventDistinctValuesResponse getPrepaidCommitUsageEventDistinctValues()

Return distinct values for a given JSONB data field, for filter dropdowns.

### Example

```typescript
import {
    RevenueRecognitionApi,
    Configuration
} from 'campfire-typescript-sdk';

const configuration = new Configuration();
const apiInstance = new RevenueRecognitionApi(configuration);

let commitId: number; // (default to undefined)
let contractId: number; // (default to undefined)

const { status, data } = await apiInstance.getPrepaidCommitUsageEventDistinctValues(
    commitId,
    contractId
);
```

### Parameters

|Name | Type | Description  | Notes|
|------------- | ------------- | ------------- | -------------|
| **commitId** | [**number**] |  | defaults to undefined|
| **contractId** | [**number**] |  | defaults to undefined|


### Return type

**PrepaidUsageEventDistinctValuesResponse**

### Authorization

[oauthApp](../README.md#oauthApp), [apiKey](../README.md#apiKey)

### HTTP request headers

 - **Content-Type**: Not defined
 - **Accept**: application/json


### HTTP response details
| Status code | Description | Response headers |
|-------------|-------------|------------------|
|**200** | OK |  -  |

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to Model list]](../README.md#documentation-for-models) [[Back to README]](../README.md)

# **getPrepaidCommitUsageEventsTemplate**
> File getPrepaidCommitUsageEventsTemplate()

Download a CSV template (commit-scoped).

### Example

```typescript
import {
    RevenueRecognitionApi,
    Configuration
} from 'campfire-typescript-sdk';

const configuration = new Configuration();
const apiInstance = new RevenueRecognitionApi(configuration);

let commitId: number; // (default to undefined)
let contractId: number; // (default to undefined)

const { status, data } = await apiInstance.getPrepaidCommitUsageEventsTemplate(
    commitId,
    contractId
);
```

### Parameters

|Name | Type | Description  | Notes|
|------------- | ------------- | ------------- | -------------|
| **commitId** | [**number**] |  | defaults to undefined|
| **contractId** | [**number**] |  | defaults to undefined|


### Return type

**File**

### Authorization

[oauthApp](../README.md#oauthApp), [apiKey](../README.md#apiKey)

### HTTP request headers

 - **Content-Type**: Not defined
 - **Accept**: text/csv


### HTTP response details
| Status code | Description | Response headers |
|-------------|-------------|------------------|
|**200** | OK |  -  |

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to Model list]](../README.md#documentation-for-models) [[Back to README]](../README.md)

# **listContractBundles**
> Array<ContractBundle> listContractBundles()

         Retrieve a list of contract bundles with optional filtering and sorting.          Supports including soft-deleted records for audit and recovery purposes.         When include_deleted=true, returns ONLY deleted records instead of active records.         Deleted records contain minimal data: \'id\', \'is_deleted=true\', \'deleted_at\' timestamp,         and \'last_modified_at\'. When \'false\' or omitted, returns ONLY active records.         This provides clean separation between active and deleted data.         

### Example

```typescript
import {
    RevenueRecognitionApi,
    Configuration
} from 'campfire-typescript-sdk';

const configuration = new Configuration();
const apiInstance = new RevenueRecognitionApi(configuration);

let contractId: number; // (default to undefined)
let includeDeleted: boolean; //When set to \'true\', returns ONLY deleted records instead of active records. Deleted records contain minimal data: \'id\', \'is_deleted=true\', \'deleted_at\' timestamp, and \'last_modified_at\' (the last edit before the delete, so track deletes by \'deleted_at\'). When \'false\' or omitted, returns ONLY active records. This provides clean separation between active and deleted data. (optional) (default to false)
let lastModifiedAtGte: string; //Filter for records modified on or after this timestamp. Format: ISO 8601 (e.g., \'2024-01-01T00:00:00Z\' or \'2024-01-01\'). Works with both active records and deleted records (filters by deletion time for deleted records). (optional) (default to undefined)
let lastModifiedAtLte: string; //Filter for records modified on or before this timestamp. Format: ISO 8601 (e.g., \'2024-12-31T23:59:59Z\' or \'2024-12-31\'). Works with both active records and deleted records (filters by deletion time for deleted records). (optional) (default to undefined)

const { status, data } = await apiInstance.listContractBundles(
    contractId,
    includeDeleted,
    lastModifiedAtGte,
    lastModifiedAtLte
);
```

### Parameters

|Name | Type | Description  | Notes|
|------------- | ------------- | ------------- | -------------|
| **contractId** | [**number**] |  | defaults to undefined|
| **includeDeleted** | [**boolean**] | When set to \&#39;true\&#39;, returns ONLY deleted records instead of active records. Deleted records contain minimal data: \&#39;id\&#39;, \&#39;is_deleted&#x3D;true\&#39;, \&#39;deleted_at\&#39; timestamp, and \&#39;last_modified_at\&#39; (the last edit before the delete, so track deletes by \&#39;deleted_at\&#39;). When \&#39;false\&#39; or omitted, returns ONLY active records. This provides clean separation between active and deleted data. | (optional) defaults to false|
| **lastModifiedAtGte** | [**string**] | Filter for records modified on or after this timestamp. Format: ISO 8601 (e.g., \&#39;2024-01-01T00:00:00Z\&#39; or \&#39;2024-01-01\&#39;). Works with both active records and deleted records (filters by deletion time for deleted records). | (optional) defaults to undefined|
| **lastModifiedAtLte** | [**string**] | Filter for records modified on or before this timestamp. Format: ISO 8601 (e.g., \&#39;2024-12-31T23:59:59Z\&#39; or \&#39;2024-12-31\&#39;). Works with both active records and deleted records (filters by deletion time for deleted records). | (optional) defaults to undefined|


### Return type

**Array<ContractBundle>**

### Authorization

[apiKey](../README.md#apiKey)

### HTTP request headers

 - **Content-Type**: Not defined
 - **Accept**: application/json


### HTTP response details
| Status code | Description | Response headers |
|-------------|-------------|------------------|
|**200** | OK |  -  |

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to Model list]](../README.md#documentation-for-models) [[Back to README]](../README.md)

# **listContractMilestones**
> PaginatedContractMilestoneList listContractMilestones()

         Retrieve a list of milestones for a specific contract with optional filtering and sorting.          Supports including soft-deleted records for audit and recovery purposes.         When include_deleted=true, returns ONLY deleted records instead of active records.         Deleted records contain minimal data: \'id\', \'is_deleted=true\', \'deleted_at\' timestamp,         and \'last_modified_at\'. When \'false\' or omitted, returns ONLY active records.         This provides clean separation between active and deleted data.         

### Example

```typescript
import {
    RevenueRecognitionApi,
    Configuration
} from 'campfire-typescript-sdk';

const configuration = new Configuration();
const apiInstance = new RevenueRecognitionApi(configuration);

let contractId: number; // (default to undefined)
let includeDeleted: boolean; //When set to \'true\', returns ONLY deleted records instead of active records. Deleted records contain minimal data: \'id\', \'is_deleted=true\', \'deleted_at\' timestamp, and \'last_modified_at\' (the last edit before the delete, so track deletes by \'deleted_at\'). When \'false\' or omitted, returns ONLY active records. This provides clean separation between active and deleted data. (optional) (default to false)
let lastModifiedAtGte: string; //Filter for records modified on or after this timestamp. Format: ISO 8601 (e.g., \'2024-01-01T00:00:00Z\' or \'2024-01-01\'). Works with both active records and deleted records (filters by deletion time for deleted records). (optional) (default to undefined)
let lastModifiedAtLte: string; //Filter for records modified on or before this timestamp. Format: ISO 8601 (e.g., \'2024-12-31T23:59:59Z\' or \'2024-12-31\'). Works with both active records and deleted records (filters by deletion time for deleted records). (optional) (default to undefined)
let limit: number; //Number of results to return per page. (optional) (default to undefined)
let offset: number; //The initial index from which to return the results. (optional) (default to undefined)
let skipCount: boolean; //Set to `true` to skip counting every match. `count` is then a lower bound, and `next` is null on the last page. (optional) (default to undefined)

const { status, data } = await apiInstance.listContractMilestones(
    contractId,
    includeDeleted,
    lastModifiedAtGte,
    lastModifiedAtLte,
    limit,
    offset,
    skipCount
);
```

### Parameters

|Name | Type | Description  | Notes|
|------------- | ------------- | ------------- | -------------|
| **contractId** | [**number**] |  | defaults to undefined|
| **includeDeleted** | [**boolean**] | When set to \&#39;true\&#39;, returns ONLY deleted records instead of active records. Deleted records contain minimal data: \&#39;id\&#39;, \&#39;is_deleted&#x3D;true\&#39;, \&#39;deleted_at\&#39; timestamp, and \&#39;last_modified_at\&#39; (the last edit before the delete, so track deletes by \&#39;deleted_at\&#39;). When \&#39;false\&#39; or omitted, returns ONLY active records. This provides clean separation between active and deleted data. | (optional) defaults to false|
| **lastModifiedAtGte** | [**string**] | Filter for records modified on or after this timestamp. Format: ISO 8601 (e.g., \&#39;2024-01-01T00:00:00Z\&#39; or \&#39;2024-01-01\&#39;). Works with both active records and deleted records (filters by deletion time for deleted records). | (optional) defaults to undefined|
| **lastModifiedAtLte** | [**string**] | Filter for records modified on or before this timestamp. Format: ISO 8601 (e.g., \&#39;2024-12-31T23:59:59Z\&#39; or \&#39;2024-12-31\&#39;). Works with both active records and deleted records (filters by deletion time for deleted records). | (optional) defaults to undefined|
| **limit** | [**number**] | Number of results to return per page. | (optional) defaults to undefined|
| **offset** | [**number**] | The initial index from which to return the results. | (optional) defaults to undefined|
| **skipCount** | [**boolean**] | Set to &#x60;true&#x60; to skip counting every match. &#x60;count&#x60; is then a lower bound, and &#x60;next&#x60; is null on the last page. | (optional) defaults to undefined|


### Return type

**PaginatedContractMilestoneList**

### Authorization

[oauthApp](../README.md#oauthApp), [apiKey](../README.md#apiKey)

### HTTP request headers

 - **Content-Type**: Not defined
 - **Accept**: application/json


### HTTP response details
| Status code | Description | Response headers |
|-------------|-------------|------------------|
|**200** | OK |  -  |

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to Model list]](../README.md#documentation-for-models) [[Back to README]](../README.md)

# **listContractSubscriptions**
> Array<ContractSubscription> listContractSubscriptions()

         Retrieve a list of contract subscriptions with optional filtering and sorting.         Subscriptions on Stripe contracts with no linked revenue transactions are omitted.          Supports including soft-deleted records for audit and recovery purposes.         When include_deleted=true, returns ONLY deleted records instead of active records.         Deleted records contain minimal data: \'id\', \'is_deleted=true\', \'deleted_at\' timestamp,         and \'last_modified_at\'. When \'false\' or omitted, returns ONLY active records.         This provides clean separation between active and deleted data.         

### Example

```typescript
import {
    RevenueRecognitionApi,
    Configuration
} from 'campfire-typescript-sdk';

const configuration = new Configuration();
const apiInstance = new RevenueRecognitionApi(configuration);

let contractId: number; // (default to undefined)
let includeDeleted: boolean; //When set to \'true\', returns ONLY deleted records instead of active records. Deleted records contain minimal data: \'id\', \'is_deleted=true\', \'deleted_at\' timestamp, and \'last_modified_at\' (the last edit before the delete, so track deletes by \'deleted_at\'). When \'false\' or omitted, returns ONLY active records. This provides clean separation between active and deleted data. (optional) (default to false)
let lastModifiedAtGte: string; //Filter for records modified on or after this timestamp. Format: ISO 8601 (e.g., \'2024-01-01T00:00:00Z\' or \'2024-01-01\'). Works with both active records and deleted records (filters by deletion time for deleted records). (optional) (default to undefined)
let lastModifiedAtLte: string; //Filter for records modified on or before this timestamp. Format: ISO 8601 (e.g., \'2024-12-31T23:59:59Z\' or \'2024-12-31\'). Works with both active records and deleted records (filters by deletion time for deleted records). (optional) (default to undefined)

const { status, data } = await apiInstance.listContractSubscriptions(
    contractId,
    includeDeleted,
    lastModifiedAtGte,
    lastModifiedAtLte
);
```

### Parameters

|Name | Type | Description  | Notes|
|------------- | ------------- | ------------- | -------------|
| **contractId** | [**number**] |  | defaults to undefined|
| **includeDeleted** | [**boolean**] | When set to \&#39;true\&#39;, returns ONLY deleted records instead of active records. Deleted records contain minimal data: \&#39;id\&#39;, \&#39;is_deleted&#x3D;true\&#39;, \&#39;deleted_at\&#39; timestamp, and \&#39;last_modified_at\&#39; (the last edit before the delete, so track deletes by \&#39;deleted_at\&#39;). When \&#39;false\&#39; or omitted, returns ONLY active records. This provides clean separation between active and deleted data. | (optional) defaults to false|
| **lastModifiedAtGte** | [**string**] | Filter for records modified on or after this timestamp. Format: ISO 8601 (e.g., \&#39;2024-01-01T00:00:00Z\&#39; or \&#39;2024-01-01\&#39;). Works with both active records and deleted records (filters by deletion time for deleted records). | (optional) defaults to undefined|
| **lastModifiedAtLte** | [**string**] | Filter for records modified on or before this timestamp. Format: ISO 8601 (e.g., \&#39;2024-12-31T23:59:59Z\&#39; or \&#39;2024-12-31\&#39;). Works with both active records and deleted records (filters by deletion time for deleted records). | (optional) defaults to undefined|


### Return type

**Array<ContractSubscription>**

### Authorization

[oauthApp](../README.md#oauthApp), [apiKey](../README.md#apiKey)

### HTTP request headers

 - **Content-Type**: Not defined
 - **Accept**: application/json


### HTTP response details
| Status code | Description | Response headers |
|-------------|-------------|------------------|
|**200** | OK |  -  |

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to Model list]](../README.md#documentation-for-models) [[Back to README]](../README.md)

# **listContracts**
> PaginatedContractList listContracts()

         Retrieve a list of contracts with optional filtering and sorting.          Supports including soft-deleted records for audit and recovery purposes.         When include_deleted=true, returns ONLY deleted records instead of active records.         Deleted records contain minimal data: \'id\', \'is_deleted=true\', \'deleted_at\' timestamp,         and \'last_modified_at\'. When \'false\' or omitted, returns ONLY active records.         This provides clean separation between active and deleted data.          When download=true, triggers an async workflow that generates a ZIP file with         contracts_summary.csv and contracts_detail.csv, uploads to S3, and sends an email         with the download link.         

### Example

```typescript
import {
    RevenueRecognitionApi,
    Configuration
} from 'campfire-typescript-sdk';

const configuration = new Configuration();
const apiInstance = new RevenueRecognitionApi(configuration);

let cursor: string; //Pass an empty value (`cursor=`) to start cursor paging, then follow `next` until it is null. The value is opaque. `offset` is ignored in cursor mode. Check `pagination_mode`: if the current sort can\'t be paged by cursor, the page is served by offset paging instead. (optional) (default to undefined)
let includeDeleted: boolean; //When set to \'true\', returns ONLY deleted records instead of active records. Deleted records contain minimal data: \'id\', \'is_deleted=true\', \'deleted_at\' timestamp, and \'last_modified_at\' (the last edit before the delete, so track deletes by \'deleted_at\'). When \'false\' or omitted, returns ONLY active records. This provides clean separation between active and deleted data. (optional) (default to false)
let lastModifiedAtGte: string; //Filter for records modified on or after this timestamp. Format: ISO 8601 (e.g., \'2024-01-01T00:00:00Z\' or \'2024-01-01\'). Works with both active records and deleted records (filters by deletion time for deleted records). (optional) (default to undefined)
let lastModifiedAtLte: string; //Filter for records modified on or before this timestamp. Format: ISO 8601 (e.g., \'2024-12-31T23:59:59Z\' or \'2024-12-31\'). Works with both active records and deleted records (filters by deletion time for deleted records). (optional) (default to undefined)
let limit: number; //Number of results to return per page. (optional) (default to undefined)
let offset: number; //The initial index from which to return the results. (optional) (default to undefined)
let parentClient: number; //Filter by parent client (Vendor) ID. Returns contracts for the specified client and all of its descendants via vendor lineage. Does not filter the list of deleted contracts (include_deleted=true). (optional) (default to undefined)
let skipCount: boolean; //Set to `true` to skip counting every match. `count` is then a lower bound, and `next` is null on the last page. (optional) (default to undefined)

const { status, data } = await apiInstance.listContracts(
    cursor,
    includeDeleted,
    lastModifiedAtGte,
    lastModifiedAtLte,
    limit,
    offset,
    parentClient,
    skipCount
);
```

### Parameters

|Name | Type | Description  | Notes|
|------------- | ------------- | ------------- | -------------|
| **cursor** | [**string**] | Pass an empty value (&#x60;cursor&#x3D;&#x60;) to start cursor paging, then follow &#x60;next&#x60; until it is null. The value is opaque. &#x60;offset&#x60; is ignored in cursor mode. Check &#x60;pagination_mode&#x60;: if the current sort can\&#39;t be paged by cursor, the page is served by offset paging instead. | (optional) defaults to undefined|
| **includeDeleted** | [**boolean**] | When set to \&#39;true\&#39;, returns ONLY deleted records instead of active records. Deleted records contain minimal data: \&#39;id\&#39;, \&#39;is_deleted&#x3D;true\&#39;, \&#39;deleted_at\&#39; timestamp, and \&#39;last_modified_at\&#39; (the last edit before the delete, so track deletes by \&#39;deleted_at\&#39;). When \&#39;false\&#39; or omitted, returns ONLY active records. This provides clean separation between active and deleted data. | (optional) defaults to false|
| **lastModifiedAtGte** | [**string**] | Filter for records modified on or after this timestamp. Format: ISO 8601 (e.g., \&#39;2024-01-01T00:00:00Z\&#39; or \&#39;2024-01-01\&#39;). Works with both active records and deleted records (filters by deletion time for deleted records). | (optional) defaults to undefined|
| **lastModifiedAtLte** | [**string**] | Filter for records modified on or before this timestamp. Format: ISO 8601 (e.g., \&#39;2024-12-31T23:59:59Z\&#39; or \&#39;2024-12-31\&#39;). Works with both active records and deleted records (filters by deletion time for deleted records). | (optional) defaults to undefined|
| **limit** | [**number**] | Number of results to return per page. | (optional) defaults to undefined|
| **offset** | [**number**] | The initial index from which to return the results. | (optional) defaults to undefined|
| **parentClient** | [**number**] | Filter by parent client (Vendor) ID. Returns contracts for the specified client and all of its descendants via vendor lineage. Does not filter the list of deleted contracts (include_deleted&#x3D;true). | (optional) defaults to undefined|
| **skipCount** | [**boolean**] | Set to &#x60;true&#x60; to skip counting every match. &#x60;count&#x60; is then a lower bound, and &#x60;next&#x60; is null on the last page. | (optional) defaults to undefined|


### Return type

**PaginatedContractList**

### Authorization

[oauthApp](../README.md#oauthApp), [apiKey](../README.md#apiKey)

### HTTP request headers

 - **Content-Type**: Not defined
 - **Accept**: application/json


### HTTP response details
| Status code | Description | Response headers |
|-------------|-------------|------------------|
|**200** | OK |  -  |

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to Model list]](../README.md#documentation-for-models) [[Back to README]](../README.md)

# **listPrepaidCommitConsumption**
> PaginatedContractPrepaidCommitConsumptionList listPrepaidCommitConsumption()


### Example

```typescript
import {
    RevenueRecognitionApi,
    Configuration
} from 'campfire-typescript-sdk';

const configuration = new Configuration();
const apiInstance = new RevenueRecognitionApi(configuration);

let commitId: number; // (default to undefined)
let contractId: number; // (default to undefined)
let limit: number; //Number of results to return per page. (optional) (default to undefined)
let offset: number; //The initial index from which to return the results. (optional) (default to undefined)
let skipCount: boolean; //Set to `true` to skip counting every match. `count` is then a lower bound, and `next` is null on the last page. (optional) (default to undefined)

const { status, data } = await apiInstance.listPrepaidCommitConsumption(
    commitId,
    contractId,
    limit,
    offset,
    skipCount
);
```

### Parameters

|Name | Type | Description  | Notes|
|------------- | ------------- | ------------- | -------------|
| **commitId** | [**number**] |  | defaults to undefined|
| **contractId** | [**number**] |  | defaults to undefined|
| **limit** | [**number**] | Number of results to return per page. | (optional) defaults to undefined|
| **offset** | [**number**] | The initial index from which to return the results. | (optional) defaults to undefined|
| **skipCount** | [**boolean**] | Set to &#x60;true&#x60; to skip counting every match. &#x60;count&#x60; is then a lower bound, and &#x60;next&#x60; is null on the last page. | (optional) defaults to undefined|


### Return type

**PaginatedContractPrepaidCommitConsumptionList**

### Authorization

[oauthApp](../README.md#oauthApp), [apiKey](../README.md#apiKey)

### HTTP request headers

 - **Content-Type**: Not defined
 - **Accept**: application/json


### HTTP response details
| Status code | Description | Response headers |
|-------------|-------------|------------------|
|**200** | OK |  -  |

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to Model list]](../README.md#documentation-for-models) [[Back to README]](../README.md)

# **listPrepaidCommitUsageEvents**
> PaginatedPrepaidUsageEventList listPrepaidCommitUsageEvents()


### Example

```typescript
import {
    RevenueRecognitionApi,
    Configuration
} from 'campfire-typescript-sdk';

const configuration = new Configuration();
const apiInstance = new RevenueRecognitionApi(configuration);

let commitId: number; // (default to undefined)
let contractId: number; // (default to undefined)
let limit: number; //Number of results to return per page. (optional) (default to undefined)
let offset: number; //The initial index from which to return the results. (optional) (default to undefined)
let skipCount: boolean; //Set to `true` to skip counting every match. `count` is then a lower bound, and `next` is null on the last page. (optional) (default to undefined)

const { status, data } = await apiInstance.listPrepaidCommitUsageEvents(
    commitId,
    contractId,
    limit,
    offset,
    skipCount
);
```

### Parameters

|Name | Type | Description  | Notes|
|------------- | ------------- | ------------- | -------------|
| **commitId** | [**number**] |  | defaults to undefined|
| **contractId** | [**number**] |  | defaults to undefined|
| **limit** | [**number**] | Number of results to return per page. | (optional) defaults to undefined|
| **offset** | [**number**] | The initial index from which to return the results. | (optional) defaults to undefined|
| **skipCount** | [**boolean**] | Set to &#x60;true&#x60; to skip counting every match. &#x60;count&#x60; is then a lower bound, and &#x60;next&#x60; is null on the last page. | (optional) defaults to undefined|


### Return type

**PaginatedPrepaidUsageEventList**

### Authorization

[oauthApp](../README.md#oauthApp), [apiKey](../README.md#apiKey)

### HTTP request headers

 - **Content-Type**: Not defined
 - **Accept**: application/json


### HTTP response details
| Status code | Description | Response headers |
|-------------|-------------|------------------|
|**200** | OK |  -  |

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to Model list]](../README.md#documentation-for-models) [[Back to README]](../README.md)

# **listPrepaidCommits**
> PaginatedContractPrepaidCommitList listPrepaidCommits()


### Example

```typescript
import {
    RevenueRecognitionApi,
    Configuration
} from 'campfire-typescript-sdk';

const configuration = new Configuration();
const apiInstance = new RevenueRecognitionApi(configuration);

let contractId: number; // (default to undefined)
let limit: number; //Number of results to return per page. (optional) (default to undefined)
let offset: number; //The initial index from which to return the results. (optional) (default to undefined)
let skipCount: boolean; //Set to `true` to skip counting every match. `count` is then a lower bound, and `next` is null on the last page. (optional) (default to undefined)

const { status, data } = await apiInstance.listPrepaidCommits(
    contractId,
    limit,
    offset,
    skipCount
);
```

### Parameters

|Name | Type | Description  | Notes|
|------------- | ------------- | ------------- | -------------|
| **contractId** | [**number**] |  | defaults to undefined|
| **limit** | [**number**] | Number of results to return per page. | (optional) defaults to undefined|
| **offset** | [**number**] | The initial index from which to return the results. | (optional) defaults to undefined|
| **skipCount** | [**boolean**] | Set to &#x60;true&#x60; to skip counting every match. &#x60;count&#x60; is then a lower bound, and &#x60;next&#x60; is null on the last page. | (optional) defaults to undefined|


### Return type

**PaginatedContractPrepaidCommitList**

### Authorization

[oauthApp](../README.md#oauthApp), [apiKey](../README.md#apiKey)

### HTTP request headers

 - **Content-Type**: Not defined
 - **Accept**: application/json


### HTTP response details
| Status code | Description | Response headers |
|-------------|-------------|------------------|
|**200** | OK |  -  |

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to Model list]](../README.md#documentation-for-models) [[Back to README]](../README.md)

# **listProductBundles**
> PaginatedProductBundleList listProductBundles()

         Retrieve a list of product bundles with optional filtering and sorting.          Supports including soft-deleted records for audit and recovery purposes.         When include_deleted=true, returns ONLY deleted records instead of active records.         Deleted records contain minimal data: \'id\', \'is_deleted=true\', \'deleted_at\' timestamp,         and \'last_modified_at\'. When \'false\' or omitted, returns ONLY active records.         This provides clean separation between active and deleted data.         

### Example

```typescript
import {
    RevenueRecognitionApi,
    Configuration
} from 'campfire-typescript-sdk';

const configuration = new Configuration();
const apiInstance = new RevenueRecognitionApi(configuration);

let includeDeleted: boolean; //When set to \'true\', returns ONLY deleted records instead of active records. Deleted records contain minimal data: \'id\', \'is_deleted=true\', \'deleted_at\' timestamp, and \'last_modified_at\' (the last edit before the delete, so track deletes by \'deleted_at\'). When \'false\' or omitted, returns ONLY active records. This provides clean separation between active and deleted data. (optional) (default to false)
let lastModifiedAtGte: string; //Filter for records modified on or after this timestamp. Format: ISO 8601 (e.g., \'2024-01-01T00:00:00Z\' or \'2024-01-01\'). Works with both active records and deleted records (filters by deletion time for deleted records). (optional) (default to undefined)
let lastModifiedAtLte: string; //Filter for records modified on or before this timestamp. Format: ISO 8601 (e.g., \'2024-12-31T23:59:59Z\' or \'2024-12-31\'). Works with both active records and deleted records (filters by deletion time for deleted records). (optional) (default to undefined)
let limit: number; //Number of results to return per page. (optional) (default to undefined)
let offset: number; //The initial index from which to return the results. (optional) (default to undefined)
let skipCount: boolean; //Set to `true` to skip counting every match. `count` is then a lower bound, and `next` is null on the last page. (optional) (default to undefined)

const { status, data } = await apiInstance.listProductBundles(
    includeDeleted,
    lastModifiedAtGte,
    lastModifiedAtLte,
    limit,
    offset,
    skipCount
);
```

### Parameters

|Name | Type | Description  | Notes|
|------------- | ------------- | ------------- | -------------|
| **includeDeleted** | [**boolean**] | When set to \&#39;true\&#39;, returns ONLY deleted records instead of active records. Deleted records contain minimal data: \&#39;id\&#39;, \&#39;is_deleted&#x3D;true\&#39;, \&#39;deleted_at\&#39; timestamp, and \&#39;last_modified_at\&#39; (the last edit before the delete, so track deletes by \&#39;deleted_at\&#39;). When \&#39;false\&#39; or omitted, returns ONLY active records. This provides clean separation between active and deleted data. | (optional) defaults to false|
| **lastModifiedAtGte** | [**string**] | Filter for records modified on or after this timestamp. Format: ISO 8601 (e.g., \&#39;2024-01-01T00:00:00Z\&#39; or \&#39;2024-01-01\&#39;). Works with both active records and deleted records (filters by deletion time for deleted records). | (optional) defaults to undefined|
| **lastModifiedAtLte** | [**string**] | Filter for records modified on or before this timestamp. Format: ISO 8601 (e.g., \&#39;2024-12-31T23:59:59Z\&#39; or \&#39;2024-12-31\&#39;). Works with both active records and deleted records (filters by deletion time for deleted records). | (optional) defaults to undefined|
| **limit** | [**number**] | Number of results to return per page. | (optional) defaults to undefined|
| **offset** | [**number**] | The initial index from which to return the results. | (optional) defaults to undefined|
| **skipCount** | [**boolean**] | Set to &#x60;true&#x60; to skip counting every match. &#x60;count&#x60; is then a lower bound, and &#x60;next&#x60; is null on the last page. | (optional) defaults to undefined|


### Return type

**PaginatedProductBundleList**

### Authorization

[oauthApp](../README.md#oauthApp), [apiKey](../README.md#apiKey)

### HTTP request headers

 - **Content-Type**: Not defined
 - **Accept**: application/json


### HTTP response details
| Status code | Description | Response headers |
|-------------|-------------|------------------|
|**200** | OK |  -  |

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to Model list]](../README.md#documentation-for-models) [[Back to README]](../README.md)

# **listProducts**
> PaginatedProductList listProducts()

         Retrieve a list of contract products with optional filtering and sorting.          Supports including soft-deleted records for audit and recovery purposes.         When include_deleted=true, returns ONLY deleted records instead of active records.         Deleted records contain minimal data: \'id\', \'is_deleted=true\', \'deleted_at\' timestamp,         and \'last_modified_at\'. When \'false\' or omitted, returns ONLY active records.         This provides clean separation between active and deleted data.         

### Example

```typescript
import {
    RevenueRecognitionApi,
    Configuration
} from 'campfire-typescript-sdk';

const configuration = new Configuration();
const apiInstance = new RevenueRecognitionApi(configuration);

let cursor: string; //Pass an empty value (`cursor=`) to start cursor paging, then follow `next` until it is null. The value is opaque. `offset` is ignored in cursor mode. Check `pagination_mode`: if the current sort can\'t be paged by cursor, the page is served by offset paging instead. (optional) (default to undefined)
let includeDeleted: boolean; //When set to \'true\', returns ONLY deleted records instead of active records. Deleted records contain minimal data: \'id\', \'is_deleted=true\', \'deleted_at\' timestamp, and \'last_modified_at\' (the last edit before the delete, so track deletes by \'deleted_at\'). When \'false\' or omitted, returns ONLY active records. This provides clean separation between active and deleted data. (optional) (default to false)
let lastModifiedAtGte: string; //Filter for records modified on or after this timestamp. Format: ISO 8601 (e.g., \'2024-01-01T00:00:00Z\' or \'2024-01-01\'). Works with both active records and deleted records (filters by deletion time for deleted records). (optional) (default to undefined)
let lastModifiedAtLte: string; //Filter for records modified on or before this timestamp. Format: ISO 8601 (e.g., \'2024-12-31T23:59:59Z\' or \'2024-12-31\'). Works with both active records and deleted records (filters by deletion time for deleted records). (optional) (default to undefined)
let limit: number; //Number of results to return per page. (optional) (default to undefined)
let offset: number; //The initial index from which to return the results. (optional) (default to undefined)
let skipCount: boolean; //Set to `true` to skip counting every match. `count` is then a lower bound, and `next` is null on the last page. (optional) (default to undefined)

const { status, data } = await apiInstance.listProducts(
    cursor,
    includeDeleted,
    lastModifiedAtGte,
    lastModifiedAtLte,
    limit,
    offset,
    skipCount
);
```

### Parameters

|Name | Type | Description  | Notes|
|------------- | ------------- | ------------- | -------------|
| **cursor** | [**string**] | Pass an empty value (&#x60;cursor&#x3D;&#x60;) to start cursor paging, then follow &#x60;next&#x60; until it is null. The value is opaque. &#x60;offset&#x60; is ignored in cursor mode. Check &#x60;pagination_mode&#x60;: if the current sort can\&#39;t be paged by cursor, the page is served by offset paging instead. | (optional) defaults to undefined|
| **includeDeleted** | [**boolean**] | When set to \&#39;true\&#39;, returns ONLY deleted records instead of active records. Deleted records contain minimal data: \&#39;id\&#39;, \&#39;is_deleted&#x3D;true\&#39;, \&#39;deleted_at\&#39; timestamp, and \&#39;last_modified_at\&#39; (the last edit before the delete, so track deletes by \&#39;deleted_at\&#39;). When \&#39;false\&#39; or omitted, returns ONLY active records. This provides clean separation between active and deleted data. | (optional) defaults to false|
| **lastModifiedAtGte** | [**string**] | Filter for records modified on or after this timestamp. Format: ISO 8601 (e.g., \&#39;2024-01-01T00:00:00Z\&#39; or \&#39;2024-01-01\&#39;). Works with both active records and deleted records (filters by deletion time for deleted records). | (optional) defaults to undefined|
| **lastModifiedAtLte** | [**string**] | Filter for records modified on or before this timestamp. Format: ISO 8601 (e.g., \&#39;2024-12-31T23:59:59Z\&#39; or \&#39;2024-12-31\&#39;). Works with both active records and deleted records (filters by deletion time for deleted records). | (optional) defaults to undefined|
| **limit** | [**number**] | Number of results to return per page. | (optional) defaults to undefined|
| **offset** | [**number**] | The initial index from which to return the results. | (optional) defaults to undefined|
| **skipCount** | [**boolean**] | Set to &#x60;true&#x60; to skip counting every match. &#x60;count&#x60; is then a lower bound, and &#x60;next&#x60; is null on the last page. | (optional) defaults to undefined|


### Return type

**PaginatedProductList**

### Authorization

[oauthApp](../README.md#oauthApp), [apiKey](../README.md#apiKey)

### HTTP request headers

 - **Content-Type**: Not defined
 - **Accept**: application/json


### HTTP response details
| Status code | Description | Response headers |
|-------------|-------------|------------------|
|**200** | OK |  -  |

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to Model list]](../README.md#documentation-for-models) [[Back to README]](../README.md)

# **listRevenueTransactions**
> PaginatedRevenueTransactionList listRevenueTransactions()

         Retrieve a list of revenue transactions with optional filtering and sorting.          Supports including soft-deleted records for audit and recovery purposes.         When include_deleted=true, returns ONLY deleted records instead of active records.         Deleted records contain minimal data: \'id\', \'is_deleted=true\', \'deleted_at\' timestamp,         and \'last_modified_at\'. When \'false\' or omitted, returns ONLY active records.         This provides clean separation between active and deleted data.         

### Example

```typescript
import {
    RevenueRecognitionApi,
    Configuration
} from 'campfire-typescript-sdk';

const configuration = new Configuration();
const apiInstance = new RevenueRecognitionApi(configuration);

let includeDeleted: boolean; //When set to \'true\', returns ONLY deleted records instead of active records. Deleted records contain minimal data: \'id\', \'is_deleted=true\', \'deleted_at\' timestamp, and \'last_modified_at\' (the last edit before the delete, so track deletes by \'deleted_at\'). When \'false\' or omitted, returns ONLY active records. This provides clean separation between active and deleted data. (optional) (default to false)
let lastModifiedAtGte: string; //Filter for records modified on or after this timestamp. Format: ISO 8601 (e.g., \'2024-01-01T00:00:00Z\' or \'2024-01-01\'). Works with both active records and deleted records (filters by deletion time for deleted records). (optional) (default to undefined)
let lastModifiedAtLte: string; //Filter for records modified on or before this timestamp. Format: ISO 8601 (e.g., \'2024-12-31T23:59:59Z\' or \'2024-12-31\'). Works with both active records and deleted records (filters by deletion time for deleted records). (optional) (default to undefined)
let limit: number; //Number of results to return per page. (optional) (default to undefined)
let offset: number; //The initial index from which to return the results. (optional) (default to undefined)
let skipCount: boolean; //Set to `true` to skip counting every match. `count` is then a lower bound, and `next` is null on the last page. (optional) (default to undefined)

const { status, data } = await apiInstance.listRevenueTransactions(
    includeDeleted,
    lastModifiedAtGte,
    lastModifiedAtLte,
    limit,
    offset,
    skipCount
);
```

### Parameters

|Name | Type | Description  | Notes|
|------------- | ------------- | ------------- | -------------|
| **includeDeleted** | [**boolean**] | When set to \&#39;true\&#39;, returns ONLY deleted records instead of active records. Deleted records contain minimal data: \&#39;id\&#39;, \&#39;is_deleted&#x3D;true\&#39;, \&#39;deleted_at\&#39; timestamp, and \&#39;last_modified_at\&#39; (the last edit before the delete, so track deletes by \&#39;deleted_at\&#39;). When \&#39;false\&#39; or omitted, returns ONLY active records. This provides clean separation between active and deleted data. | (optional) defaults to false|
| **lastModifiedAtGte** | [**string**] | Filter for records modified on or after this timestamp. Format: ISO 8601 (e.g., \&#39;2024-01-01T00:00:00Z\&#39; or \&#39;2024-01-01\&#39;). Works with both active records and deleted records (filters by deletion time for deleted records). | (optional) defaults to undefined|
| **lastModifiedAtLte** | [**string**] | Filter for records modified on or before this timestamp. Format: ISO 8601 (e.g., \&#39;2024-12-31T23:59:59Z\&#39; or \&#39;2024-12-31\&#39;). Works with both active records and deleted records (filters by deletion time for deleted records). | (optional) defaults to undefined|
| **limit** | [**number**] | Number of results to return per page. | (optional) defaults to undefined|
| **offset** | [**number**] | The initial index from which to return the results. | (optional) defaults to undefined|
| **skipCount** | [**boolean**] | Set to &#x60;true&#x60; to skip counting every match. &#x60;count&#x60; is then a lower bound, and &#x60;next&#x60; is null on the last page. | (optional) defaults to undefined|


### Return type

**PaginatedRevenueTransactionList**

### Authorization

[oauthApp](../README.md#oauthApp), [apiKey](../README.md#apiKey)

### HTTP request headers

 - **Content-Type**: Not defined
 - **Accept**: application/json


### HTTP response details
| Status code | Description | Response headers |
|-------------|-------------|------------------|
|**200** | OK |  -  |

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to Model list]](../README.md#documentation-for-models) [[Back to README]](../README.md)

# **modifySubscriptionSchedule**
> Array<ContractSubscriptionLine> modifySubscriptionSchedule(generageSubscriptionScheduleRequest)

Generate a modified subscription schedule by comparing a new schedule against an existing subscription. Returns the delta between the original and modified schedules, with support for catch-up accounting and contract end date modifications.

### Example

```typescript
import {
    RevenueRecognitionApi,
    Configuration,
    GenerageSubscriptionScheduleRequest
} from 'campfire-typescript-sdk';

const configuration = new Configuration();
const apiInstance = new RevenueRecognitionApi(configuration);

let generageSubscriptionScheduleRequest: GenerageSubscriptionScheduleRequest; //

const { status, data } = await apiInstance.modifySubscriptionSchedule(
    generageSubscriptionScheduleRequest
);
```

### Parameters

|Name | Type | Description  | Notes|
|------------- | ------------- | ------------- | -------------|
| **generageSubscriptionScheduleRequest** | **GenerageSubscriptionScheduleRequest**|  | |


### Return type

**Array<ContractSubscriptionLine>**

### Authorization

[oauthApp](../README.md#oauthApp), [apiKey](../README.md#apiKey)

### HTTP request headers

 - **Content-Type**: application/json, application/x-www-form-urlencoded, multipart/form-data
 - **Accept**: application/json


### HTTP response details
| Status code | Description | Response headers |
|-------------|-------------|------------------|
|**200** | OK |  -  |

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to Model list]](../README.md#documentation-for-models) [[Back to README]](../README.md)

# **parseContract**
> { [key: string]: any; } parseContract()

Parse contract details from uploaded PDF files using AI.

### Example

```typescript
import {
    RevenueRecognitionApi,
    Configuration
} from 'campfire-typescript-sdk';

const configuration = new Configuration();
const apiInstance = new RevenueRecognitionApi(configuration);

const { status, data } = await apiInstance.parseContract();
```

### Parameters
This endpoint does not have any parameters.


### Return type

**{ [key: string]: any; }**

### Authorization

[oauthApp](../README.md#oauthApp), [apiKey](../README.md#apiKey)

### HTTP request headers

 - **Content-Type**: Not defined
 - **Accept**: application/json


### HTTP response details
| Status code | Description | Response headers |
|-------------|-------------|------------------|
|**200** | Contract details extracted from the contract document, or only &#x60;is_evergreen: true&#x60; for an evergreen contract. |  -  |

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to Model list]](../README.md#documentation-for-models) [[Back to README]](../README.md)

# **partialUpdatePrepaidCommit**
> ContractPrepaidCommit partialUpdatePrepaidCommit()


### Example

```typescript
import {
    RevenueRecognitionApi,
    Configuration,
    PatchedContractPrepaidCommitRequest
} from 'campfire-typescript-sdk';

const configuration = new Configuration();
const apiInstance = new RevenueRecognitionApi(configuration);

let contractId: number; // (default to undefined)
let id: number; // (default to undefined)
let patchedContractPrepaidCommitRequest: PatchedContractPrepaidCommitRequest; // (optional)

const { status, data } = await apiInstance.partialUpdatePrepaidCommit(
    contractId,
    id,
    patchedContractPrepaidCommitRequest
);
```

### Parameters

|Name | Type | Description  | Notes|
|------------- | ------------- | ------------- | -------------|
| **patchedContractPrepaidCommitRequest** | **PatchedContractPrepaidCommitRequest**|  | |
| **contractId** | [**number**] |  | defaults to undefined|
| **id** | [**number**] |  | defaults to undefined|


### Return type

**ContractPrepaidCommit**

### Authorization

[oauthApp](../README.md#oauthApp), [apiKey](../README.md#apiKey)

### HTTP request headers

 - **Content-Type**: application/json, application/x-www-form-urlencoded, multipart/form-data
 - **Accept**: application/json


### HTTP response details
| Status code | Description | Response headers |
|-------------|-------------|------------------|
|**200** | OK |  -  |
|**202** | Accepted |  -  |

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to Model list]](../README.md#documentation-for-models) [[Back to README]](../README.md)

# **processPrepaidCommitAdjustments**
> PrepaidCommitProcessAdjustmentsNoopResponse processPrepaidCommitAdjustments()

Process adjustment events for a prepaid commit and create credit memos.

### Example

```typescript
import {
    RevenueRecognitionApi,
    Configuration
} from 'campfire-typescript-sdk';

const configuration = new Configuration();
const apiInstance = new RevenueRecognitionApi(configuration);

let commitId: number; // (default to undefined)
let contractId: number; // (default to undefined)

const { status, data } = await apiInstance.processPrepaidCommitAdjustments(
    commitId,
    contractId
);
```

### Parameters

|Name | Type | Description  | Notes|
|------------- | ------------- | ------------- | -------------|
| **commitId** | [**number**] |  | defaults to undefined|
| **contractId** | [**number**] |  | defaults to undefined|


### Return type

**PrepaidCommitProcessAdjustmentsNoopResponse**

### Authorization

[oauthApp](../README.md#oauthApp), [apiKey](../README.md#apiKey)

### HTTP request headers

 - **Content-Type**: Not defined
 - **Accept**: application/json


### HTTP response details
| Status code | Description | Response headers |
|-------------|-------------|------------------|
|**200** | OK |  -  |
|**201** | Created |  -  |

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to Model list]](../README.md#documentation-for-models) [[Back to README]](../README.md)

# **reverseContractSubscriptionFully**
> ContractSubscriptionFullReversalResponse reverseContractSubscriptionFully(contractSubscriptionFullReversalRequest)

Wraps ``CreateModelMixin.create`` (or any method named ``create``) with ``Idempotency-Key`` handling.  Place this mixin **before** the view\'s other base classes so its ``create`` overrides the inherited one::      class JournalEntryListCreate(         IdempotentCreateMixin,         HistoryFilteringMixin,         ListCreateAPIView,     ):         ...

### Example

```typescript
import {
    RevenueRecognitionApi,
    Configuration,
    ContractSubscriptionFullReversalRequest
} from 'campfire-typescript-sdk';

const configuration = new Configuration();
const apiInstance = new RevenueRecognitionApi(configuration);

let contractId: number; // (default to undefined)
let id: number; // (default to undefined)
let contractSubscriptionFullReversalRequest: ContractSubscriptionFullReversalRequest; //

const { status, data } = await apiInstance.reverseContractSubscriptionFully(
    contractId,
    id,
    contractSubscriptionFullReversalRequest
);
```

### Parameters

|Name | Type | Description  | Notes|
|------------- | ------------- | ------------- | -------------|
| **contractSubscriptionFullReversalRequest** | **ContractSubscriptionFullReversalRequest**|  | |
| **contractId** | [**number**] |  | defaults to undefined|
| **id** | [**number**] |  | defaults to undefined|


### Return type

**ContractSubscriptionFullReversalResponse**

### Authorization

[oauthApp](../README.md#oauthApp), [apiKey](../README.md#apiKey)

### HTTP request headers

 - **Content-Type**: application/json, application/x-www-form-urlencoded, multipart/form-data
 - **Accept**: application/json


### HTTP response details
| Status code | Description | Response headers |
|-------------|-------------|------------------|
|**200** | Existing reversal replayed. |  -  |
|**201** | Created |  -  |
|**202** | Reversal submitted for approval; no accounting changes posted. |  -  |
|**400** | The subscription or funding cannot be reversed safely. |  -  |
|**403** | Missing contract or credit-memo permission. |  -  |
|**409** | Usage processing is in progress; retry after it completes. |  -  |

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to Model list]](../README.md#documentation-for-models) [[Back to README]](../README.md)

# **rrApiV1ContractsBulkSearchCreate**
> Array<RrApiV1ContractsBulkSearchCreate200ResponseInner> rrApiV1ContractsBulkSearchCreate(bulkContractSearchRequest)

Search for contracts by deal_name, Campfire contract id, or CRM deal id in a single request.

### Example

```typescript
import {
    RevenueRecognitionApi,
    Configuration,
    BulkContractSearchRequest
} from 'campfire-typescript-sdk';

const configuration = new Configuration();
const apiInstance = new RevenueRecognitionApi(configuration);

let bulkContractSearchRequest: BulkContractSearchRequest; //

const { status, data } = await apiInstance.rrApiV1ContractsBulkSearchCreate(
    bulkContractSearchRequest
);
```

### Parameters

|Name | Type | Description  | Notes|
|------------- | ------------- | ------------- | -------------|
| **bulkContractSearchRequest** | **BulkContractSearchRequest**|  | |


### Return type

**Array<RrApiV1ContractsBulkSearchCreate200ResponseInner>**

### Authorization

[oauthApp](../README.md#oauthApp), [apiKey](../README.md#apiKey)

### HTTP request headers

 - **Content-Type**: application/json, application/x-www-form-urlencoded, multipart/form-data
 - **Accept**: application/json


### HTTP response details
| Status code | Description | Response headers |
|-------------|-------------|------------------|
|**200** | OK |  -  |

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to Model list]](../README.md#documentation-for-models) [[Back to README]](../README.md)

# **rrApiV1ContractsBundlesDestroy**
> { [key: string]: any; } rrApiV1ContractsBundlesDestroy()


### Example

```typescript
import {
    RevenueRecognitionApi,
    Configuration
} from 'campfire-typescript-sdk';

const configuration = new Configuration();
const apiInstance = new RevenueRecognitionApi(configuration);

let contractId: number; // (default to undefined)
let id: number; // (default to undefined)

const { status, data } = await apiInstance.rrApiV1ContractsBundlesDestroy(
    contractId,
    id
);
```

### Parameters

|Name | Type | Description  | Notes|
|------------- | ------------- | ------------- | -------------|
| **contractId** | [**number**] |  | defaults to undefined|
| **id** | [**number**] |  | defaults to undefined|


### Return type

**{ [key: string]: any; }**

### Authorization

[oauthApp](../README.md#oauthApp), [apiKey](../README.md#apiKey)

### HTTP request headers

 - **Content-Type**: Not defined
 - **Accept**: application/json


### HTTP response details
| Status code | Description | Response headers |
|-------------|-------------|------------------|
|**204** | No response body |  -  |
|**202** | Draft Queue record submitted for approval; the bundle has not been deleted. |  -  |
|**403** | Contract permission or approval requirements are not met. |  -  |
|**404** | Bundle not found, or the draft being approved does not belong to this bundle. |  -  |
|**409** | A Draft Queue record for this bundle is already pending approval. |  -  |

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to Model list]](../README.md#documentation-for-models) [[Back to README]](../README.md)

# **rrApiV1ContractsBundlesPartialUpdate**
> ContractBundle rrApiV1ContractsBundlesPartialUpdate()


### Example

```typescript
import {
    RevenueRecognitionApi,
    Configuration,
    PatchedContractBundleRequest
} from 'campfire-typescript-sdk';

const configuration = new Configuration();
const apiInstance = new RevenueRecognitionApi(configuration);

let contractId: number; // (default to undefined)
let id: number; // (default to undefined)
let patchedContractBundleRequest: PatchedContractBundleRequest; // (optional)

const { status, data } = await apiInstance.rrApiV1ContractsBundlesPartialUpdate(
    contractId,
    id,
    patchedContractBundleRequest
);
```

### Parameters

|Name | Type | Description  | Notes|
|------------- | ------------- | ------------- | -------------|
| **patchedContractBundleRequest** | **PatchedContractBundleRequest**|  | |
| **contractId** | [**number**] |  | defaults to undefined|
| **id** | [**number**] |  | defaults to undefined|


### Return type

**ContractBundle**

### Authorization

[oauthApp](../README.md#oauthApp), [apiKey](../README.md#apiKey)

### HTTP request headers

 - **Content-Type**: application/json, application/x-www-form-urlencoded, multipart/form-data
 - **Accept**: application/json


### HTTP response details
| Status code | Description | Response headers |
|-------------|-------------|------------------|
|**200** | OK |  -  |
|**202** | Draft Queue record submitted for approval; the bundle has not been updated. |  -  |
|**403** | Contract permission or approval requirements are not met. |  -  |

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to Model list]](../README.md#documentation-for-models) [[Back to README]](../README.md)

# **rrApiV1ContractsBundlesRetrieve**
> ContractBundle rrApiV1ContractsBundlesRetrieve()


### Example

```typescript
import {
    RevenueRecognitionApi,
    Configuration
} from 'campfire-typescript-sdk';

const configuration = new Configuration();
const apiInstance = new RevenueRecognitionApi(configuration);

let contractId: number; // (default to undefined)
let id: number; // (default to undefined)

const { status, data } = await apiInstance.rrApiV1ContractsBundlesRetrieve(
    contractId,
    id
);
```

### Parameters

|Name | Type | Description  | Notes|
|------------- | ------------- | ------------- | -------------|
| **contractId** | [**number**] |  | defaults to undefined|
| **id** | [**number**] |  | defaults to undefined|


### Return type

**ContractBundle**

### Authorization

[apiKey](../README.md#apiKey)

### HTTP request headers

 - **Content-Type**: Not defined
 - **Accept**: application/json


### HTTP response details
| Status code | Description | Response headers |
|-------------|-------------|------------------|
|**200** | OK |  -  |

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to Model list]](../README.md#documentation-for-models) [[Back to README]](../README.md)

# **rrApiV1ContractsBundlesUpdate**
> ContractBundle rrApiV1ContractsBundlesUpdate(contractBundleRequest)


### Example

```typescript
import {
    RevenueRecognitionApi,
    Configuration,
    ContractBundleRequest
} from 'campfire-typescript-sdk';

const configuration = new Configuration();
const apiInstance = new RevenueRecognitionApi(configuration);

let contractId: number; // (default to undefined)
let id: number; // (default to undefined)
let contractBundleRequest: ContractBundleRequest; //

const { status, data } = await apiInstance.rrApiV1ContractsBundlesUpdate(
    contractId,
    id,
    contractBundleRequest
);
```

### Parameters

|Name | Type | Description  | Notes|
|------------- | ------------- | ------------- | -------------|
| **contractBundleRequest** | **ContractBundleRequest**|  | |
| **contractId** | [**number**] |  | defaults to undefined|
| **id** | [**number**] |  | defaults to undefined|


### Return type

**ContractBundle**

### Authorization

[oauthApp](../README.md#oauthApp), [apiKey](../README.md#apiKey)

### HTTP request headers

 - **Content-Type**: application/json, application/x-www-form-urlencoded, multipart/form-data
 - **Accept**: application/json


### HTTP response details
| Status code | Description | Response headers |
|-------------|-------------|------------------|
|**200** | OK |  -  |
|**202** | Draft Queue record submitted for approval; the bundle has not been updated. |  -  |
|**403** | Contract permission or approval requirements are not met. |  -  |

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to Model list]](../README.md#documentation-for-models) [[Back to README]](../README.md)

# **rrApiV1ContractsDeleteCreate**
> rrApiV1ContractsDeleteCreate()

Delete the record. The body can carry a reason, which is saved to the audit log.

### Example

```typescript
import {
    RevenueRecognitionApi,
    Configuration,
    DeleteRequestRequest
} from 'campfire-typescript-sdk';

const configuration = new Configuration();
const apiInstance = new RevenueRecognitionApi(configuration);

let id: number; // (default to undefined)
let deleteRequestRequest: DeleteRequestRequest; // (optional)

const { status, data } = await apiInstance.rrApiV1ContractsDeleteCreate(
    id,
    deleteRequestRequest
);
```

### Parameters

|Name | Type | Description  | Notes|
|------------- | ------------- | ------------- | -------------|
| **deleteRequestRequest** | **DeleteRequestRequest**|  | |
| **id** | [**number**] |  | defaults to undefined|


### Return type

void (empty response body)

### Authorization

[oauthApp](../README.md#oauthApp), [apiKey](../README.md#apiKey)

### HTTP request headers

 - **Content-Type**: application/json, application/x-www-form-urlencoded, multipart/form-data
 - **Accept**: Not defined


### HTTP response details
| Status code | Description | Response headers |
|-------------|-------------|------------------|
|**204** | Deleted. |  -  |
|**202** | Sent for approval; the record is deleted once a reviewer approves. |  -  |

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to Model list]](../README.md#documentation-for-models) [[Back to README]](../README.md)

# **rrApiV1ContractsDestroy**
> DraftQueue rrApiV1ContractsDestroy()

Deprecated: use `POST /rr/api/v1/contracts/{id}/delete`, which also takes an optional reason for the audit log.

### Example

```typescript
import {
    RevenueRecognitionApi,
    Configuration
} from 'campfire-typescript-sdk';

const configuration = new Configuration();
const apiInstance = new RevenueRecognitionApi(configuration);

let id: number; // (default to undefined)

const { status, data } = await apiInstance.rrApiV1ContractsDestroy(
    id
);
```

### Parameters

|Name | Type | Description  | Notes|
|------------- | ------------- | ------------- | -------------|
| **id** | [**number**] |  | defaults to undefined|


### Return type

**DraftQueue**

### Authorization

[oauthApp](../README.md#oauthApp), [apiKey](../README.md#apiKey)

### HTTP request headers

 - **Content-Type**: Not defined
 - **Accept**: application/json


### HTTP response details
| Status code | Description | Response headers |
|-------------|-------------|------------------|
|**204** | No response body |  -  |
|**202** | Accepted |  -  |

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to Model list]](../README.md#documentation-for-models) [[Back to README]](../README.md)

# **rrApiV1ContractsDuplicateCreate**
> ContractDuplicateResponse rrApiV1ContractsDuplicateCreate()


### Example

```typescript
import {
    RevenueRecognitionApi,
    Configuration
} from 'campfire-typescript-sdk';

const configuration = new Configuration();
const apiInstance = new RevenueRecognitionApi(configuration);

let id: number; // (default to undefined)

const { status, data } = await apiInstance.rrApiV1ContractsDuplicateCreate(
    id
);
```

### Parameters

|Name | Type | Description  | Notes|
|------------- | ------------- | ------------- | -------------|
| **id** | [**number**] |  | defaults to undefined|


### Return type

**ContractDuplicateResponse**

### Authorization

[oauthApp](../README.md#oauthApp), [apiKey](../README.md#apiKey)

### HTTP request headers

 - **Content-Type**: Not defined
 - **Accept**: application/json


### HTTP response details
| Status code | Description | Response headers |
|-------------|-------------|------------------|
|**200** | OK |  -  |
|**403** | Contract create permission is missing, the caller is an OAuth app, or approval applies. |  -  |

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to Model list]](../README.md#documentation-for-models) [[Back to README]](../README.md)

# **rrApiV1ContractsMilestonesAllocationsPartialUpdate**
> ContractProductBundle rrApiV1ContractsMilestonesAllocationsPartialUpdate()

Partially update bundle allocations. Same behavior as PUT.

### Example

```typescript
import {
    RevenueRecognitionApi,
    Configuration,
    PatchedContractProductBundleUpdateRequest
} from 'campfire-typescript-sdk';

const configuration = new Configuration();
const apiInstance = new RevenueRecognitionApi(configuration);

let contractId: number; // (default to undefined)
let milestoneId: number; // (default to undefined)
let patchedContractProductBundleUpdateRequest: PatchedContractProductBundleUpdateRequest; // (optional)

const { status, data } = await apiInstance.rrApiV1ContractsMilestonesAllocationsPartialUpdate(
    contractId,
    milestoneId,
    patchedContractProductBundleUpdateRequest
);
```

### Parameters

|Name | Type | Description  | Notes|
|------------- | ------------- | ------------- | -------------|
| **patchedContractProductBundleUpdateRequest** | **PatchedContractProductBundleUpdateRequest**|  | |
| **contractId** | [**number**] |  | defaults to undefined|
| **milestoneId** | [**number**] |  | defaults to undefined|


### Return type

**ContractProductBundle**

### Authorization

[oauthApp](../README.md#oauthApp), [apiKey](../README.md#apiKey)

### HTTP request headers

 - **Content-Type**: application/json, application/x-www-form-urlencoded, multipart/form-data
 - **Accept**: application/json


### HTTP response details
| Status code | Description | Response headers |
|-------------|-------------|------------------|
|**200** | OK |  -  |

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to Model list]](../README.md#documentation-for-models) [[Back to README]](../README.md)

# **rrApiV1ContractsMilestonesAllocationsRetrieve**
> ContractProductBundle rrApiV1ContractsMilestonesAllocationsRetrieve()

Retrieve the current bundle allocation details for a contract subscription, milestone, or usage.

### Example

```typescript
import {
    RevenueRecognitionApi,
    Configuration
} from 'campfire-typescript-sdk';

const configuration = new Configuration();
const apiInstance = new RevenueRecognitionApi(configuration);

let contractId: number; // (default to undefined)
let milestoneId: number; // (default to undefined)

const { status, data } = await apiInstance.rrApiV1ContractsMilestonesAllocationsRetrieve(
    contractId,
    milestoneId
);
```

### Parameters

|Name | Type | Description  | Notes|
|------------- | ------------- | ------------- | -------------|
| **contractId** | [**number**] |  | defaults to undefined|
| **milestoneId** | [**number**] |  | defaults to undefined|


### Return type

**ContractProductBundle**

### Authorization

[apiKey](../README.md#apiKey)

### HTTP request headers

 - **Content-Type**: Not defined
 - **Accept**: application/json


### HTTP response details
| Status code | Description | Response headers |
|-------------|-------------|------------------|
|**200** | OK |  -  |

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to Model list]](../README.md#documentation-for-models) [[Back to README]](../README.md)

# **rrApiV1ContractsMilestonesAllocationsUpdate**
> ContractProductBundle rrApiV1ContractsMilestonesAllocationsUpdate(contractProductBundleUpdateRequest)

         Update the bundle allocations for a contract item.          The sum of all line amounts must equal the bundle\'s total_amount.         Changes will cascade to related RevenueTransactions and JournalEntries.         

### Example

```typescript
import {
    RevenueRecognitionApi,
    Configuration,
    ContractProductBundleUpdateRequest
} from 'campfire-typescript-sdk';

const configuration = new Configuration();
const apiInstance = new RevenueRecognitionApi(configuration);

let contractId: number; // (default to undefined)
let milestoneId: number; // (default to undefined)
let contractProductBundleUpdateRequest: ContractProductBundleUpdateRequest; //

const { status, data } = await apiInstance.rrApiV1ContractsMilestonesAllocationsUpdate(
    contractId,
    milestoneId,
    contractProductBundleUpdateRequest
);
```

### Parameters

|Name | Type | Description  | Notes|
|------------- | ------------- | ------------- | -------------|
| **contractProductBundleUpdateRequest** | **ContractProductBundleUpdateRequest**|  | |
| **contractId** | [**number**] |  | defaults to undefined|
| **milestoneId** | [**number**] |  | defaults to undefined|


### Return type

**ContractProductBundle**

### Authorization

[oauthApp](../README.md#oauthApp), [apiKey](../README.md#apiKey)

### HTTP request headers

 - **Content-Type**: application/json, application/x-www-form-urlencoded, multipart/form-data
 - **Accept**: application/json


### HTTP response details
| Status code | Description | Response headers |
|-------------|-------------|------------------|
|**200** | OK |  -  |

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to Model list]](../README.md#documentation-for-models) [[Back to README]](../README.md)

# **rrApiV1ContractsMilestonesDeleteCreate**
> rrApiV1ContractsMilestonesDeleteCreate()

Delete the record. The body can carry a reason, which is saved to the audit log.

### Example

```typescript
import {
    RevenueRecognitionApi,
    Configuration,
    DeleteRequestRequest
} from 'campfire-typescript-sdk';

const configuration = new Configuration();
const apiInstance = new RevenueRecognitionApi(configuration);

let contractId: number; // (default to undefined)
let id: number; // (default to undefined)
let deleteRequestRequest: DeleteRequestRequest; // (optional)

const { status, data } = await apiInstance.rrApiV1ContractsMilestonesDeleteCreate(
    contractId,
    id,
    deleteRequestRequest
);
```

### Parameters

|Name | Type | Description  | Notes|
|------------- | ------------- | ------------- | -------------|
| **deleteRequestRequest** | **DeleteRequestRequest**|  | |
| **contractId** | [**number**] |  | defaults to undefined|
| **id** | [**number**] |  | defaults to undefined|


### Return type

void (empty response body)

### Authorization

[oauthApp](../README.md#oauthApp), [apiKey](../README.md#apiKey)

### HTTP request headers

 - **Content-Type**: application/json, application/x-www-form-urlencoded, multipart/form-data
 - **Accept**: Not defined


### HTTP response details
| Status code | Description | Response headers |
|-------------|-------------|------------------|
|**204** | Deleted. |  -  |
|**202** | Sent for approval; the record is deleted once a reviewer approves. |  -  |

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to Model list]](../README.md#documentation-for-models) [[Back to README]](../README.md)

# **rrApiV1ContractsMilestonesDestroy**
> DraftQueue rrApiV1ContractsMilestonesDestroy()

Deprecated: use `POST /rr/api/v1/contracts/{contract_id}/milestones/{id}/delete`, which also takes an optional reason for the audit log.

### Example

```typescript
import {
    RevenueRecognitionApi,
    Configuration
} from 'campfire-typescript-sdk';

const configuration = new Configuration();
const apiInstance = new RevenueRecognitionApi(configuration);

let contractId: number; // (default to undefined)
let id: number; // (default to undefined)

const { status, data } = await apiInstance.rrApiV1ContractsMilestonesDestroy(
    contractId,
    id
);
```

### Parameters

|Name | Type | Description  | Notes|
|------------- | ------------- | ------------- | -------------|
| **contractId** | [**number**] |  | defaults to undefined|
| **id** | [**number**] |  | defaults to undefined|


### Return type

**DraftQueue**

### Authorization

[oauthApp](../README.md#oauthApp), [apiKey](../README.md#apiKey)

### HTTP request headers

 - **Content-Type**: Not defined
 - **Accept**: application/json


### HTTP response details
| Status code | Description | Response headers |
|-------------|-------------|------------------|
|**204** | No response body |  -  |
|**202** | Accepted |  -  |

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to Model list]](../README.md#documentation-for-models) [[Back to README]](../README.md)

# **rrApiV1ContractsMilestonesPartialUpdate**
> ContractMilestone rrApiV1ContractsMilestonesPartialUpdate()


### Example

```typescript
import {
    RevenueRecognitionApi,
    Configuration,
    PatchedContractMilestoneRequest
} from 'campfire-typescript-sdk';

const configuration = new Configuration();
const apiInstance = new RevenueRecognitionApi(configuration);

let contractId: number; // (default to undefined)
let id: number; // (default to undefined)
let patchedContractMilestoneRequest: PatchedContractMilestoneRequest; // (optional)

const { status, data } = await apiInstance.rrApiV1ContractsMilestonesPartialUpdate(
    contractId,
    id,
    patchedContractMilestoneRequest
);
```

### Parameters

|Name | Type | Description  | Notes|
|------------- | ------------- | ------------- | -------------|
| **patchedContractMilestoneRequest** | **PatchedContractMilestoneRequest**|  | |
| **contractId** | [**number**] |  | defaults to undefined|
| **id** | [**number**] |  | defaults to undefined|


### Return type

**ContractMilestone**

### Authorization

[oauthApp](../README.md#oauthApp), [apiKey](../README.md#apiKey)

### HTTP request headers

 - **Content-Type**: application/json, application/x-www-form-urlencoded, multipart/form-data
 - **Accept**: application/json


### HTTP response details
| Status code | Description | Response headers |
|-------------|-------------|------------------|
|**200** | OK |  -  |
|**202** | Accepted |  -  |

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to Model list]](../README.md#documentation-for-models) [[Back to README]](../README.md)

# **rrApiV1ContractsMilestonesRetrieve**
> ContractMilestone rrApiV1ContractsMilestonesRetrieve()


### Example

```typescript
import {
    RevenueRecognitionApi,
    Configuration
} from 'campfire-typescript-sdk';

const configuration = new Configuration();
const apiInstance = new RevenueRecognitionApi(configuration);

let contractId: number; // (default to undefined)
let id: number; // (default to undefined)

const { status, data } = await apiInstance.rrApiV1ContractsMilestonesRetrieve(
    contractId,
    id
);
```

### Parameters

|Name | Type | Description  | Notes|
|------------- | ------------- | ------------- | -------------|
| **contractId** | [**number**] |  | defaults to undefined|
| **id** | [**number**] |  | defaults to undefined|


### Return type

**ContractMilestone**

### Authorization

[oauthApp](../README.md#oauthApp), [apiKey](../README.md#apiKey)

### HTTP request headers

 - **Content-Type**: Not defined
 - **Accept**: application/json


### HTTP response details
| Status code | Description | Response headers |
|-------------|-------------|------------------|
|**200** | OK |  -  |

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to Model list]](../README.md#documentation-for-models) [[Back to README]](../README.md)

# **rrApiV1ContractsMilestonesUpdate**
> ContractMilestone rrApiV1ContractsMilestonesUpdate(contractMilestoneRequest)


### Example

```typescript
import {
    RevenueRecognitionApi,
    Configuration,
    ContractMilestoneRequest
} from 'campfire-typescript-sdk';

const configuration = new Configuration();
const apiInstance = new RevenueRecognitionApi(configuration);

let contractId: number; // (default to undefined)
let id: number; // (default to undefined)
let contractMilestoneRequest: ContractMilestoneRequest; //

const { status, data } = await apiInstance.rrApiV1ContractsMilestonesUpdate(
    contractId,
    id,
    contractMilestoneRequest
);
```

### Parameters

|Name | Type | Description  | Notes|
|------------- | ------------- | ------------- | -------------|
| **contractMilestoneRequest** | **ContractMilestoneRequest**|  | |
| **contractId** | [**number**] |  | defaults to undefined|
| **id** | [**number**] |  | defaults to undefined|


### Return type

**ContractMilestone**

### Authorization

[oauthApp](../README.md#oauthApp), [apiKey](../README.md#apiKey)

### HTTP request headers

 - **Content-Type**: application/json, application/x-www-form-urlencoded, multipart/form-data
 - **Accept**: application/json


### HTTP response details
| Status code | Description | Response headers |
|-------------|-------------|------------------|
|**200** | OK |  -  |
|**202** | Accepted |  -  |

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to Model list]](../README.md#documentation-for-models) [[Back to README]](../README.md)

# **rrApiV1ContractsMinimumCommitPreviewRetrieve**
> MinimumCommitPreviewResponse rrApiV1ContractsMinimumCommitPreviewRetrieve()

Projected monthly minimum commitment true-up for a contract.  Read-only. Returns the shortfall the month-end batch *would* post if it ran right now. Lets the contract detail screen show a live floor preview without triggering writes from the UI.

### Example

```typescript
import {
    RevenueRecognitionApi,
    Configuration
} from 'campfire-typescript-sdk';

const configuration = new Configuration();
const apiInstance = new RevenueRecognitionApi(configuration);

let id: number; // (default to undefined)

const { status, data } = await apiInstance.rrApiV1ContractsMinimumCommitPreviewRetrieve(
    id
);
```

### Parameters

|Name | Type | Description  | Notes|
|------------- | ------------- | ------------- | -------------|
| **id** | [**number**] |  | defaults to undefined|


### Return type

**MinimumCommitPreviewResponse**

### Authorization

[apiKey](../README.md#apiKey)

### HTTP request headers

 - **Content-Type**: Not defined
 - **Accept**: application/json


### HTTP response details
| Status code | Description | Response headers |
|-------------|-------------|------------------|
|**200** | OK |  -  |

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to Model list]](../README.md#documentation-for-models) [[Back to README]](../README.md)

# **rrApiV1ContractsPartialUpdate**
> Contract rrApiV1ContractsPartialUpdate()


### Example

```typescript
import {
    RevenueRecognitionApi,
    Configuration,
    PatchedContractRequest
} from 'campfire-typescript-sdk';

const configuration = new Configuration();
const apiInstance = new RevenueRecognitionApi(configuration);

let id: number; // (default to undefined)
let patchedContractRequest: PatchedContractRequest; // (optional)

const { status, data } = await apiInstance.rrApiV1ContractsPartialUpdate(
    id,
    patchedContractRequest
);
```

### Parameters

|Name | Type | Description  | Notes|
|------------- | ------------- | ------------- | -------------|
| **patchedContractRequest** | **PatchedContractRequest**|  | |
| **id** | [**number**] |  | defaults to undefined|


### Return type

**Contract**

### Authorization

[oauthApp](../README.md#oauthApp), [apiKey](../README.md#apiKey)

### HTTP request headers

 - **Content-Type**: application/json, application/x-www-form-urlencoded, multipart/form-data
 - **Accept**: application/json


### HTTP response details
| Status code | Description | Response headers |
|-------------|-------------|------------------|
|**200** | OK |  -  |
|**202** | Accepted |  -  |

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to Model list]](../README.md#documentation-for-models) [[Back to README]](../README.md)

# **rrApiV1ContractsPrepaidCommitsDeleteCreate**
> rrApiV1ContractsPrepaidCommitsDeleteCreate()

Delete the record. The body can carry a reason, which is saved to the audit log.

### Example

```typescript
import {
    RevenueRecognitionApi,
    Configuration,
    DeleteRequestRequest
} from 'campfire-typescript-sdk';

const configuration = new Configuration();
const apiInstance = new RevenueRecognitionApi(configuration);

let contractId: number; // (default to undefined)
let id: number; // (default to undefined)
let deleteRequestRequest: DeleteRequestRequest; // (optional)

const { status, data } = await apiInstance.rrApiV1ContractsPrepaidCommitsDeleteCreate(
    contractId,
    id,
    deleteRequestRequest
);
```

### Parameters

|Name | Type | Description  | Notes|
|------------- | ------------- | ------------- | -------------|
| **deleteRequestRequest** | **DeleteRequestRequest**|  | |
| **contractId** | [**number**] |  | defaults to undefined|
| **id** | [**number**] |  | defaults to undefined|


### Return type

void (empty response body)

### Authorization

[oauthApp](../README.md#oauthApp), [apiKey](../README.md#apiKey)

### HTTP request headers

 - **Content-Type**: application/json, application/x-www-form-urlencoded, multipart/form-data
 - **Accept**: Not defined


### HTTP response details
| Status code | Description | Response headers |
|-------------|-------------|------------------|
|**204** | Deleted. |  -  |
|**202** | Sent for approval; the record is deleted once a reviewer approves. |  -  |

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to Model list]](../README.md#documentation-for-models) [[Back to README]](../README.md)

# **rrApiV1ContractsRetrieve**
> Contract rrApiV1ContractsRetrieve()


### Example

```typescript
import {
    RevenueRecognitionApi,
    Configuration
} from 'campfire-typescript-sdk';

const configuration = new Configuration();
const apiInstance = new RevenueRecognitionApi(configuration);

let id: number; // (default to undefined)

const { status, data } = await apiInstance.rrApiV1ContractsRetrieve(
    id
);
```

### Parameters

|Name | Type | Description  | Notes|
|------------- | ------------- | ------------- | -------------|
| **id** | [**number**] |  | defaults to undefined|


### Return type

**Contract**

### Authorization

[oauthApp](../README.md#oauthApp), [apiKey](../README.md#apiKey)

### HTTP request headers

 - **Content-Type**: Not defined
 - **Accept**: application/json


### HTTP response details
| Status code | Description | Response headers |
|-------------|-------------|------------------|
|**200** | OK |  -  |

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to Model list]](../README.md#documentation-for-models) [[Back to README]](../README.md)

# **rrApiV1ContractsSubledgerAccountsRetrieve**
> ContractSubledgerAccounts rrApiV1ContractsSubledgerAccountsRetrieve()


### Example

```typescript
import {
    RevenueRecognitionApi,
    Configuration
} from 'campfire-typescript-sdk';

const configuration = new Configuration();
const apiInstance = new RevenueRecognitionApi(configuration);

let id: number; // (default to undefined)

const { status, data } = await apiInstance.rrApiV1ContractsSubledgerAccountsRetrieve(
    id
);
```

### Parameters

|Name | Type | Description  | Notes|
|------------- | ------------- | ------------- | -------------|
| **id** | [**number**] |  | defaults to undefined|


### Return type

**ContractSubledgerAccounts**

### Authorization

[oauthApp](../README.md#oauthApp), [apiKey](../README.md#apiKey)

### HTTP request headers

 - **Content-Type**: Not defined
 - **Accept**: application/json


### HTTP response details
| Status code | Description | Response headers |
|-------------|-------------|------------------|
|**200** | OK |  -  |

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to Model list]](../README.md#documentation-for-models) [[Back to README]](../README.md)

# **rrApiV1ContractsSubscriptionsAllocationsPartialUpdate**
> ContractProductBundle rrApiV1ContractsSubscriptionsAllocationsPartialUpdate()

Partially update bundle allocations. Same behavior as PUT.

### Example

```typescript
import {
    RevenueRecognitionApi,
    Configuration,
    PatchedContractProductBundleUpdateRequest
} from 'campfire-typescript-sdk';

const configuration = new Configuration();
const apiInstance = new RevenueRecognitionApi(configuration);

let contractId: number; // (default to undefined)
let subscriptionId: number; // (default to undefined)
let patchedContractProductBundleUpdateRequest: PatchedContractProductBundleUpdateRequest; // (optional)

const { status, data } = await apiInstance.rrApiV1ContractsSubscriptionsAllocationsPartialUpdate(
    contractId,
    subscriptionId,
    patchedContractProductBundleUpdateRequest
);
```

### Parameters

|Name | Type | Description  | Notes|
|------------- | ------------- | ------------- | -------------|
| **patchedContractProductBundleUpdateRequest** | **PatchedContractProductBundleUpdateRequest**|  | |
| **contractId** | [**number**] |  | defaults to undefined|
| **subscriptionId** | [**number**] |  | defaults to undefined|


### Return type

**ContractProductBundle**

### Authorization

[oauthApp](../README.md#oauthApp), [apiKey](../README.md#apiKey)

### HTTP request headers

 - **Content-Type**: application/json, application/x-www-form-urlencoded, multipart/form-data
 - **Accept**: application/json


### HTTP response details
| Status code | Description | Response headers |
|-------------|-------------|------------------|
|**200** | OK |  -  |

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to Model list]](../README.md#documentation-for-models) [[Back to README]](../README.md)

# **rrApiV1ContractsSubscriptionsAllocationsRetrieve**
> ContractProductBundle rrApiV1ContractsSubscriptionsAllocationsRetrieve()

Retrieve the current bundle allocation details for a contract subscription, milestone, or usage.

### Example

```typescript
import {
    RevenueRecognitionApi,
    Configuration
} from 'campfire-typescript-sdk';

const configuration = new Configuration();
const apiInstance = new RevenueRecognitionApi(configuration);

let contractId: number; // (default to undefined)
let subscriptionId: number; // (default to undefined)

const { status, data } = await apiInstance.rrApiV1ContractsSubscriptionsAllocationsRetrieve(
    contractId,
    subscriptionId
);
```

### Parameters

|Name | Type | Description  | Notes|
|------------- | ------------- | ------------- | -------------|
| **contractId** | [**number**] |  | defaults to undefined|
| **subscriptionId** | [**number**] |  | defaults to undefined|


### Return type

**ContractProductBundle**

### Authorization

[apiKey](../README.md#apiKey)

### HTTP request headers

 - **Content-Type**: Not defined
 - **Accept**: application/json


### HTTP response details
| Status code | Description | Response headers |
|-------------|-------------|------------------|
|**200** | OK |  -  |

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to Model list]](../README.md#documentation-for-models) [[Back to README]](../README.md)

# **rrApiV1ContractsSubscriptionsAllocationsUpdate**
> ContractProductBundle rrApiV1ContractsSubscriptionsAllocationsUpdate(contractProductBundleUpdateRequest)

         Update the bundle allocations for a contract item.          The sum of all line amounts must equal the bundle\'s total_amount.         Changes will cascade to related RevenueTransactions and JournalEntries.         

### Example

```typescript
import {
    RevenueRecognitionApi,
    Configuration,
    ContractProductBundleUpdateRequest
} from 'campfire-typescript-sdk';

const configuration = new Configuration();
const apiInstance = new RevenueRecognitionApi(configuration);

let contractId: number; // (default to undefined)
let subscriptionId: number; // (default to undefined)
let contractProductBundleUpdateRequest: ContractProductBundleUpdateRequest; //

const { status, data } = await apiInstance.rrApiV1ContractsSubscriptionsAllocationsUpdate(
    contractId,
    subscriptionId,
    contractProductBundleUpdateRequest
);
```

### Parameters

|Name | Type | Description  | Notes|
|------------- | ------------- | ------------- | -------------|
| **contractProductBundleUpdateRequest** | **ContractProductBundleUpdateRequest**|  | |
| **contractId** | [**number**] |  | defaults to undefined|
| **subscriptionId** | [**number**] |  | defaults to undefined|


### Return type

**ContractProductBundle**

### Authorization

[oauthApp](../README.md#oauthApp), [apiKey](../README.md#apiKey)

### HTTP request headers

 - **Content-Type**: application/json, application/x-www-form-urlencoded, multipart/form-data
 - **Accept**: application/json


### HTTP response details
| Status code | Description | Response headers |
|-------------|-------------|------------------|
|**200** | OK |  -  |

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to Model list]](../README.md#documentation-for-models) [[Back to README]](../README.md)

# **rrApiV1ContractsSubscriptionsDeleteCreate**
> rrApiV1ContractsSubscriptionsDeleteCreate()

Delete the record. The body can carry a reason, which is saved to the audit log.

### Example

```typescript
import {
    RevenueRecognitionApi,
    Configuration,
    DeleteRequestRequest
} from 'campfire-typescript-sdk';

const configuration = new Configuration();
const apiInstance = new RevenueRecognitionApi(configuration);

let contractId: number; // (default to undefined)
let id: number; // (default to undefined)
let deleteRequestRequest: DeleteRequestRequest; // (optional)

const { status, data } = await apiInstance.rrApiV1ContractsSubscriptionsDeleteCreate(
    contractId,
    id,
    deleteRequestRequest
);
```

### Parameters

|Name | Type | Description  | Notes|
|------------- | ------------- | ------------- | -------------|
| **deleteRequestRequest** | **DeleteRequestRequest**|  | |
| **contractId** | [**number**] |  | defaults to undefined|
| **id** | [**number**] |  | defaults to undefined|


### Return type

void (empty response body)

### Authorization

[oauthApp](../README.md#oauthApp), [apiKey](../README.md#apiKey)

### HTTP request headers

 - **Content-Type**: application/json, application/x-www-form-urlencoded, multipart/form-data
 - **Accept**: Not defined


### HTTP response details
| Status code | Description | Response headers |
|-------------|-------------|------------------|
|**204** | Deleted. |  -  |
|**202** | Sent for approval; the record is deleted once a reviewer approves. |  -  |

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to Model list]](../README.md#documentation-for-models) [[Back to README]](../README.md)

# **rrApiV1ContractsSubscriptionsDestroy**
> DraftQueue rrApiV1ContractsSubscriptionsDestroy()

Deprecated: use `POST /rr/api/v1/contracts/{contract_id}/subscriptions/{id}/delete`, which also takes an optional reason for the audit log.

### Example

```typescript
import {
    RevenueRecognitionApi,
    Configuration
} from 'campfire-typescript-sdk';

const configuration = new Configuration();
const apiInstance = new RevenueRecognitionApi(configuration);

let contractId: number; // (default to undefined)
let id: number; // (default to undefined)

const { status, data } = await apiInstance.rrApiV1ContractsSubscriptionsDestroy(
    contractId,
    id
);
```

### Parameters

|Name | Type | Description  | Notes|
|------------- | ------------- | ------------- | -------------|
| **contractId** | [**number**] |  | defaults to undefined|
| **id** | [**number**] |  | defaults to undefined|


### Return type

**DraftQueue**

### Authorization

[oauthApp](../README.md#oauthApp), [apiKey](../README.md#apiKey)

### HTTP request headers

 - **Content-Type**: Not defined
 - **Accept**: application/json


### HTTP response details
| Status code | Description | Response headers |
|-------------|-------------|------------------|
|**204** | No response body |  -  |
|**202** | Accepted |  -  |

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to Model list]](../README.md#documentation-for-models) [[Back to README]](../README.md)

# **rrApiV1ContractsSubscriptionsPartialUpdate**
> ContractSubscription rrApiV1ContractsSubscriptionsPartialUpdate()


### Example

```typescript
import {
    RevenueRecognitionApi,
    Configuration,
    PatchedContractSubscriptionRequest
} from 'campfire-typescript-sdk';

const configuration = new Configuration();
const apiInstance = new RevenueRecognitionApi(configuration);

let contractId: number; // (default to undefined)
let id: number; // (default to undefined)
let patchedContractSubscriptionRequest: PatchedContractSubscriptionRequest; // (optional)

const { status, data } = await apiInstance.rrApiV1ContractsSubscriptionsPartialUpdate(
    contractId,
    id,
    patchedContractSubscriptionRequest
);
```

### Parameters

|Name | Type | Description  | Notes|
|------------- | ------------- | ------------- | -------------|
| **patchedContractSubscriptionRequest** | **PatchedContractSubscriptionRequest**|  | |
| **contractId** | [**number**] |  | defaults to undefined|
| **id** | [**number**] |  | defaults to undefined|


### Return type

**ContractSubscription**

### Authorization

[oauthApp](../README.md#oauthApp), [apiKey](../README.md#apiKey)

### HTTP request headers

 - **Content-Type**: application/json, application/x-www-form-urlencoded, multipart/form-data
 - **Accept**: application/json


### HTTP response details
| Status code | Description | Response headers |
|-------------|-------------|------------------|
|**200** | OK |  -  |
|**202** | Accepted |  -  |

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to Model list]](../README.md#documentation-for-models) [[Back to README]](../README.md)

# **rrApiV1ContractsSubscriptionsRetrieve**
> ContractSubscription rrApiV1ContractsSubscriptionsRetrieve()

Subscriptions on Stripe contracts with no linked revenue transactions return 404.

### Example

```typescript
import {
    RevenueRecognitionApi,
    Configuration
} from 'campfire-typescript-sdk';

const configuration = new Configuration();
const apiInstance = new RevenueRecognitionApi(configuration);

let contractId: number; // (default to undefined)
let id: number; // (default to undefined)

const { status, data } = await apiInstance.rrApiV1ContractsSubscriptionsRetrieve(
    contractId,
    id
);
```

### Parameters

|Name | Type | Description  | Notes|
|------------- | ------------- | ------------- | -------------|
| **contractId** | [**number**] |  | defaults to undefined|
| **id** | [**number**] |  | defaults to undefined|


### Return type

**ContractSubscription**

### Authorization

[oauthApp](../README.md#oauthApp), [apiKey](../README.md#apiKey)

### HTTP request headers

 - **Content-Type**: Not defined
 - **Accept**: application/json


### HTTP response details
| Status code | Description | Response headers |
|-------------|-------------|------------------|
|**200** | OK |  -  |

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to Model list]](../README.md#documentation-for-models) [[Back to README]](../README.md)

# **rrApiV1ContractsSubscriptionsUpdate**
> ContractSubscription rrApiV1ContractsSubscriptionsUpdate(contractSubscriptionRequest)


### Example

```typescript
import {
    RevenueRecognitionApi,
    Configuration,
    ContractSubscriptionRequest
} from 'campfire-typescript-sdk';

const configuration = new Configuration();
const apiInstance = new RevenueRecognitionApi(configuration);

let contractId: number; // (default to undefined)
let id: number; // (default to undefined)
let contractSubscriptionRequest: ContractSubscriptionRequest; //

const { status, data } = await apiInstance.rrApiV1ContractsSubscriptionsUpdate(
    contractId,
    id,
    contractSubscriptionRequest
);
```

### Parameters

|Name | Type | Description  | Notes|
|------------- | ------------- | ------------- | -------------|
| **contractSubscriptionRequest** | **ContractSubscriptionRequest**|  | |
| **contractId** | [**number**] |  | defaults to undefined|
| **id** | [**number**] |  | defaults to undefined|


### Return type

**ContractSubscription**

### Authorization

[oauthApp](../README.md#oauthApp), [apiKey](../README.md#apiKey)

### HTTP request headers

 - **Content-Type**: application/json, application/x-www-form-urlencoded, multipart/form-data
 - **Accept**: application/json


### HTTP response details
| Status code | Description | Response headers |
|-------------|-------------|------------------|
|**200** | OK |  -  |
|**202** | Accepted |  -  |

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to Model list]](../README.md#documentation-for-models) [[Back to README]](../README.md)

# **rrApiV1ContractsTerminateCreate**
> TerminateContractResponse rrApiV1ContractsTerminateCreate(terminateContractRequest)

Terminate a contract and optionally void associated invoices.          If the user has permission to terminate contracts and void invoices, both operations         are performed atomically. If the user lacks permission for either operation, a draft         is created instead, and the response indicates which operations were drafted.          Returns 400 if any of the provided void_invoice_ids are invalid (not found, already voided,         has payments, void date is before the invoice date, or in a closed period).

### Example

```typescript
import {
    RevenueRecognitionApi,
    Configuration,
    TerminateContractRequest
} from 'campfire-typescript-sdk';

const configuration = new Configuration();
const apiInstance = new RevenueRecognitionApi(configuration);

let id: number; // (default to undefined)
let terminateContractRequest: TerminateContractRequest; //

const { status, data } = await apiInstance.rrApiV1ContractsTerminateCreate(
    id,
    terminateContractRequest
);
```

### Parameters

|Name | Type | Description  | Notes|
|------------- | ------------- | ------------- | -------------|
| **terminateContractRequest** | **TerminateContractRequest**|  | |
| **id** | [**number**] |  | defaults to undefined|


### Return type

**TerminateContractResponse**

### Authorization

[apiKey](../README.md#apiKey)

### HTTP request headers

 - **Content-Type**: application/json, application/x-www-form-urlencoded, multipart/form-data
 - **Accept**: application/json


### HTTP response details
| Status code | Description | Response headers |
|-------------|-------------|------------------|
|**200** | OK |  -  |

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to Model list]](../README.md#documentation-for-models) [[Back to README]](../README.md)

# **rrApiV1ContractsTerminationSettlementPreviewRetrieve**
> TerminationSettlementPreviewResponse rrApiV1ContractsTerminationSettlementPreviewRetrieve()


### Example

```typescript
import {
    RevenueRecognitionApi,
    Configuration
} from 'campfire-typescript-sdk';

const configuration = new Configuration();
const apiInstance = new RevenueRecognitionApi(configuration);

let id: number; // (default to undefined)
let terminationDate: string; // (default to undefined)
let creditMemoDate: string; //Date the termination credit memo posts on, or the first open date after it when books are closed. Defaults to the termination date and cannot be earlier than it. Only reversals of periods that have already elapsed move to this date. Future scheduled reversals keep their dates. The termination date is the service cutoff. Only selected invoices dated after the posting date can be voided or have credits applied automatically. (optional) (default to undefined)
let creditUnusedRevenue: boolean; // (optional) (default to true)
let excludeUnlinkedCredit: boolean; // (optional) (default to false)
let excludedInvoiceIds: Array<number>; //Current or future invoices to leave unchanged during termination. (optional) (default to undefined)
let includeLaterInvoices: boolean; // (optional) (default to false)
let successorContractId: number; // (optional) (default to undefined)
let successorTargetId: number; // (optional) (default to undefined)

const { status, data } = await apiInstance.rrApiV1ContractsTerminationSettlementPreviewRetrieve(
    id,
    terminationDate,
    creditMemoDate,
    creditUnusedRevenue,
    excludeUnlinkedCredit,
    excludedInvoiceIds,
    includeLaterInvoices,
    successorContractId,
    successorTargetId
);
```

### Parameters

|Name | Type | Description  | Notes|
|------------- | ------------- | ------------- | -------------|
| **id** | [**number**] |  | defaults to undefined|
| **terminationDate** | [**string**] |  | defaults to undefined|
| **creditMemoDate** | [**string**] | Date the termination credit memo posts on, or the first open date after it when books are closed. Defaults to the termination date and cannot be earlier than it. Only reversals of periods that have already elapsed move to this date. Future scheduled reversals keep their dates. The termination date is the service cutoff. Only selected invoices dated after the posting date can be voided or have credits applied automatically. | (optional) defaults to undefined|
| **creditUnusedRevenue** | [**boolean**] |  | (optional) defaults to true|
| **excludeUnlinkedCredit** | [**boolean**] |  | (optional) defaults to false|
| **excludedInvoiceIds** | **Array&lt;number&gt;** | Current or future invoices to leave unchanged during termination. | (optional) defaults to undefined|
| **includeLaterInvoices** | [**boolean**] |  | (optional) defaults to false|
| **successorContractId** | [**number**] |  | (optional) defaults to undefined|
| **successorTargetId** | [**number**] |  | (optional) defaults to undefined|


### Return type

**TerminationSettlementPreviewResponse**

### Authorization

[oauthApp](../README.md#oauthApp), [apiKey](../README.md#apiKey)

### HTTP request headers

 - **Content-Type**: Not defined
 - **Accept**: application/json


### HTTP response details
| Status code | Description | Response headers |
|-------------|-------------|------------------|
|**200** | OK |  -  |

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to Model list]](../README.md#documentation-for-models) [[Back to README]](../README.md)

# **rrApiV1ContractsTierPriceOverridesCreate**
> TierPriceOverride rrApiV1ContractsTierPriceOverridesCreate(tierPriceOverrideRequest)


### Example

```typescript
import {
    RevenueRecognitionApi,
    Configuration,
    TierPriceOverrideRequest
} from 'campfire-typescript-sdk';

const configuration = new Configuration();
const apiInstance = new RevenueRecognitionApi(configuration);

let contractId: number; // (default to undefined)
let tierPriceOverrideRequest: TierPriceOverrideRequest; //

const { status, data } = await apiInstance.rrApiV1ContractsTierPriceOverridesCreate(
    contractId,
    tierPriceOverrideRequest
);
```

### Parameters

|Name | Type | Description  | Notes|
|------------- | ------------- | ------------- | -------------|
| **tierPriceOverrideRequest** | **TierPriceOverrideRequest**|  | |
| **contractId** | [**number**] |  | defaults to undefined|


### Return type

**TierPriceOverride**

### Authorization

[apiKey](../README.md#apiKey)

### HTTP request headers

 - **Content-Type**: application/json, application/x-www-form-urlencoded, multipart/form-data
 - **Accept**: application/json


### HTTP response details
| Status code | Description | Response headers |
|-------------|-------------|------------------|
|**201** | Created |  -  |
|**202** | Accepted |  -  |

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to Model list]](../README.md#documentation-for-models) [[Back to README]](../README.md)

# **rrApiV1ContractsTierPriceOverridesList**
> PaginatedTierPriceOverrideList rrApiV1ContractsTierPriceOverridesList()


### Example

```typescript
import {
    RevenueRecognitionApi,
    Configuration
} from 'campfire-typescript-sdk';

const configuration = new Configuration();
const apiInstance = new RevenueRecognitionApi(configuration);

let contractId: number; // (default to undefined)
let limit: number; //Number of results to return per page. (optional) (default to undefined)
let offset: number; //The initial index from which to return the results. (optional) (default to undefined)
let skipCount: boolean; //Set to `true` to skip counting every match. `count` is then a lower bound, and `next` is null on the last page. (optional) (default to undefined)

const { status, data } = await apiInstance.rrApiV1ContractsTierPriceOverridesList(
    contractId,
    limit,
    offset,
    skipCount
);
```

### Parameters

|Name | Type | Description  | Notes|
|------------- | ------------- | ------------- | -------------|
| **contractId** | [**number**] |  | defaults to undefined|
| **limit** | [**number**] | Number of results to return per page. | (optional) defaults to undefined|
| **offset** | [**number**] | The initial index from which to return the results. | (optional) defaults to undefined|
| **skipCount** | [**boolean**] | Set to &#x60;true&#x60; to skip counting every match. &#x60;count&#x60; is then a lower bound, and &#x60;next&#x60; is null on the last page. | (optional) defaults to undefined|


### Return type

**PaginatedTierPriceOverrideList**

### Authorization

[apiKey](../README.md#apiKey)

### HTTP request headers

 - **Content-Type**: Not defined
 - **Accept**: application/json


### HTTP response details
| Status code | Description | Response headers |
|-------------|-------------|------------------|
|**200** | OK |  -  |

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to Model list]](../README.md#documentation-for-models) [[Back to README]](../README.md)

# **rrApiV1ContractsUpdate**
> Contract rrApiV1ContractsUpdate()


### Example

```typescript
import {
    RevenueRecognitionApi,
    Configuration,
    ContractRequest
} from 'campfire-typescript-sdk';

const configuration = new Configuration();
const apiInstance = new RevenueRecognitionApi(configuration);

let id: number; // (default to undefined)
let contractRequest: ContractRequest; // (optional)

const { status, data } = await apiInstance.rrApiV1ContractsUpdate(
    id,
    contractRequest
);
```

### Parameters

|Name | Type | Description  | Notes|
|------------- | ------------- | ------------- | -------------|
| **contractRequest** | **ContractRequest**|  | |
| **id** | [**number**] |  | defaults to undefined|


### Return type

**Contract**

### Authorization

[oauthApp](../README.md#oauthApp), [apiKey](../README.md#apiKey)

### HTTP request headers

 - **Content-Type**: application/json, application/x-www-form-urlencoded, multipart/form-data
 - **Accept**: application/json


### HTTP response details
| Status code | Description | Response headers |
|-------------|-------------|------------------|
|**200** | OK |  -  |
|**202** | Accepted |  -  |

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to Model list]](../README.md#documentation-for-models) [[Back to README]](../README.md)

# **rrApiV1ContractsUsageAllocationsPartialUpdate**
> ContractProductBundle rrApiV1ContractsUsageAllocationsPartialUpdate()

Partially update bundle allocations. Same behavior as PUT.

### Example

```typescript
import {
    RevenueRecognitionApi,
    Configuration,
    PatchedContractProductBundleUpdateRequest
} from 'campfire-typescript-sdk';

const configuration = new Configuration();
const apiInstance = new RevenueRecognitionApi(configuration);

let contractId: number; // (default to undefined)
let usageId: number; // (default to undefined)
let patchedContractProductBundleUpdateRequest: PatchedContractProductBundleUpdateRequest; // (optional)

const { status, data } = await apiInstance.rrApiV1ContractsUsageAllocationsPartialUpdate(
    contractId,
    usageId,
    patchedContractProductBundleUpdateRequest
);
```

### Parameters

|Name | Type | Description  | Notes|
|------------- | ------------- | ------------- | -------------|
| **patchedContractProductBundleUpdateRequest** | **PatchedContractProductBundleUpdateRequest**|  | |
| **contractId** | [**number**] |  | defaults to undefined|
| **usageId** | [**number**] |  | defaults to undefined|


### Return type

**ContractProductBundle**

### Authorization

[oauthApp](../README.md#oauthApp), [apiKey](../README.md#apiKey)

### HTTP request headers

 - **Content-Type**: application/json, application/x-www-form-urlencoded, multipart/form-data
 - **Accept**: application/json


### HTTP response details
| Status code | Description | Response headers |
|-------------|-------------|------------------|
|**200** | OK |  -  |

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to Model list]](../README.md#documentation-for-models) [[Back to README]](../README.md)

# **rrApiV1ContractsUsageAllocationsRetrieve**
> ContractProductBundle rrApiV1ContractsUsageAllocationsRetrieve()

Retrieve the current bundle allocation details for a contract subscription, milestone, or usage.

### Example

```typescript
import {
    RevenueRecognitionApi,
    Configuration
} from 'campfire-typescript-sdk';

const configuration = new Configuration();
const apiInstance = new RevenueRecognitionApi(configuration);

let contractId: number; // (default to undefined)
let usageId: number; // (default to undefined)

const { status, data } = await apiInstance.rrApiV1ContractsUsageAllocationsRetrieve(
    contractId,
    usageId
);
```

### Parameters

|Name | Type | Description  | Notes|
|------------- | ------------- | ------------- | -------------|
| **contractId** | [**number**] |  | defaults to undefined|
| **usageId** | [**number**] |  | defaults to undefined|


### Return type

**ContractProductBundle**

### Authorization

[apiKey](../README.md#apiKey)

### HTTP request headers

 - **Content-Type**: Not defined
 - **Accept**: application/json


### HTTP response details
| Status code | Description | Response headers |
|-------------|-------------|------------------|
|**200** | OK |  -  |

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to Model list]](../README.md#documentation-for-models) [[Back to README]](../README.md)

# **rrApiV1ContractsUsageAllocationsUpdate**
> ContractProductBundle rrApiV1ContractsUsageAllocationsUpdate(contractProductBundleUpdateRequest)

         Update the bundle allocations for a contract item.          The sum of all line amounts must equal the bundle\'s total_amount.         Changes will cascade to related RevenueTransactions and JournalEntries.         

### Example

```typescript
import {
    RevenueRecognitionApi,
    Configuration,
    ContractProductBundleUpdateRequest
} from 'campfire-typescript-sdk';

const configuration = new Configuration();
const apiInstance = new RevenueRecognitionApi(configuration);

let contractId: number; // (default to undefined)
let usageId: number; // (default to undefined)
let contractProductBundleUpdateRequest: ContractProductBundleUpdateRequest; //

const { status, data } = await apiInstance.rrApiV1ContractsUsageAllocationsUpdate(
    contractId,
    usageId,
    contractProductBundleUpdateRequest
);
```

### Parameters

|Name | Type | Description  | Notes|
|------------- | ------------- | ------------- | -------------|
| **contractProductBundleUpdateRequest** | **ContractProductBundleUpdateRequest**|  | |
| **contractId** | [**number**] |  | defaults to undefined|
| **usageId** | [**number**] |  | defaults to undefined|


### Return type

**ContractProductBundle**

### Authorization

[oauthApp](../README.md#oauthApp), [apiKey](../README.md#apiKey)

### HTTP request headers

 - **Content-Type**: application/json, application/x-www-form-urlencoded, multipart/form-data
 - **Accept**: application/json


### HTTP response details
| Status code | Description | Response headers |
|-------------|-------------|------------------|
|**200** | OK |  -  |

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to Model list]](../README.md#documentation-for-models) [[Back to README]](../README.md)

# **rrApiV1ContractsUsageCreate**
> ContractUsage rrApiV1ContractsUsageCreate(contractUsageRequest)

List usage revenue records

### Example

```typescript
import {
    RevenueRecognitionApi,
    Configuration,
    ContractUsageRequest
} from 'campfire-typescript-sdk';

const configuration = new Configuration();
const apiInstance = new RevenueRecognitionApi(configuration);

let contractId: number; // (default to undefined)
let contractUsageRequest: ContractUsageRequest; //

const { status, data } = await apiInstance.rrApiV1ContractsUsageCreate(
    contractId,
    contractUsageRequest
);
```

### Parameters

|Name | Type | Description  | Notes|
|------------- | ------------- | ------------- | -------------|
| **contractUsageRequest** | **ContractUsageRequest**|  | |
| **contractId** | [**number**] |  | defaults to undefined|


### Return type

**ContractUsage**

### Authorization

[oauthApp](../README.md#oauthApp), [apiKey](../README.md#apiKey)

### HTTP request headers

 - **Content-Type**: application/json, application/x-www-form-urlencoded, multipart/form-data
 - **Accept**: application/json


### HTTP response details
| Status code | Description | Response headers |
|-------------|-------------|------------------|
|**201** | Created |  -  |
|**202** | Accepted |  -  |

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to Model list]](../README.md#documentation-for-models) [[Back to README]](../README.md)

# **rrApiV1ContractsUsageDeleteCreate**
> rrApiV1ContractsUsageDeleteCreate()

Delete the record. The body can carry a reason, which is saved to the audit log.

### Example

```typescript
import {
    RevenueRecognitionApi,
    Configuration,
    DeleteRequestRequest
} from 'campfire-typescript-sdk';

const configuration = new Configuration();
const apiInstance = new RevenueRecognitionApi(configuration);

let contractId: number; // (default to undefined)
let id: number; // (default to undefined)
let deleteRequestRequest: DeleteRequestRequest; // (optional)

const { status, data } = await apiInstance.rrApiV1ContractsUsageDeleteCreate(
    contractId,
    id,
    deleteRequestRequest
);
```

### Parameters

|Name | Type | Description  | Notes|
|------------- | ------------- | ------------- | -------------|
| **deleteRequestRequest** | **DeleteRequestRequest**|  | |
| **contractId** | [**number**] |  | defaults to undefined|
| **id** | [**number**] |  | defaults to undefined|


### Return type

void (empty response body)

### Authorization

[oauthApp](../README.md#oauthApp), [apiKey](../README.md#apiKey)

### HTTP request headers

 - **Content-Type**: application/json, application/x-www-form-urlencoded, multipart/form-data
 - **Accept**: Not defined


### HTTP response details
| Status code | Description | Response headers |
|-------------|-------------|------------------|
|**204** | Deleted. |  -  |
|**202** | Sent for approval; the record is deleted once a reviewer approves. |  -  |

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to Model list]](../README.md#documentation-for-models) [[Back to README]](../README.md)

# **rrApiV1ContractsUsageDestroy**
> DraftQueue rrApiV1ContractsUsageDestroy()

Deprecated: use `POST /rr/api/v1/contracts/{contract_id}/usage/{id}/delete`, which also takes an optional reason for the audit log.  Retrieve, update, and delete contract usage revenue records

### Example

```typescript
import {
    RevenueRecognitionApi,
    Configuration
} from 'campfire-typescript-sdk';

const configuration = new Configuration();
const apiInstance = new RevenueRecognitionApi(configuration);

let contractId: number; // (default to undefined)
let id: number; // (default to undefined)

const { status, data } = await apiInstance.rrApiV1ContractsUsageDestroy(
    contractId,
    id
);
```

### Parameters

|Name | Type | Description  | Notes|
|------------- | ------------- | ------------- | -------------|
| **contractId** | [**number**] |  | defaults to undefined|
| **id** | [**number**] |  | defaults to undefined|


### Return type

**DraftQueue**

### Authorization

[oauthApp](../README.md#oauthApp), [apiKey](../README.md#apiKey)

### HTTP request headers

 - **Content-Type**: Not defined
 - **Accept**: application/json


### HTTP response details
| Status code | Description | Response headers |
|-------------|-------------|------------------|
|**204** | No response body |  -  |
|**202** | Accepted |  -  |

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to Model list]](../README.md#documentation-for-models) [[Back to README]](../README.md)

# **rrApiV1ContractsUsageList**
> PaginatedContractUsageList rrApiV1ContractsUsageList()

List usage revenue records

### Example

```typescript
import {
    RevenueRecognitionApi,
    Configuration
} from 'campfire-typescript-sdk';

const configuration = new Configuration();
const apiInstance = new RevenueRecognitionApi(configuration);

let contractId: number; // (default to undefined)
let limit: number; //Number of results to return per page. (optional) (default to undefined)
let offset: number; //The initial index from which to return the results. (optional) (default to undefined)
let skipCount: boolean; //Set to `true` to skip counting every match. `count` is then a lower bound, and `next` is null on the last page. (optional) (default to undefined)

const { status, data } = await apiInstance.rrApiV1ContractsUsageList(
    contractId,
    limit,
    offset,
    skipCount
);
```

### Parameters

|Name | Type | Description  | Notes|
|------------- | ------------- | ------------- | -------------|
| **contractId** | [**number**] |  | defaults to undefined|
| **limit** | [**number**] | Number of results to return per page. | (optional) defaults to undefined|
| **offset** | [**number**] | The initial index from which to return the results. | (optional) defaults to undefined|
| **skipCount** | [**boolean**] | Set to &#x60;true&#x60; to skip counting every match. &#x60;count&#x60; is then a lower bound, and &#x60;next&#x60; is null on the last page. | (optional) defaults to undefined|


### Return type

**PaginatedContractUsageList**

### Authorization

[oauthApp](../README.md#oauthApp), [apiKey](../README.md#apiKey)

### HTTP request headers

 - **Content-Type**: Not defined
 - **Accept**: application/json


### HTTP response details
| Status code | Description | Response headers |
|-------------|-------------|------------------|
|**200** | OK |  -  |

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to Model list]](../README.md#documentation-for-models) [[Back to README]](../README.md)

# **rrApiV1ContractsUsagePartialUpdate**
> ContractUsage rrApiV1ContractsUsagePartialUpdate()

Retrieve, update, and delete contract usage revenue records

### Example

```typescript
import {
    RevenueRecognitionApi,
    Configuration,
    PatchedContractUsageRequest
} from 'campfire-typescript-sdk';

const configuration = new Configuration();
const apiInstance = new RevenueRecognitionApi(configuration);

let contractId: number; // (default to undefined)
let id: number; // (default to undefined)
let patchedContractUsageRequest: PatchedContractUsageRequest; // (optional)

const { status, data } = await apiInstance.rrApiV1ContractsUsagePartialUpdate(
    contractId,
    id,
    patchedContractUsageRequest
);
```

### Parameters

|Name | Type | Description  | Notes|
|------------- | ------------- | ------------- | -------------|
| **patchedContractUsageRequest** | **PatchedContractUsageRequest**|  | |
| **contractId** | [**number**] |  | defaults to undefined|
| **id** | [**number**] |  | defaults to undefined|


### Return type

**ContractUsage**

### Authorization

[oauthApp](../README.md#oauthApp), [apiKey](../README.md#apiKey)

### HTTP request headers

 - **Content-Type**: application/json, application/x-www-form-urlencoded, multipart/form-data
 - **Accept**: application/json


### HTTP response details
| Status code | Description | Response headers |
|-------------|-------------|------------------|
|**200** | OK |  -  |
|**202** | Accepted |  -  |

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to Model list]](../README.md#documentation-for-models) [[Back to README]](../README.md)

# **rrApiV1ContractsUsageRetrieve**
> ContractUsage rrApiV1ContractsUsageRetrieve()

Retrieve, update, and delete contract usage revenue records

### Example

```typescript
import {
    RevenueRecognitionApi,
    Configuration
} from 'campfire-typescript-sdk';

const configuration = new Configuration();
const apiInstance = new RevenueRecognitionApi(configuration);

let contractId: number; // (default to undefined)
let id: number; // (default to undefined)

const { status, data } = await apiInstance.rrApiV1ContractsUsageRetrieve(
    contractId,
    id
);
```

### Parameters

|Name | Type | Description  | Notes|
|------------- | ------------- | ------------- | -------------|
| **contractId** | [**number**] |  | defaults to undefined|
| **id** | [**number**] |  | defaults to undefined|


### Return type

**ContractUsage**

### Authorization

[oauthApp](../README.md#oauthApp), [apiKey](../README.md#apiKey)

### HTTP request headers

 - **Content-Type**: Not defined
 - **Accept**: application/json


### HTTP response details
| Status code | Description | Response headers |
|-------------|-------------|------------------|
|**200** | OK |  -  |

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to Model list]](../README.md#documentation-for-models) [[Back to README]](../README.md)

# **rrApiV1ContractsUsageUpdate**
> ContractUsage rrApiV1ContractsUsageUpdate(contractUsageRequest)

Retrieve, update, and delete contract usage revenue records

### Example

```typescript
import {
    RevenueRecognitionApi,
    Configuration,
    ContractUsageRequest
} from 'campfire-typescript-sdk';

const configuration = new Configuration();
const apiInstance = new RevenueRecognitionApi(configuration);

let contractId: number; // (default to undefined)
let id: number; // (default to undefined)
let contractUsageRequest: ContractUsageRequest; //

const { status, data } = await apiInstance.rrApiV1ContractsUsageUpdate(
    contractId,
    id,
    contractUsageRequest
);
```

### Parameters

|Name | Type | Description  | Notes|
|------------- | ------------- | ------------- | -------------|
| **contractUsageRequest** | **ContractUsageRequest**|  | |
| **contractId** | [**number**] |  | defaults to undefined|
| **id** | [**number**] |  | defaults to undefined|


### Return type

**ContractUsage**

### Authorization

[oauthApp](../README.md#oauthApp), [apiKey](../README.md#apiKey)

### HTTP request headers

 - **Content-Type**: application/json, application/x-www-form-urlencoded, multipart/form-data
 - **Accept**: application/json


### HTTP response details
| Status code | Description | Response headers |
|-------------|-------------|------------------|
|**200** | OK |  -  |
|**202** | Accepted |  -  |

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to Model list]](../README.md#documentation-for-models) [[Back to README]](../README.md)

# **rrApiV1CustomersDestroy**
> rrApiV1CustomersDestroy()


### Example

```typescript
import {
    RevenueRecognitionApi,
    Configuration
} from 'campfire-typescript-sdk';

const configuration = new Configuration();
const apiInstance = new RevenueRecognitionApi(configuration);

let id: number; // (default to undefined)

const { status, data } = await apiInstance.rrApiV1CustomersDestroy(
    id
);
```

### Parameters

|Name | Type | Description  | Notes|
|------------- | ------------- | ------------- | -------------|
| **id** | [**number**] |  | defaults to undefined|


### Return type

void (empty response body)

### Authorization

[apiKey](../README.md#apiKey)

### HTTP request headers

 - **Content-Type**: Not defined
 - **Accept**: Not defined


### HTTP response details
| Status code | Description | Response headers |
|-------------|-------------|------------------|
|**204** | No response body |  -  |

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to Model list]](../README.md#documentation-for-models) [[Back to README]](../README.md)

# **rrApiV1CustomersList**
> PaginatedContractCustomerList rrApiV1CustomersList()

         Retrieve a list of contract customers with optional filtering and sorting.          Supports including soft-deleted records for audit and recovery purposes.         When include_deleted=true, returns ONLY deleted records instead of active records.         Deleted records contain minimal data: \'id\', \'is_deleted=true\', \'deleted_at\' timestamp,         and \'last_modified_at\'. When \'false\' or omitted, returns ONLY active records.         This provides clean separation between active and deleted data.         

### Example

```typescript
import {
    RevenueRecognitionApi,
    Configuration
} from 'campfire-typescript-sdk';

const configuration = new Configuration();
const apiInstance = new RevenueRecognitionApi(configuration);

let cursor: string; //Pass an empty value (`cursor=`) to start cursor paging, then follow `next` until it is null. The value is opaque. `offset` is ignored in cursor mode. Check `pagination_mode`: if the current sort can\'t be paged by cursor, the page is served by offset paging instead. (optional) (default to undefined)
let includeDeleted: boolean; //When set to \'true\', returns ONLY deleted records instead of active records. Deleted records contain minimal data: \'id\', \'is_deleted=true\', \'deleted_at\' timestamp, and \'last_modified_at\' (the last edit before the delete, so track deletes by \'deleted_at\'). When \'false\' or omitted, returns ONLY active records. This provides clean separation between active and deleted data. (optional) (default to false)
let lastModifiedAtGte: string; //Filter for records modified on or after this timestamp. Format: ISO 8601 (e.g., \'2024-01-01T00:00:00Z\' or \'2024-01-01\'). Works with both active records and deleted records (filters by deletion time for deleted records). (optional) (default to undefined)
let lastModifiedAtLte: string; //Filter for records modified on or before this timestamp. Format: ISO 8601 (e.g., \'2024-12-31T23:59:59Z\' or \'2024-12-31\'). Works with both active records and deleted records (filters by deletion time for deleted records). (optional) (default to undefined)
let limit: number; //Number of results to return per page. (optional) (default to undefined)
let offset: number; //The initial index from which to return the results. (optional) (default to undefined)
let skipCount: boolean; //Set to `true` to skip counting every match. `count` is then a lower bound, and `next` is null on the last page. (optional) (default to undefined)

const { status, data } = await apiInstance.rrApiV1CustomersList(
    cursor,
    includeDeleted,
    lastModifiedAtGte,
    lastModifiedAtLte,
    limit,
    offset,
    skipCount
);
```

### Parameters

|Name | Type | Description  | Notes|
|------------- | ------------- | ------------- | -------------|
| **cursor** | [**string**] | Pass an empty value (&#x60;cursor&#x3D;&#x60;) to start cursor paging, then follow &#x60;next&#x60; until it is null. The value is opaque. &#x60;offset&#x60; is ignored in cursor mode. Check &#x60;pagination_mode&#x60;: if the current sort can\&#39;t be paged by cursor, the page is served by offset paging instead. | (optional) defaults to undefined|
| **includeDeleted** | [**boolean**] | When set to \&#39;true\&#39;, returns ONLY deleted records instead of active records. Deleted records contain minimal data: \&#39;id\&#39;, \&#39;is_deleted&#x3D;true\&#39;, \&#39;deleted_at\&#39; timestamp, and \&#39;last_modified_at\&#39; (the last edit before the delete, so track deletes by \&#39;deleted_at\&#39;). When \&#39;false\&#39; or omitted, returns ONLY active records. This provides clean separation between active and deleted data. | (optional) defaults to false|
| **lastModifiedAtGte** | [**string**] | Filter for records modified on or after this timestamp. Format: ISO 8601 (e.g., \&#39;2024-01-01T00:00:00Z\&#39; or \&#39;2024-01-01\&#39;). Works with both active records and deleted records (filters by deletion time for deleted records). | (optional) defaults to undefined|
| **lastModifiedAtLte** | [**string**] | Filter for records modified on or before this timestamp. Format: ISO 8601 (e.g., \&#39;2024-12-31T23:59:59Z\&#39; or \&#39;2024-12-31\&#39;). Works with both active records and deleted records (filters by deletion time for deleted records). | (optional) defaults to undefined|
| **limit** | [**number**] | Number of results to return per page. | (optional) defaults to undefined|
| **offset** | [**number**] | The initial index from which to return the results. | (optional) defaults to undefined|
| **skipCount** | [**boolean**] | Set to &#x60;true&#x60; to skip counting every match. &#x60;count&#x60; is then a lower bound, and &#x60;next&#x60; is null on the last page. | (optional) defaults to undefined|


### Return type

**PaginatedContractCustomerList**

### Authorization

[oauthApp](../README.md#oauthApp), [apiKey](../README.md#apiKey)

### HTTP request headers

 - **Content-Type**: Not defined
 - **Accept**: application/json


### HTTP response details
| Status code | Description | Response headers |
|-------------|-------------|------------------|
|**200** | OK |  -  |

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to Model list]](../README.md#documentation-for-models) [[Back to README]](../README.md)

# **rrApiV1CustomersPartialUpdate**
> ContractCustomer rrApiV1CustomersPartialUpdate()


### Example

```typescript
import {
    RevenueRecognitionApi,
    Configuration,
    PatchedContractCustomerRequest
} from 'campfire-typescript-sdk';

const configuration = new Configuration();
const apiInstance = new RevenueRecognitionApi(configuration);

let id: number; // (default to undefined)
let patchedContractCustomerRequest: PatchedContractCustomerRequest; // (optional)

const { status, data } = await apiInstance.rrApiV1CustomersPartialUpdate(
    id,
    patchedContractCustomerRequest
);
```

### Parameters

|Name | Type | Description  | Notes|
|------------- | ------------- | ------------- | -------------|
| **patchedContractCustomerRequest** | **PatchedContractCustomerRequest**|  | |
| **id** | [**number**] |  | defaults to undefined|


### Return type

**ContractCustomer**

### Authorization

[apiKey](../README.md#apiKey)

### HTTP request headers

 - **Content-Type**: application/json, application/x-www-form-urlencoded, multipart/form-data
 - **Accept**: application/json


### HTTP response details
| Status code | Description | Response headers |
|-------------|-------------|------------------|
|**200** | OK |  -  |

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to Model list]](../README.md#documentation-for-models) [[Back to README]](../README.md)

# **rrApiV1CustomersRetrieve**
> ContractCustomer rrApiV1CustomersRetrieve()


### Example

```typescript
import {
    RevenueRecognitionApi,
    Configuration
} from 'campfire-typescript-sdk';

const configuration = new Configuration();
const apiInstance = new RevenueRecognitionApi(configuration);

let id: number; // (default to undefined)

const { status, data } = await apiInstance.rrApiV1CustomersRetrieve(
    id
);
```

### Parameters

|Name | Type | Description  | Notes|
|------------- | ------------- | ------------- | -------------|
| **id** | [**number**] |  | defaults to undefined|


### Return type

**ContractCustomer**

### Authorization

[oauthApp](../README.md#oauthApp), [apiKey](../README.md#apiKey)

### HTTP request headers

 - **Content-Type**: Not defined
 - **Accept**: application/json


### HTTP response details
| Status code | Description | Response headers |
|-------------|-------------|------------------|
|**200** | OK |  -  |

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to Model list]](../README.md#documentation-for-models) [[Back to README]](../README.md)

# **rrApiV1CustomersUpdate**
> ContractCustomer rrApiV1CustomersUpdate(contractCustomerRequest)


### Example

```typescript
import {
    RevenueRecognitionApi,
    Configuration,
    ContractCustomerRequest
} from 'campfire-typescript-sdk';

const configuration = new Configuration();
const apiInstance = new RevenueRecognitionApi(configuration);

let id: number; // (default to undefined)
let contractCustomerRequest: ContractCustomerRequest; //

const { status, data } = await apiInstance.rrApiV1CustomersUpdate(
    id,
    contractCustomerRequest
);
```

### Parameters

|Name | Type | Description  | Notes|
|------------- | ------------- | ------------- | -------------|
| **contractCustomerRequest** | **ContractCustomerRequest**|  | |
| **id** | [**number**] |  | defaults to undefined|


### Return type

**ContractCustomer**

### Authorization

[apiKey](../README.md#apiKey)

### HTTP request headers

 - **Content-Type**: application/json, application/x-www-form-urlencoded, multipart/form-data
 - **Accept**: application/json


### HTTP response details
| Status code | Description | Response headers |
|-------------|-------------|------------------|
|**200** | OK |  -  |

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to Model list]](../README.md#documentation-for-models) [[Back to README]](../README.md)

# **rrApiV1ProductBulkSearchCreate**
> BulkProductSearchResponse rrApiV1ProductBulkSearchCreate(bulkProductSearchRequest)

Resolve many product cells in a single request. Each term is matched against product_id, display_name, product_uuid, id, then product_name, in that order. A term matching more than one product is returned in the ambiguous list instead of being resolved.

### Example

```typescript
import {
    RevenueRecognitionApi,
    Configuration,
    BulkProductSearchRequest
} from 'campfire-typescript-sdk';

const configuration = new Configuration();
const apiInstance = new RevenueRecognitionApi(configuration);

let bulkProductSearchRequest: BulkProductSearchRequest; //

const { status, data } = await apiInstance.rrApiV1ProductBulkSearchCreate(
    bulkProductSearchRequest
);
```

### Parameters

|Name | Type | Description  | Notes|
|------------- | ------------- | ------------- | -------------|
| **bulkProductSearchRequest** | **BulkProductSearchRequest**|  | |


### Return type

**BulkProductSearchResponse**

### Authorization

[oauthApp](../README.md#oauthApp), [apiKey](../README.md#apiKey)

### HTTP request headers

 - **Content-Type**: application/json, application/x-www-form-urlencoded, multipart/form-data
 - **Accept**: application/json


### HTTP response details
| Status code | Description | Response headers |
|-------------|-------------|------------------|
|**200** | OK |  -  |

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to Model list]](../README.md#documentation-for-models) [[Back to README]](../README.md)

# **rrApiV1ProductBundlesDestroy**
> rrApiV1ProductBundlesDestroy()


### Example

```typescript
import {
    RevenueRecognitionApi,
    Configuration
} from 'campfire-typescript-sdk';

const configuration = new Configuration();
const apiInstance = new RevenueRecognitionApi(configuration);

let id: number; // (default to undefined)

const { status, data } = await apiInstance.rrApiV1ProductBundlesDestroy(
    id
);
```

### Parameters

|Name | Type | Description  | Notes|
|------------- | ------------- | ------------- | -------------|
| **id** | [**number**] |  | defaults to undefined|


### Return type

void (empty response body)

### Authorization

[oauthApp](../README.md#oauthApp), [apiKey](../README.md#apiKey)

### HTTP request headers

 - **Content-Type**: Not defined
 - **Accept**: Not defined


### HTTP response details
| Status code | Description | Response headers |
|-------------|-------------|------------------|
|**204** | No response body |  -  |

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to Model list]](../README.md#documentation-for-models) [[Back to README]](../README.md)

# **rrApiV1ProductBundlesPartialUpdate**
> ProductBundle rrApiV1ProductBundlesPartialUpdate()


### Example

```typescript
import {
    RevenueRecognitionApi,
    Configuration,
    PatchedProductBundleRequest
} from 'campfire-typescript-sdk';

const configuration = new Configuration();
const apiInstance = new RevenueRecognitionApi(configuration);

let id: number; // (default to undefined)
let patchedProductBundleRequest: PatchedProductBundleRequest; // (optional)

const { status, data } = await apiInstance.rrApiV1ProductBundlesPartialUpdate(
    id,
    patchedProductBundleRequest
);
```

### Parameters

|Name | Type | Description  | Notes|
|------------- | ------------- | ------------- | -------------|
| **patchedProductBundleRequest** | **PatchedProductBundleRequest**|  | |
| **id** | [**number**] |  | defaults to undefined|


### Return type

**ProductBundle**

### Authorization

[oauthApp](../README.md#oauthApp), [apiKey](../README.md#apiKey)

### HTTP request headers

 - **Content-Type**: application/json, application/x-www-form-urlencoded, multipart/form-data
 - **Accept**: application/json


### HTTP response details
| Status code | Description | Response headers |
|-------------|-------------|------------------|
|**200** | OK |  -  |

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to Model list]](../README.md#documentation-for-models) [[Back to README]](../README.md)

# **rrApiV1ProductBundlesRetrieve**
> ProductBundle rrApiV1ProductBundlesRetrieve()


### Example

```typescript
import {
    RevenueRecognitionApi,
    Configuration
} from 'campfire-typescript-sdk';

const configuration = new Configuration();
const apiInstance = new RevenueRecognitionApi(configuration);

let id: number; // (default to undefined)

const { status, data } = await apiInstance.rrApiV1ProductBundlesRetrieve(
    id
);
```

### Parameters

|Name | Type | Description  | Notes|
|------------- | ------------- | ------------- | -------------|
| **id** | [**number**] |  | defaults to undefined|


### Return type

**ProductBundle**

### Authorization

[oauthApp](../README.md#oauthApp), [apiKey](../README.md#apiKey)

### HTTP request headers

 - **Content-Type**: Not defined
 - **Accept**: application/json


### HTTP response details
| Status code | Description | Response headers |
|-------------|-------------|------------------|
|**200** | OK |  -  |

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to Model list]](../README.md#documentation-for-models) [[Back to README]](../README.md)

# **rrApiV1ProductBundlesUpdate**
> ProductBundle rrApiV1ProductBundlesUpdate(productBundleRequest)


### Example

```typescript
import {
    RevenueRecognitionApi,
    Configuration,
    ProductBundleRequest
} from 'campfire-typescript-sdk';

const configuration = new Configuration();
const apiInstance = new RevenueRecognitionApi(configuration);

let id: number; // (default to undefined)
let productBundleRequest: ProductBundleRequest; //

const { status, data } = await apiInstance.rrApiV1ProductBundlesUpdate(
    id,
    productBundleRequest
);
```

### Parameters

|Name | Type | Description  | Notes|
|------------- | ------------- | ------------- | -------------|
| **productBundleRequest** | **ProductBundleRequest**|  | |
| **id** | [**number**] |  | defaults to undefined|


### Return type

**ProductBundle**

### Authorization

[oauthApp](../README.md#oauthApp), [apiKey](../README.md#apiKey)

### HTTP request headers

 - **Content-Type**: application/json, application/x-www-form-urlencoded, multipart/form-data
 - **Accept**: application/json


### HTTP response details
| Status code | Description | Response headers |
|-------------|-------------|------------------|
|**200** | OK |  -  |

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to Model list]](../README.md#documentation-for-models) [[Back to README]](../README.md)

# **rrApiV1ProductDeleteCreate**
> rrApiV1ProductDeleteCreate()

Delete the record. The body can carry a reason, which is saved to the audit log.

### Example

```typescript
import {
    RevenueRecognitionApi,
    Configuration,
    DeleteRequestRequest
} from 'campfire-typescript-sdk';

const configuration = new Configuration();
const apiInstance = new RevenueRecognitionApi(configuration);

let id: number; // (default to undefined)
let newProduct: number; //ID of the product to reassign the deleted product\'s records to before deletion (optional) (default to undefined)
let deleteRequestRequest: DeleteRequestRequest; // (optional)

const { status, data } = await apiInstance.rrApiV1ProductDeleteCreate(
    id,
    newProduct,
    deleteRequestRequest
);
```

### Parameters

|Name | Type | Description  | Notes|
|------------- | ------------- | ------------- | -------------|
| **deleteRequestRequest** | **DeleteRequestRequest**|  | |
| **id** | [**number**] |  | defaults to undefined|
| **newProduct** | [**number**] | ID of the product to reassign the deleted product\&#39;s records to before deletion | (optional) defaults to undefined|


### Return type

void (empty response body)

### Authorization

[oauthApp](../README.md#oauthApp), [apiKey](../README.md#apiKey)

### HTTP request headers

 - **Content-Type**: application/json, application/x-www-form-urlencoded, multipart/form-data
 - **Accept**: Not defined


### HTTP response details
| Status code | Description | Response headers |
|-------------|-------------|------------------|
|**204** | Deleted. |  -  |
|**202** | Sent for approval; the record is deleted once a reviewer approves. |  -  |

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to Model list]](../README.md#documentation-for-models) [[Back to README]](../README.md)

# **rrApiV1ProductDestroy**
> DraftQueue rrApiV1ProductDestroy()

Deprecated: use `POST /rr/api/v1/product/{id}/delete`, which also takes an optional reason for the audit log.

### Example

```typescript
import {
    RevenueRecognitionApi,
    Configuration
} from 'campfire-typescript-sdk';

const configuration = new Configuration();
const apiInstance = new RevenueRecognitionApi(configuration);

let id: number; // (default to undefined)
let newProduct: number; //ID of the product to reassign the deleted product\'s records to before deletion (optional) (default to undefined)

const { status, data } = await apiInstance.rrApiV1ProductDestroy(
    id,
    newProduct
);
```

### Parameters

|Name | Type | Description  | Notes|
|------------- | ------------- | ------------- | -------------|
| **id** | [**number**] |  | defaults to undefined|
| **newProduct** | [**number**] | ID of the product to reassign the deleted product\&#39;s records to before deletion | (optional) defaults to undefined|


### Return type

**DraftQueue**

### Authorization

[oauthApp](../README.md#oauthApp), [apiKey](../README.md#apiKey)

### HTTP request headers

 - **Content-Type**: Not defined
 - **Accept**: application/json


### HTTP response details
| Status code | Description | Response headers |
|-------------|-------------|------------------|
|**204** | No response body |  -  |
|**202** | Accepted |  -  |

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to Model list]](../README.md#documentation-for-models) [[Back to README]](../README.md)

# **rrApiV1ProductPartialUpdate**
> Product rrApiV1ProductPartialUpdate()


### Example

```typescript
import {
    RevenueRecognitionApi,
    Configuration,
    PatchedProductRequest
} from 'campfire-typescript-sdk';

const configuration = new Configuration();
const apiInstance = new RevenueRecognitionApi(configuration);

let id: number; // (default to undefined)
let patchedProductRequest: PatchedProductRequest; // (optional)

const { status, data } = await apiInstance.rrApiV1ProductPartialUpdate(
    id,
    patchedProductRequest
);
```

### Parameters

|Name | Type | Description  | Notes|
|------------- | ------------- | ------------- | -------------|
| **patchedProductRequest** | **PatchedProductRequest**|  | |
| **id** | [**number**] |  | defaults to undefined|


### Return type

**Product**

### Authorization

[oauthApp](../README.md#oauthApp), [apiKey](../README.md#apiKey)

### HTTP request headers

 - **Content-Type**: application/json, application/x-www-form-urlencoded, multipart/form-data
 - **Accept**: application/json


### HTTP response details
| Status code | Description | Response headers |
|-------------|-------------|------------------|
|**200** | OK |  -  |
|**202** | Accepted |  -  |

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to Model list]](../README.md#documentation-for-models) [[Back to README]](../README.md)

# **rrApiV1ProductRetrieve**
> Product rrApiV1ProductRetrieve()


### Example

```typescript
import {
    RevenueRecognitionApi,
    Configuration
} from 'campfire-typescript-sdk';

const configuration = new Configuration();
const apiInstance = new RevenueRecognitionApi(configuration);

let id: number; // (default to undefined)

const { status, data } = await apiInstance.rrApiV1ProductRetrieve(
    id
);
```

### Parameters

|Name | Type | Description  | Notes|
|------------- | ------------- | ------------- | -------------|
| **id** | [**number**] |  | defaults to undefined|


### Return type

**Product**

### Authorization

[oauthApp](../README.md#oauthApp), [apiKey](../README.md#apiKey)

### HTTP request headers

 - **Content-Type**: Not defined
 - **Accept**: application/json


### HTTP response details
| Status code | Description | Response headers |
|-------------|-------------|------------------|
|**200** | OK |  -  |

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to Model list]](../README.md#documentation-for-models) [[Back to README]](../README.md)

# **rrApiV1ProductUpdate**
> Product rrApiV1ProductUpdate()


### Example

```typescript
import {
    RevenueRecognitionApi,
    Configuration,
    ProductRequest
} from 'campfire-typescript-sdk';

const configuration = new Configuration();
const apiInstance = new RevenueRecognitionApi(configuration);

let id: number; // (default to undefined)
let productRequest: ProductRequest; // (optional)

const { status, data } = await apiInstance.rrApiV1ProductUpdate(
    id,
    productRequest
);
```

### Parameters

|Name | Type | Description  | Notes|
|------------- | ------------- | ------------- | -------------|
| **productRequest** | **ProductRequest**|  | |
| **id** | [**number**] |  | defaults to undefined|


### Return type

**Product**

### Authorization

[oauthApp](../README.md#oauthApp), [apiKey](../README.md#apiKey)

### HTTP request headers

 - **Content-Type**: application/json, application/x-www-form-urlencoded, multipart/form-data
 - **Accept**: application/json


### HTTP response details
| Status code | Description | Response headers |
|-------------|-------------|------------------|
|**200** | OK |  -  |
|**202** | Accepted |  -  |

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to Model list]](../README.md#documentation-for-models) [[Back to README]](../README.md)

# **rrApiV1TransactionsDeleteCreate**
> rrApiV1TransactionsDeleteCreate()

Delete the record. The body can carry a reason, which is saved to the audit log.

### Example

```typescript
import {
    RevenueRecognitionApi,
    Configuration,
    DeleteRequestRequest
} from 'campfire-typescript-sdk';

const configuration = new Configuration();
const apiInstance = new RevenueRecognitionApi(configuration);

let id: number; // (default to undefined)
let deleteRequestRequest: DeleteRequestRequest; // (optional)

const { status, data } = await apiInstance.rrApiV1TransactionsDeleteCreate(
    id,
    deleteRequestRequest
);
```

### Parameters

|Name | Type | Description  | Notes|
|------------- | ------------- | ------------- | -------------|
| **deleteRequestRequest** | **DeleteRequestRequest**|  | |
| **id** | [**number**] |  | defaults to undefined|


### Return type

void (empty response body)

### Authorization

[oauthApp](../README.md#oauthApp), [apiKey](../README.md#apiKey)

### HTTP request headers

 - **Content-Type**: application/json, application/x-www-form-urlencoded, multipart/form-data
 - **Accept**: Not defined


### HTTP response details
| Status code | Description | Response headers |
|-------------|-------------|------------------|
|**204** | Deleted. |  -  |
|**202** | Sent for approval; the record is deleted once a reviewer approves. |  -  |

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to Model list]](../README.md#documentation-for-models) [[Back to README]](../README.md)

# **rrApiV1TransactionsDestroy**
> DraftQueue rrApiV1TransactionsDestroy()

Deprecated: use `POST /rr/api/v1/transactions/{id}/delete`, which also takes an optional reason for the audit log.

### Example

```typescript
import {
    RevenueRecognitionApi,
    Configuration
} from 'campfire-typescript-sdk';

const configuration = new Configuration();
const apiInstance = new RevenueRecognitionApi(configuration);

let id: number; // (default to undefined)

const { status, data } = await apiInstance.rrApiV1TransactionsDestroy(
    id
);
```

### Parameters

|Name | Type | Description  | Notes|
|------------- | ------------- | ------------- | -------------|
| **id** | [**number**] |  | defaults to undefined|


### Return type

**DraftQueue**

### Authorization

[oauthApp](../README.md#oauthApp), [apiKey](../README.md#apiKey)

### HTTP request headers

 - **Content-Type**: Not defined
 - **Accept**: application/json


### HTTP response details
| Status code | Description | Response headers |
|-------------|-------------|------------------|
|**204** | No response body |  -  |
|**202** | Accepted |  -  |

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to Model list]](../README.md#documentation-for-models) [[Back to README]](../README.md)

# **rrApiV1TransactionsPartialUpdate**
> RevenueTransaction rrApiV1TransactionsPartialUpdate()


### Example

```typescript
import {
    RevenueRecognitionApi,
    Configuration,
    PatchedRevenueTransactionRequest
} from 'campfire-typescript-sdk';

const configuration = new Configuration();
const apiInstance = new RevenueRecognitionApi(configuration);

let id: number; // (default to undefined)
let patchedRevenueTransactionRequest: PatchedRevenueTransactionRequest; // (optional)

const { status, data } = await apiInstance.rrApiV1TransactionsPartialUpdate(
    id,
    patchedRevenueTransactionRequest
);
```

### Parameters

|Name | Type | Description  | Notes|
|------------- | ------------- | ------------- | -------------|
| **patchedRevenueTransactionRequest** | **PatchedRevenueTransactionRequest**|  | |
| **id** | [**number**] |  | defaults to undefined|


### Return type

**RevenueTransaction**

### Authorization

[oauthApp](../README.md#oauthApp), [apiKey](../README.md#apiKey)

### HTTP request headers

 - **Content-Type**: application/json, application/x-www-form-urlencoded, multipart/form-data
 - **Accept**: application/json


### HTTP response details
| Status code | Description | Response headers |
|-------------|-------------|------------------|
|**200** | OK |  -  |
|**202** | Accepted |  -  |

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to Model list]](../README.md#documentation-for-models) [[Back to README]](../README.md)

# **rrApiV1TransactionsRetrieve**
> RevenueTransaction rrApiV1TransactionsRetrieve()


### Example

```typescript
import {
    RevenueRecognitionApi,
    Configuration
} from 'campfire-typescript-sdk';

const configuration = new Configuration();
const apiInstance = new RevenueRecognitionApi(configuration);

let id: number; // (default to undefined)

const { status, data } = await apiInstance.rrApiV1TransactionsRetrieve(
    id
);
```

### Parameters

|Name | Type | Description  | Notes|
|------------- | ------------- | ------------- | -------------|
| **id** | [**number**] |  | defaults to undefined|


### Return type

**RevenueTransaction**

### Authorization

[oauthApp](../README.md#oauthApp), [apiKey](../README.md#apiKey)

### HTTP request headers

 - **Content-Type**: Not defined
 - **Accept**: application/json


### HTTP response details
| Status code | Description | Response headers |
|-------------|-------------|------------------|
|**200** | OK |  -  |

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to Model list]](../README.md#documentation-for-models) [[Back to README]](../README.md)

# **rrApiV1TransactionsUpdate**
> RevenueTransaction rrApiV1TransactionsUpdate()


### Example

```typescript
import {
    RevenueRecognitionApi,
    Configuration,
    RevenueTransactionRequest
} from 'campfire-typescript-sdk';

const configuration = new Configuration();
const apiInstance = new RevenueRecognitionApi(configuration);

let id: number; // (default to undefined)
let revenueTransactionRequest: RevenueTransactionRequest; // (optional)

const { status, data } = await apiInstance.rrApiV1TransactionsUpdate(
    id,
    revenueTransactionRequest
);
```

### Parameters

|Name | Type | Description  | Notes|
|------------- | ------------- | ------------- | -------------|
| **revenueTransactionRequest** | **RevenueTransactionRequest**|  | |
| **id** | [**number**] |  | defaults to undefined|


### Return type

**RevenueTransaction**

### Authorization

[oauthApp](../README.md#oauthApp), [apiKey](../README.md#apiKey)

### HTTP request headers

 - **Content-Type**: application/json, application/x-www-form-urlencoded, multipart/form-data
 - **Accept**: application/json


### HTTP response details
| Status code | Description | Response headers |
|-------------|-------------|------------------|
|**200** | OK |  -  |
|**202** | Accepted |  -  |

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to Model list]](../README.md#documentation-for-models) [[Back to README]](../README.md)

# **updatePrepaidCommit**
> ContractPrepaidCommit updatePrepaidCommit(contractPrepaidCommitRequest)


### Example

```typescript
import {
    RevenueRecognitionApi,
    Configuration,
    ContractPrepaidCommitRequest
} from 'campfire-typescript-sdk';

const configuration = new Configuration();
const apiInstance = new RevenueRecognitionApi(configuration);

let contractId: number; // (default to undefined)
let id: number; // (default to undefined)
let contractPrepaidCommitRequest: ContractPrepaidCommitRequest; //

const { status, data } = await apiInstance.updatePrepaidCommit(
    contractId,
    id,
    contractPrepaidCommitRequest
);
```

### Parameters

|Name | Type | Description  | Notes|
|------------- | ------------- | ------------- | -------------|
| **contractPrepaidCommitRequest** | **ContractPrepaidCommitRequest**|  | |
| **contractId** | [**number**] |  | defaults to undefined|
| **id** | [**number**] |  | defaults to undefined|


### Return type

**ContractPrepaidCommit**

### Authorization

[oauthApp](../README.md#oauthApp), [apiKey](../README.md#apiKey)

### HTTP request headers

 - **Content-Type**: application/json, application/x-www-form-urlencoded, multipart/form-data
 - **Accept**: application/json


### HTTP response details
| Status code | Description | Response headers |
|-------------|-------------|------------------|
|**200** | OK |  -  |
|**202** | Accepted |  -  |

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to Model list]](../README.md#documentation-for-models) [[Back to README]](../README.md)

# **updatePrepaidCommitConsumption**
> ContractPrepaidCommitConsumption updatePrepaidCommitConsumption()


### Example

```typescript
import {
    RevenueRecognitionApi,
    Configuration
} from 'campfire-typescript-sdk';

const configuration = new Configuration();
const apiInstance = new RevenueRecognitionApi(configuration);

let commitId: number; // (default to undefined)
let contractId: number; // (default to undefined)
let id: number; // (default to undefined)

const { status, data } = await apiInstance.updatePrepaidCommitConsumption(
    commitId,
    contractId,
    id
);
```

### Parameters

|Name | Type | Description  | Notes|
|------------- | ------------- | ------------- | -------------|
| **commitId** | [**number**] |  | defaults to undefined|
| **contractId** | [**number**] |  | defaults to undefined|
| **id** | [**number**] |  | defaults to undefined|


### Return type

**ContractPrepaidCommitConsumption**

### Authorization

[oauthApp](../README.md#oauthApp), [apiKey](../README.md#apiKey)

### HTTP request headers

 - **Content-Type**: Not defined
 - **Accept**: application/json


### HTTP response details
| Status code | Description | Response headers |
|-------------|-------------|------------------|
|**200** | OK |  -  |

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to Model list]](../README.md#documentation-for-models) [[Back to README]](../README.md)

# **uploadPrepaidCommitUsageEvents**
> PrepaidUsageCSVUploadResponse uploadPrepaidCommitUsageEvents()

Upload a CSV of usage events for a specific prepaid commit (commit-scoped).

### Example

```typescript
import {
    RevenueRecognitionApi,
    Configuration
} from 'campfire-typescript-sdk';

const configuration = new Configuration();
const apiInstance = new RevenueRecognitionApi(configuration);

let commitId: number; // (default to undefined)
let contractId: number; // (default to undefined)

const { status, data } = await apiInstance.uploadPrepaidCommitUsageEvents(
    commitId,
    contractId
);
```

### Parameters

|Name | Type | Description  | Notes|
|------------- | ------------- | ------------- | -------------|
| **commitId** | [**number**] |  | defaults to undefined|
| **contractId** | [**number**] |  | defaults to undefined|


### Return type

**PrepaidUsageCSVUploadResponse**

### Authorization

[oauthApp](../README.md#oauthApp), [apiKey](../README.md#apiKey)

### HTTP request headers

 - **Content-Type**: Not defined
 - **Accept**: application/json


### HTTP response details
| Status code | Description | Response headers |
|-------------|-------------|------------------|
|**201** | Created |  -  |

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to Model list]](../README.md#documentation-for-models) [[Back to README]](../README.md)

