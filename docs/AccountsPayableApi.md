# AccountsPayableApi

All URIs are relative to *https://api.meetcampfire.com*

|Method | HTTP request | Description|
|------------- | ------------- | -------------|
|[**abandonBillDraft**](#abandonbilldraft) | **POST** /coa/api/v1/bill-draft/{id}/abandon | Abandon Bill Draft|
|[**billDraftInboxCount**](#billdraftinboxcount) | **GET** /coa/api/v1/bill-draft/inbox-count | Bills Inbox open-item count|
|[**bulkSyncBillsToRamp**](#bulksyncbillstoramp) | **POST** /coa/api/v1/bill/bulk-sync-to-ramp | Bulk Sync Bills to Ramp|
|[**coaApiV1BillBulkSearchCreate**](#coaapiv1billbulksearchcreate) | **POST** /coa/api/v1/bill/bulk-search | Bulk Search Bills by Number|
|[**coaApiV1BillCreate**](#coaapiv1billcreate) | **POST** /coa/api/v1/bill | Create Accounting Bill|
|[**coaApiV1BillDeleteCreate**](#coaapiv1billdeletecreate) | **POST** /coa/api/v1/bill/{id}/delete | Delete Accounting Bill|
|[**coaApiV1BillDestroy**](#coaapiv1billdestroy) | **DELETE** /coa/api/v1/bill/{id} | Delete Accounting Bill (deprecated)|
|[**coaApiV1BillEmptyTransactionDefaultDepartmentTagsRetrieve**](#coaapiv1billemptytransactiondefaultdepartmenttagsretrieve) | **GET** /coa/api/v1/bill/{bill_id}/empty-transaction-default-department-tags | Get Default Department and Tags for Empty Transaction|
|[**coaApiV1BillList**](#coaapiv1billlist) | **GET** /coa/api/v1/bill | List Accounting Bills|
|[**coaApiV1BillPartialUpdate**](#coaapiv1billpartialupdate) | **PATCH** /coa/api/v1/bill/{id} | Partial Update Accounting Bill|
|[**coaApiV1BillPayCreate**](#coaapiv1billpaycreate) | **POST** /coa/api/v1/bill/{bill_id}/pay | Mark Bill as Paid|
|[**coaApiV1BillPaymentVoidCreate**](#coaapiv1billpaymentvoidcreate) | **POST** /coa/api/v1/bill/{bill_id}/payment/{payment_id}/void | Void Bill Payment|
|[**coaApiV1BillPaymentVoidDestroy**](#coaapiv1billpaymentvoiddestroy) | **DELETE** /coa/api/v1/bill/{bill_id}/payment/{payment_id}/void | Delete Bill Payment|
|[**coaApiV1BillPaymentsList**](#coaapiv1billpaymentslist) | **GET** /coa/api/v1/bill-payments | List Bill Payments|
|[**coaApiV1BillReopenCreate**](#coaapiv1billreopencreate) | **POST** /coa/api/v1/bill/{bill_id}/reopen | Reopen Voided Bill|
|[**coaApiV1BillRetrieve**](#coaapiv1billretrieve) | **GET** /coa/api/v1/bill/{id} | Retrieve Accounting Bill|
|[**coaApiV1BillStatsRetrieve**](#coaapiv1billstatsretrieve) | **GET** /coa/api/v1/bill/stats | Bill Stat Card Aggregates|
|[**coaApiV1BillSyncToRampCreate**](#coaapiv1billsynctorampcreate) | **POST** /coa/api/v1/bill/{bill_id}/sync-to-ramp | Sync Bill to Ramp|
|[**coaApiV1BillUpdate**](#coaapiv1billupdate) | **PUT** /coa/api/v1/bill/{id} | Update Accounting Bill|
|[**coaApiV1BillVoidCreate**](#coaapiv1billvoidcreate) | **POST** /coa/api/v1/bill/{bill_id}/void | Void Bill|
|[**coaApiV1DebitMemoBulkSearchCreate**](#coaapiv1debitmemobulksearchcreate) | **POST** /coa/api/v1/debit-memo/bulk-search | Bulk Search Debit Memos by Number|
|[**coaApiV1DebitMemoCreate**](#coaapiv1debitmemocreate) | **POST** /coa/api/v1/debit-memo | Create Debit Memo|
|[**coaApiV1DebitMemoDeleteCreate**](#coaapiv1debitmemodeletecreate) | **POST** /coa/api/v1/debit-memo/{id}/delete | Delete Debit Memo|
|[**coaApiV1DebitMemoDestroy**](#coaapiv1debitmemodestroy) | **DELETE** /coa/api/v1/debit-memo/{id} | Delete Debit Memo (deprecated)|
|[**coaApiV1DebitMemoList**](#coaapiv1debitmemolist) | **GET** /coa/api/v1/debit-memo | List Debit Memos|
|[**coaApiV1DebitMemoMarkUsedCreate**](#coaapiv1debitmemomarkusedcreate) | **POST** /coa/api/v1/debit-memo/{debit_memo_id}/mark-used | Mark Debit Memo as Used|
|[**coaApiV1DebitMemoNextDebitMemoNumberRetrieve**](#coaapiv1debitmemonextdebitmemonumberretrieve) | **GET** /coa/api/v1/debit-memo/next-debit-memo-number | Get Next Debit Memo Number|
|[**coaApiV1DebitMemoPartialUpdate**](#coaapiv1debitmemopartialupdate) | **PATCH** /coa/api/v1/debit-memo/{id} | Partial Update Debit Memo|
|[**coaApiV1DebitMemoPaymentVoidCreate**](#coaapiv1debitmemopaymentvoidcreate) | **POST** /coa/api/v1/debit-memo/{debit_memo_id}/payment/{payment_id}/void | Void Debit Memo Used Payment|
|[**coaApiV1DebitMemoPaymentVoidDestroy**](#coaapiv1debitmemopaymentvoiddestroy) | **DELETE** /coa/api/v1/debit-memo/{debit_memo_id}/payment/{payment_id}/void | Delete Debit Memo Used Payment|
|[**coaApiV1DebitMemoReopenCreate**](#coaapiv1debitmemoreopencreate) | **POST** /coa/api/v1/debit-memo/{debit_memo_id}/reopen | Reopen Voided Debit Memo|
|[**coaApiV1DebitMemoRetrieve**](#coaapiv1debitmemoretrieve) | **GET** /coa/api/v1/debit-memo/{id} | Retrieve Debit Memo|
|[**coaApiV1DebitMemoUpdate**](#coaapiv1debitmemoupdate) | **PUT** /coa/api/v1/debit-memo/{id} | Update Debit Memo|
|[**coaApiV1DebitMemoVoidCreate**](#coaapiv1debitmemovoidcreate) | **POST** /coa/api/v1/debit-memo/{debit_memo_id}/void | Void Debit Memo|
|[**createBillDraft**](#createbilldraft) | **POST** /coa/api/v1/bill-draft | Create Bill Draft|
|[**discardBillDraft**](#discardbilldraft) | **POST** /coa/api/v1/bill-draft/{id}/discard | Discard Bill Draft|
|[**generateBillAmortizationSchedule**](#generatebillamortizationschedule) | **GET** /coa/api/v1/bill/amortization/generate-schedule | Generate Bill Amortization Schedule|
|[**getBillDraft**](#getbilldraft) | **GET** /coa/api/v1/bill-draft/{id} | Retrieve Bill Draft|
|[**listBillDrafts**](#listbilldrafts) | **GET** /coa/api/v1/bill-draft | List Bill Drafts|
|[**partialUpdateBillDraft**](#partialupdatebilldraft) | **PATCH** /coa/api/v1/bill-draft/{id} | Partial Update Bill Draft|
|[**promoteBillDraft**](#promotebilldraft) | **POST** /coa/api/v1/bill-draft/{id}/promote | Promote Bill Draft|
|[**saveBillAmortizationSchedule**](#savebillamortizationschedule) | **PUT** /coa/api/v1/bill/amortization/generate-schedule | Save Bill Amortization Schedule|
|[**updateBillDraft**](#updatebilldraft) | **PUT** /coa/api/v1/bill-draft/{id} | Update Bill Draft|

# **abandonBillDraft**
> abandonBillDraft()

POST /bill-draft/<pk>/abandon — hard-delete an unfinished UI upload draft.

### Example

```typescript
import {
    AccountsPayableApi,
    Configuration
} from 'campfire-typescript-sdk';

const configuration = new Configuration();
const apiInstance = new AccountsPayableApi(configuration);

let id: number; // (default to undefined)

const { status, data } = await apiInstance.abandonBillDraft(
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

# **billDraftInboxCount**
> BillDraftInboxCountResponse billDraftInboxCount()

GET /bill-draft/inbox-count — count of open inbox drafts for the nav badge.

### Example

```typescript
import {
    AccountsPayableApi,
    Configuration
} from 'campfire-typescript-sdk';

const configuration = new Configuration();
const apiInstance = new AccountsPayableApi(configuration);

const { status, data } = await apiInstance.billDraftInboxCount();
```

### Parameters
This endpoint does not have any parameters.


### Return type

**BillDraftInboxCountResponse**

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

# **bulkSyncBillsToRamp**
> BulkSyncBillsToRampResponse bulkSyncBillsToRamp()

Sync multiple bills without a source to Ramp using the enabled Ramp connection

### Example

```typescript
import {
    AccountsPayableApi,
    Configuration
} from 'campfire-typescript-sdk';

const configuration = new Configuration();
const apiInstance = new AccountsPayableApi(configuration);

const { status, data } = await apiInstance.bulkSyncBillsToRamp();
```

### Parameters
This endpoint does not have any parameters.


### Return type

**BulkSyncBillsToRampResponse**

### Authorization

[apiKey](../README.md#apiKey)

### HTTP request headers

 - **Content-Type**: Not defined
 - **Accept**: application/json


### HTTP response details
| Status code | Description | Response headers |
|-------------|-------------|------------------|
|**200** | OK |  -  |
|**400** | No response body |  -  |

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to Model list]](../README.md#documentation-for-models) [[Back to README]](../README.md)

# **coaApiV1BillBulkSearchCreate**
> { [key: string]: any; } coaApiV1BillBulkSearchCreate(bulkBillSearchRequest)

Search for thousands of bills by exact bill number match in a single request. Optimized for performance.

### Example

```typescript
import {
    AccountsPayableApi,
    Configuration,
    BulkBillSearchRequest
} from 'campfire-typescript-sdk';

const configuration = new Configuration();
const apiInstance = new AccountsPayableApi(configuration);

let bulkBillSearchRequest: BulkBillSearchRequest; //

const { status, data } = await apiInstance.coaApiV1BillBulkSearchCreate(
    bulkBillSearchRequest
);
```

### Parameters

|Name | Type | Description  | Notes|
|------------- | ------------- | ------------- | -------------|
| **bulkBillSearchRequest** | **BulkBillSearchRequest**|  | |


### Return type

**{ [key: string]: any; }**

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

# **coaApiV1BillCreate**
> AccountingBill coaApiV1BillCreate(accountingBillRequest)

         Creates a new accounting bill with line items and automatic journal entry generation.          This endpoint allows for complex bill creation with:         - Multiple line items with different accounts, departments, and vendor assignments         - Automatic accounts payable journal entry creation         - Tax calculations and tax account handling         - Exchange rate support for multi-currency transactions         - Custom field support for additional bill metadata          Requirements:         - All referenced accounts must exist and be active         - Vendor must exist         - Entity must exist         - Line items must have valid amounts and descriptions         - Currency must be valid for the entity         - Accounting date must be before closed book date         

### Example

```typescript
import {
    AccountsPayableApi,
    Configuration,
    AccountingBillRequest
} from 'campfire-typescript-sdk';

const configuration = new Configuration();
const apiInstance = new AccountsPayableApi(configuration);

let accountingBillRequest: AccountingBillRequest; //

const { status, data } = await apiInstance.coaApiV1BillCreate(
    accountingBillRequest
);
```

### Parameters

|Name | Type | Description  | Notes|
|------------- | ------------- | ------------- | -------------|
| **accountingBillRequest** | **AccountingBillRequest**|  | |


### Return type

**AccountingBill**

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

# **coaApiV1BillDeleteCreate**
> coaApiV1BillDeleteCreate()

         Permanently deletes an accounting bill and its associated journal entry.          This endpoint performs a complete deletion of the bill including:         - Removal of all bill line items and associated data         - Deletion of the corresponding accounts payable journal entry         - Cleanup of any tax calculations and allocations         - Removal of vendor payment allocations if applicable          **Important Notes:**         - This operation is irreversible and permanently removes the bill from the system         - The associated journal entry will be automatically deleted to maintain accounting integrity         - All double-entry bookkeeping records related to this bill will be removed         - Any payments allocated to this bill should be handled separately before deletion         - Deletion may affect financial reports and account balances          **Restrictions:**         - Bills with allocated payments may require payment reallocation first         - Consider the impact on historical financial reporting         - Bills cannot be deleted in a closed period           A customer can require a reason for this delete in its approval settings. When it does, and this record has a journal entry or a voided journal entry, a request with no reason, or a blank one, is refused with a 400. Approving a pending delete (`draft_queue_id`) needs none.

### Example

```typescript
import {
    AccountsPayableApi,
    Configuration,
    DeleteRequestRequest
} from 'campfire-typescript-sdk';

const configuration = new Configuration();
const apiInstance = new AccountsPayableApi(configuration);

let id: number; // (default to undefined)
let deleteRequestRequest: DeleteRequestRequest; // (optional)

const { status, data } = await apiInstance.coaApiV1BillDeleteCreate(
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

# **coaApiV1BillDestroy**
> DraftQueue coaApiV1BillDestroy()

Deprecated: use `POST /coa/api/v1/bill/{id}/delete`, which also takes an optional reason for the audit log.           Permanently deletes an accounting bill and its associated journal entry.          This endpoint performs a complete deletion of the bill including:         - Removal of all bill line items and associated data         - Deletion of the corresponding accounts payable journal entry         - Cleanup of any tax calculations and allocations         - Removal of vendor payment allocations if applicable          **Important Notes:**         - This operation is irreversible and permanently removes the bill from the system         - The associated journal entry will be automatically deleted to maintain accounting integrity         - All double-entry bookkeeping records related to this bill will be removed         - Any payments allocated to this bill should be handled separately before deletion         - Deletion may affect financial reports and account balances          **Restrictions:**         - Bills with allocated payments may require payment reallocation first         - Consider the impact on historical financial reporting         - Bills cannot be deleted in a closed period         

### Example

```typescript
import {
    AccountsPayableApi,
    Configuration
} from 'campfire-typescript-sdk';

const configuration = new Configuration();
const apiInstance = new AccountsPayableApi(configuration);

let id: number; // (default to undefined)

const { status, data } = await apiInstance.coaApiV1BillDestroy(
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

# **coaApiV1BillEmptyTransactionDefaultDepartmentTagsRetrieve**
> CoaApiV1BillEmptyTransactionDefaultDepartmentTagsRetrieve200Response coaApiV1BillEmptyTransactionDefaultDepartmentTagsRetrieve()

Get the default department and tags from the bill line with the largest total amount.          This endpoint is used to provide default values when creating empty transactions (marking as paid without a transaction).         The total amount is calculated as: amount + tax.         If multiple lines have the same total amount, the line with the lowest ID (first created) is selected.         The department and tags are retrieved directly from the bill line.

### Example

```typescript
import {
    AccountsPayableApi,
    Configuration
} from 'campfire-typescript-sdk';

const configuration = new Configuration();
const apiInstance = new AccountsPayableApi(configuration);

let billId: number; //ID of the bill (default to undefined)

const { status, data } = await apiInstance.coaApiV1BillEmptyTransactionDefaultDepartmentTagsRetrieve(
    billId
);
```

### Parameters

|Name | Type | Description  | Notes|
|------------- | ------------- | ------------- | -------------|
| **billId** | [**number**] | ID of the bill | defaults to undefined|


### Return type

**CoaApiV1BillEmptyTransactionDefaultDepartmentTagsRetrieve200Response**

### Authorization

[oauthApp](../README.md#oauthApp), [apiKey](../README.md#apiKey)

### HTTP request headers

 - **Content-Type**: Not defined
 - **Accept**: application/json


### HTTP response details
| Status code | Description | Response headers |
|-------------|-------------|------------------|
|**200** | OK |  -  |
|**404** | Bill not found |  -  |

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to Model list]](../README.md#documentation-for-models) [[Back to README]](../README.md)

# **coaApiV1BillList**
> PaginatedAccountingBillList coaApiV1BillList()

         Retrieve a paginated list of accounting bills with comprehensive filtering, search, and sorting capabilities.          This endpoint provides complete access to your bills data with:         - Advanced filtering by date ranges, payment status, vendors, entities, and currency         - Full-text search across bill numbers, vendor names, addresses, and bill messages         - Flexible sorting by any field including calculated fields (totals, amounts due, etc.)         - Comprehensive pagination with customizable page sizes         - Aging calculations and payment status categorization         - Automatic calculation of totals, amounts paid, and amounts due          **Deleted Records Support:**         - When include_deleted=true: Returns ONLY deleted bills with minimal data (id, is_deleted, deleted_at, last_modified_at)         - When include_deleted=false or omitted: Returns ONLY active bills with full data         - Timestamp filtering (last_modified_at__gte/lte) works with both active and deleted records         

### Example

```typescript
import {
    AccountsPayableApi,
    Configuration
} from 'campfire-typescript-sdk';

const configuration = new Configuration();
const apiInstance = new AccountsPayableApi(configuration);

let currency: string; //Filter by currency code (e.g., USD, EUR) (optional) (default to undefined)
let download: boolean; //If true, triggers async download workflow and sends bills via email (optional) (default to false)
let endDate: string; //Filter bills with bill_date on or before this date (YYYY-MM-DD) (optional) (default to undefined)
let entity: number; //Filter by entity ID. Can be specified multiple times for multiple entities (optional) (default to undefined)
let includeDeleted: boolean; //When set to \'true\', returns ONLY deleted records instead of active records. Deleted records contain minimal data: \'id\', \'is_deleted=true\', \'deleted_at\' timestamp, and \'last_modified_at\' (the last edit before the delete, so track deletes by \'deleted_at\'). When \'false\' or omitted, returns ONLY active records. This provides clean separation between active and deleted data. (optional) (default to false)
let lastModifiedAtGte: string; //Filter for records modified on or after this timestamp. Format: ISO 8601 (e.g., \'2024-01-01T00:00:00Z\' or \'2024-01-01\'). Works with both active records and deleted records (filters by deletion time for deleted records). (optional) (default to undefined)
let lastModifiedAtLte: string; //Filter for records modified on or before this timestamp. Format: ISO 8601 (e.g., \'2024-12-31T23:59:59Z\' or \'2024-12-31\'). Works with both active records and deleted records (filters by deletion time for deleted records). (optional) (default to undefined)
let limit: number; //Number of results to return per page (default: 50, max: 1000) (optional) (default to 50)
let offset: number; //The initial index from which to return the results (optional) (default to 0)
let purchaseOrder: number; //Filter by the ID of the purchase order the bill takes from (optional) (default to undefined)
let q: string; //Search query - searches by mailing address, bill number, message on bill, or vendor name (optional) (default to undefined)
let skipCount: boolean; //Set to `true` to skip counting every match. `count` is then a lower bound, and `next` is null on the last page. (optional) (default to undefined)
let sort: string; //Sort order. Use field name for ascending, -field for descending. Special fields: vendor_name, total_amount, amount_paid, amount_due, payment. Default: -bill_date (optional) (default to '-bill_date')
let startDate: string; //Filter bills with bill_date on or after this date (YYYY-MM-DD) (optional) (default to undefined)
let status: '1_30' | '31_60' | '61_90' | '91_120' | 'current' | 'needs_approval' | 'open' | 'over_120' | 'paid' | 'partially_paid' | 'past_due' | 'payment_not_found' | 'payment_pending' | 'unpaid' | 'voided'; //Filter by payment or approval status (optional) (default to undefined)
let vendor: number; //Filter by vendor ID. Can be specified multiple times for multiple vendors (optional) (default to undefined)

const { status, data } = await apiInstance.coaApiV1BillList(
    currency,
    download,
    endDate,
    entity,
    includeDeleted,
    lastModifiedAtGte,
    lastModifiedAtLte,
    limit,
    offset,
    purchaseOrder,
    q,
    skipCount,
    sort,
    startDate,
    status,
    vendor
);
```

### Parameters

|Name | Type | Description  | Notes|
|------------- | ------------- | ------------- | -------------|
| **currency** | [**string**] | Filter by currency code (e.g., USD, EUR) | (optional) defaults to undefined|
| **download** | [**boolean**] | If true, triggers async download workflow and sends bills via email | (optional) defaults to false|
| **endDate** | [**string**] | Filter bills with bill_date on or before this date (YYYY-MM-DD) | (optional) defaults to undefined|
| **entity** | [**number**] | Filter by entity ID. Can be specified multiple times for multiple entities | (optional) defaults to undefined|
| **includeDeleted** | [**boolean**] | When set to \&#39;true\&#39;, returns ONLY deleted records instead of active records. Deleted records contain minimal data: \&#39;id\&#39;, \&#39;is_deleted&#x3D;true\&#39;, \&#39;deleted_at\&#39; timestamp, and \&#39;last_modified_at\&#39; (the last edit before the delete, so track deletes by \&#39;deleted_at\&#39;). When \&#39;false\&#39; or omitted, returns ONLY active records. This provides clean separation between active and deleted data. | (optional) defaults to false|
| **lastModifiedAtGte** | [**string**] | Filter for records modified on or after this timestamp. Format: ISO 8601 (e.g., \&#39;2024-01-01T00:00:00Z\&#39; or \&#39;2024-01-01\&#39;). Works with both active records and deleted records (filters by deletion time for deleted records). | (optional) defaults to undefined|
| **lastModifiedAtLte** | [**string**] | Filter for records modified on or before this timestamp. Format: ISO 8601 (e.g., \&#39;2024-12-31T23:59:59Z\&#39; or \&#39;2024-12-31\&#39;). Works with both active records and deleted records (filters by deletion time for deleted records). | (optional) defaults to undefined|
| **limit** | [**number**] | Number of results to return per page (default: 50, max: 1000) | (optional) defaults to 50|
| **offset** | [**number**] | The initial index from which to return the results | (optional) defaults to 0|
| **purchaseOrder** | [**number**] | Filter by the ID of the purchase order the bill takes from | (optional) defaults to undefined|
| **q** | [**string**] | Search query - searches by mailing address, bill number, message on bill, or vendor name | (optional) defaults to undefined|
| **skipCount** | [**boolean**] | Set to &#x60;true&#x60; to skip counting every match. &#x60;count&#x60; is then a lower bound, and &#x60;next&#x60; is null on the last page. | (optional) defaults to undefined|
| **sort** | [**string**] | Sort order. Use field name for ascending, -field for descending. Special fields: vendor_name, total_amount, amount_paid, amount_due, payment. Default: -bill_date | (optional) defaults to '-bill_date'|
| **startDate** | [**string**] | Filter bills with bill_date on or after this date (YYYY-MM-DD) | (optional) defaults to undefined|
| **status** | [**&#39;1_30&#39; | &#39;31_60&#39; | &#39;61_90&#39; | &#39;91_120&#39; | &#39;current&#39; | &#39;needs_approval&#39; | &#39;open&#39; | &#39;over_120&#39; | &#39;paid&#39; | &#39;partially_paid&#39; | &#39;past_due&#39; | &#39;payment_not_found&#39; | &#39;payment_pending&#39; | &#39;unpaid&#39; | &#39;voided&#39;**]**Array<&#39;1_30&#39; &#124; &#39;31_60&#39; &#124; &#39;61_90&#39; &#124; &#39;91_120&#39; &#124; &#39;current&#39; &#124; &#39;needs_approval&#39; &#124; &#39;open&#39; &#124; &#39;over_120&#39; &#124; &#39;paid&#39; &#124; &#39;partially_paid&#39; &#124; &#39;past_due&#39; &#124; &#39;payment_not_found&#39; &#124; &#39;payment_pending&#39; &#124; &#39;unpaid&#39; &#124; &#39;voided&#39;>** | Filter by payment or approval status | (optional) defaults to undefined|
| **vendor** | [**number**] | Filter by vendor ID. Can be specified multiple times for multiple vendors | (optional) defaults to undefined|


### Return type

**PaginatedAccountingBillList**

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

# **coaApiV1BillPartialUpdate**
> AccountingBill coaApiV1BillPartialUpdate()

         Performs a partial update of an existing accounting bill using PATCH semantics.          This endpoint allows selective modification of bill fields without requiring         a complete bill replacement. You can update specific aspects of the bill while         leaving other fields unchanged.          **Updatable Fields:**         - Bill metadata (number, dates, descriptions, vendor, entity)         - Line items (amounts, accounts, descriptions, departments)         - Payment terms and due dates         - Tax calculations and allocations         - Custom fields and tags         - Currency and exchange rates         

### Example

```typescript
import {
    AccountsPayableApi,
    Configuration,
    PatchedAccountingBillRequest
} from 'campfire-typescript-sdk';

const configuration = new Configuration();
const apiInstance = new AccountsPayableApi(configuration);

let id: number; // (default to undefined)
let patchedAccountingBillRequest: PatchedAccountingBillRequest; // (optional)

const { status, data } = await apiInstance.coaApiV1BillPartialUpdate(
    id,
    patchedAccountingBillRequest
);
```

### Parameters

|Name | Type | Description  | Notes|
|------------- | ------------- | ------------- | -------------|
| **patchedAccountingBillRequest** | **PatchedAccountingBillRequest**|  | |
| **id** | [**number**] |  | defaults to undefined|


### Return type

**AccountingBill**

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

# **coaApiV1BillPayCreate**
> AccountingBill coaApiV1BillPayCreate()

Mark a bill as paid, allowing partial payments.          This endpoint supports multiple payment methods:         - Apply existing transactions as payments         - Apply debit memos to reduce the bill balance         - Create manual payments without a transaction          The request body should contain at least one of:         - transactions: List of transaction payments to apply         - debit_memos: List of debit memos to apply         - empty_transactions: List of manual payments without transactions

### Example

```typescript
import {
    AccountsPayableApi,
    Configuration,
    MarkPaidRequest
} from 'campfire-typescript-sdk';

const configuration = new Configuration();
const apiInstance = new AccountsPayableApi(configuration);

let billId: number; //ID of the bill to mark as paid (default to undefined)
let markPaidRequest: MarkPaidRequest; // (optional)

const { status, data } = await apiInstance.coaApiV1BillPayCreate(
    billId,
    markPaidRequest
);
```

### Parameters

|Name | Type | Description  | Notes|
|------------- | ------------- | ------------- | -------------|
| **markPaidRequest** | **MarkPaidRequest**|  | |
| **billId** | [**number**] | ID of the bill to mark as paid | defaults to undefined|


### Return type

**AccountingBill**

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

# **coaApiV1BillPaymentVoidCreate**
> AccountingBillPayment coaApiV1BillPaymentVoidCreate()

Void an existing bill payment.          This creates a reversing journal entry to void the payment and updates the bill status.          Optionally accepts a void_date in the request body to specify when the payment should be voided.         If not provided, defaults to today\'s date.

### Example

```typescript
import {
    AccountsPayableApi,
    Configuration,
    VoidPaymentRequest
} from 'campfire-typescript-sdk';

const configuration = new Configuration();
const apiInstance = new AccountsPayableApi(configuration);

let billId: number; //ID of the bill (default to undefined)
let paymentId: number; //ID of the payment to void (default to undefined)
let voidPaymentRequest: VoidPaymentRequest; // (optional)

const { status, data } = await apiInstance.coaApiV1BillPaymentVoidCreate(
    billId,
    paymentId,
    voidPaymentRequest
);
```

### Parameters

|Name | Type | Description  | Notes|
|------------- | ------------- | ------------- | -------------|
| **voidPaymentRequest** | **VoidPaymentRequest**|  | |
| **billId** | [**number**] | ID of the bill | defaults to undefined|
| **paymentId** | [**number**] | ID of the payment to void | defaults to undefined|


### Return type

**AccountingBillPayment**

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

# **coaApiV1BillPaymentVoidDestroy**
> DraftQueue coaApiV1BillPaymentVoidDestroy()

Delete a bill payment.          This removes the payment record and updates the transaction to uncategorized.

### Example

```typescript
import {
    AccountsPayableApi,
    Configuration
} from 'campfire-typescript-sdk';

const configuration = new Configuration();
const apiInstance = new AccountsPayableApi(configuration);

let billId: number; //ID of the bill (default to undefined)
let paymentId: number; //ID of the payment to delete (default to undefined)

const { status, data } = await apiInstance.coaApiV1BillPaymentVoidDestroy(
    billId,
    paymentId
);
```

### Parameters

|Name | Type | Description  | Notes|
|------------- | ------------- | ------------- | -------------|
| **billId** | [**number**] | ID of the bill | defaults to undefined|
| **paymentId** | [**number**] | ID of the payment to delete | defaults to undefined|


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

# **coaApiV1BillPaymentsList**
> PaginatedBillPaymentSyncList coaApiV1BillPaymentsList()

         Retrieve a paginated list of bill payments (payments applied against accounts         payable bills), designed for syncing payment data into external systems.          Results are ordered by (last_modified_at, id) ascending, so pages are stable and         a sync can resume from where it left off.          **Full sync (cursor pagination):**         - Pass an empty cursor parameter (cursor=) on the first request         - Follow the \'next\' URL from each response until it is null          **Incremental sync (time-based):**         - Store the highest last_modified_at value you have processed         - On the next run, pass it as last_modified_at__gte to fetch only new and updated payments          **Voids:**         - Voided payments are included by default with voided_date set, so integrators can           detect payments that were reversed after a previous sync         - Filter with voided=true or voided=false to fetch only one kind         

### Example

```typescript
import {
    AccountsPayableApi,
    Configuration
} from 'campfire-typescript-sdk';

const configuration = new Configuration();
const apiInstance = new AccountsPayableApi(configuration);

let cursor: string; //Opts into cursor pagination. Pass an empty value (cursor=) on the first request, then follow the \'next\' URL from each response until it is null. The cursor value is opaque - do not parse or construct it. Cursor pagination is recommended for full syncs as it avoids the performance penalty of deep offsets on large result sets. (optional) (default to undefined)
let lastModifiedAtGte: string; //Filter for payments modified on or after this timestamp. Format: ISO 8601 (e.g., \'2024-01-01T00:00:00Z\' or \'2024-01-01\'). Use this for incremental syncs: store the highest last_modified_at you have processed and pass it on the next sync run. (optional) (default to undefined)
let lastModifiedAtLte: string; //Filter for payments modified on or before this timestamp. Format: ISO 8601 (e.g., \'2024-12-31T23:59:59Z\' or \'2024-12-31\'). Date-only values are inclusive of the entire day. (optional) (default to undefined)
let limit: number; //Maximum number of records to return per page. Default 100, maximum 10000. Use with offset to paginate (optional) (default to 100)
let offset: number; //Number of records to skip before collecting the result page. Use with limit to paginate (optional) (default to 0)
let skipCount: boolean; //When \'true\', skips the total COUNT query and returns a lower-bound \'count\' instead. Recommended for large syncs where the exact total is not needed. (optional) (default to false)
let voided: boolean; //Filter by void status. When \'true\', returns only voided payments (voided_date is set). When \'false\', returns only active payments. When omitted, returns both so integrators can detect and propagate voids. (optional) (default to undefined)

const { status, data } = await apiInstance.coaApiV1BillPaymentsList(
    cursor,
    lastModifiedAtGte,
    lastModifiedAtLte,
    limit,
    offset,
    skipCount,
    voided
);
```

### Parameters

|Name | Type | Description  | Notes|
|------------- | ------------- | ------------- | -------------|
| **cursor** | [**string**] | Opts into cursor pagination. Pass an empty value (cursor&#x3D;) on the first request, then follow the \&#39;next\&#39; URL from each response until it is null. The cursor value is opaque - do not parse or construct it. Cursor pagination is recommended for full syncs as it avoids the performance penalty of deep offsets on large result sets. | (optional) defaults to undefined|
| **lastModifiedAtGte** | [**string**] | Filter for payments modified on or after this timestamp. Format: ISO 8601 (e.g., \&#39;2024-01-01T00:00:00Z\&#39; or \&#39;2024-01-01\&#39;). Use this for incremental syncs: store the highest last_modified_at you have processed and pass it on the next sync run. | (optional) defaults to undefined|
| **lastModifiedAtLte** | [**string**] | Filter for payments modified on or before this timestamp. Format: ISO 8601 (e.g., \&#39;2024-12-31T23:59:59Z\&#39; or \&#39;2024-12-31\&#39;). Date-only values are inclusive of the entire day. | (optional) defaults to undefined|
| **limit** | [**number**] | Maximum number of records to return per page. Default 100, maximum 10000. Use with offset to paginate | (optional) defaults to 100|
| **offset** | [**number**] | Number of records to skip before collecting the result page. Use with limit to paginate | (optional) defaults to 0|
| **skipCount** | [**boolean**] | When \&#39;true\&#39;, skips the total COUNT query and returns a lower-bound \&#39;count\&#39; instead. Recommended for large syncs where the exact total is not needed. | (optional) defaults to false|
| **voided** | [**boolean**] | Filter by void status. When \&#39;true\&#39;, returns only voided payments (voided_date is set). When \&#39;false\&#39;, returns only active payments. When omitted, returns both so integrators can detect and propagate voids. | (optional) defaults to undefined|


### Return type

**PaginatedBillPaymentSyncList**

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

# **coaApiV1BillReopenCreate**
> AccountingBill coaApiV1BillReopenCreate()

Reopen a voided bill.          This removes the void date and void journal entry, and sets the bill status back to open.         The voiding journal entry will be deleted to reverse the void operation.

### Example

```typescript
import {
    AccountsPayableApi,
    Configuration
} from 'campfire-typescript-sdk';

const configuration = new Configuration();
const apiInstance = new AccountsPayableApi(configuration);

let billId: number; //ID of the voided bill to reopen (default to undefined)

const { status, data } = await apiInstance.coaApiV1BillReopenCreate(
    billId
);
```

### Parameters

|Name | Type | Description  | Notes|
|------------- | ------------- | ------------- | -------------|
| **billId** | [**number**] | ID of the voided bill to reopen | defaults to undefined|


### Return type

**AccountingBill**

### Authorization

[oauthApp](../README.md#oauthApp), [apiKey](../README.md#apiKey)

### HTTP request headers

 - **Content-Type**: Not defined
 - **Accept**: application/json


### HTTP response details
| Status code | Description | Response headers |
|-------------|-------------|------------------|
|**200** | OK |  -  |
|**202** | Accepted |  -  |

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to Model list]](../README.md#documentation-for-models) [[Back to README]](../README.md)

# **coaApiV1BillRetrieve**
> AccountingBill coaApiV1BillRetrieve()

         Retrieve a single accounting bill by ID with complete detail including all line items, payments, and related data.          This endpoint returns comprehensive bill information including:         - Full bill details with vendor, entity, and customer information         - All line items with account details, departments, tags, and amortization schedules         - Complete payment history with journal entry references         - Calculated fields including total amounts, amounts paid, amounts due, and payment status         - Journal entry references for accounting integration         - Exchange rate information for multi-currency bills         

### Example

```typescript
import {
    AccountsPayableApi,
    Configuration
} from 'campfire-typescript-sdk';

const configuration = new Configuration();
const apiInstance = new AccountsPayableApi(configuration);

let id: number; // (default to undefined)

const { status, data } = await apiInstance.coaApiV1BillRetrieve(
    id
);
```

### Parameters

|Name | Type | Description  | Notes|
|------------- | ------------- | ------------- | -------------|
| **id** | [**number**] |  | defaults to undefined|


### Return type

**AccountingBill**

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

# **coaApiV1BillStatsRetrieve**
> { [key: string]: any; } coaApiV1BillStatsRetrieve()

Customer-scoped counts and outstanding amounts for the Bills page Needs Approval / Awaiting Payment / Overdue stat cards.

### Example

```typescript
import {
    AccountsPayableApi,
    Configuration
} from 'campfire-typescript-sdk';

const configuration = new Configuration();
const apiInstance = new AccountsPayableApi(configuration);

const { status, data } = await apiInstance.coaApiV1BillStatsRetrieve();
```

### Parameters
This endpoint does not have any parameters.


### Return type

**{ [key: string]: any; }**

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

# **coaApiV1BillSyncToRampCreate**
> SyncBillToRampResponse coaApiV1BillSyncToRampCreate()

Sync a bill without a source to Ramp using the enabled Ramp connection

### Example

```typescript
import {
    AccountsPayableApi,
    Configuration
} from 'campfire-typescript-sdk';

const configuration = new Configuration();
const apiInstance = new AccountsPayableApi(configuration);

let billId: number; // (default to undefined)

const { status, data } = await apiInstance.coaApiV1BillSyncToRampCreate(
    billId
);
```

### Parameters

|Name | Type | Description  | Notes|
|------------- | ------------- | ------------- | -------------|
| **billId** | [**number**] |  | defaults to undefined|


### Return type

**SyncBillToRampResponse**

### Authorization

[apiKey](../README.md#apiKey)

### HTTP request headers

 - **Content-Type**: Not defined
 - **Accept**: application/json


### HTTP response details
| Status code | Description | Response headers |
|-------------|-------------|------------------|
|**200** | OK |  -  |
|**400** | No response body |  -  |
|**404** | No response body |  -  |

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to Model list]](../README.md#documentation-for-models) [[Back to README]](../README.md)

# **coaApiV1BillUpdate**
> AccountingBill coaApiV1BillUpdate(accountingBillRequest)

         Update an existing accounting bill with complete replacement of all data including line items and metadata.          This endpoint performs a full update (PUT) of an accounting bill with:         - Complete replacement of all bill data including vendor, entity, dates, and terms         - Full replacement of all line items with new account assignments, amounts, and descriptions         - Automatic recalculation of journal entries and accounting transactions         - Preservation of payment history while updating balances and amounts due         - Validation of all referenced accounts, vendors, entities, and departments         - Automatic exchange rate updates for multi-currency bills         - Custom field updates and attachment management         

### Example

```typescript
import {
    AccountsPayableApi,
    Configuration,
    AccountingBillRequest
} from 'campfire-typescript-sdk';

const configuration = new Configuration();
const apiInstance = new AccountsPayableApi(configuration);

let id: number; // (default to undefined)
let accountingBillRequest: AccountingBillRequest; //

const { status, data } = await apiInstance.coaApiV1BillUpdate(
    id,
    accountingBillRequest
);
```

### Parameters

|Name | Type | Description  | Notes|
|------------- | ------------- | ------------- | -------------|
| **accountingBillRequest** | **AccountingBillRequest**|  | |
| **id** | [**number**] |  | defaults to undefined|


### Return type

**AccountingBill**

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

# **coaApiV1BillVoidCreate**
> AccountingBill coaApiV1BillVoidCreate(voidBillRequestRequest)

Void an existing bill.          This creates a reversing journal entry to void the bill by reversing all debit and credit amounts.         The bill status will be updated to reflect the void.

### Example

```typescript
import {
    AccountsPayableApi,
    Configuration,
    VoidBillRequestRequest
} from 'campfire-typescript-sdk';

const configuration = new Configuration();
const apiInstance = new AccountsPayableApi(configuration);

let billId: number; //ID of the bill to void (default to undefined)
let voidBillRequestRequest: VoidBillRequestRequest; //

const { status, data } = await apiInstance.coaApiV1BillVoidCreate(
    billId,
    voidBillRequestRequest
);
```

### Parameters

|Name | Type | Description  | Notes|
|------------- | ------------- | ------------- | -------------|
| **voidBillRequestRequest** | **VoidBillRequestRequest**|  | |
| **billId** | [**number**] | ID of the bill to void | defaults to undefined|


### Return type

**AccountingBill**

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

# **coaApiV1DebitMemoBulkSearchCreate**
> { [key: string]: any; } coaApiV1DebitMemoBulkSearchCreate(bulkDebitMemoSearchRequest)

Search for thousands of debit memos by exact debit memo number match in a single request. Optimized for performance.

### Example

```typescript
import {
    AccountsPayableApi,
    Configuration,
    BulkDebitMemoSearchRequest
} from 'campfire-typescript-sdk';

const configuration = new Configuration();
const apiInstance = new AccountsPayableApi(configuration);

let bulkDebitMemoSearchRequest: BulkDebitMemoSearchRequest; //

const { status, data } = await apiInstance.coaApiV1DebitMemoBulkSearchCreate(
    bulkDebitMemoSearchRequest
);
```

### Parameters

|Name | Type | Description  | Notes|
|------------- | ------------- | ------------- | -------------|
| **bulkDebitMemoSearchRequest** | **BulkDebitMemoSearchRequest**|  | |


### Return type

**{ [key: string]: any; }**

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

# **coaApiV1DebitMemoCreate**
> AccountingDebitMemo coaApiV1DebitMemoCreate(accountingDebitMemoRequest)

         Creates a new accounting debit memo with line items and automatic journal entry generation.          Debit memos are used to record amounts owed to vendors or to adjust vendor account balances.         This endpoint handles multi-currency transactions, departmental allocations, and automatic         double-entry bookkeeping.         

### Example

```typescript
import {
    AccountsPayableApi,
    Configuration,
    AccountingDebitMemoRequest
} from 'campfire-typescript-sdk';

const configuration = new Configuration();
const apiInstance = new AccountsPayableApi(configuration);

let accountingDebitMemoRequest: AccountingDebitMemoRequest; //

const { status, data } = await apiInstance.coaApiV1DebitMemoCreate(
    accountingDebitMemoRequest
);
```

### Parameters

|Name | Type | Description  | Notes|
|------------- | ------------- | ------------- | -------------|
| **accountingDebitMemoRequest** | **AccountingDebitMemoRequest**|  | |


### Return type

**AccountingDebitMemo**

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

# **coaApiV1DebitMemoDeleteCreate**
> coaApiV1DebitMemoDeleteCreate()

Delete the record. The body can carry a reason, which is saved to the audit log.  A customer can require a reason for this delete in its approval settings. When it does, and this record has a journal entry or a voided journal entry, a request with no reason, or a blank one, is refused with a 400. Approving a pending delete (`draft_queue_id`) needs none.

### Example

```typescript
import {
    AccountsPayableApi,
    Configuration,
    DeleteRequestRequest
} from 'campfire-typescript-sdk';

const configuration = new Configuration();
const apiInstance = new AccountsPayableApi(configuration);

let id: number; // (default to undefined)
let deleteRequestRequest: DeleteRequestRequest; // (optional)

const { status, data } = await apiInstance.coaApiV1DebitMemoDeleteCreate(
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

# **coaApiV1DebitMemoDestroy**
> DraftQueue coaApiV1DebitMemoDestroy()

Deprecated: use `POST /coa/api/v1/debit-memo/{id}/delete`, which also takes an optional reason for the audit log.

### Example

```typescript
import {
    AccountsPayableApi,
    Configuration
} from 'campfire-typescript-sdk';

const configuration = new Configuration();
const apiInstance = new AccountsPayableApi(configuration);

let id: number; // (default to undefined)

const { status, data } = await apiInstance.coaApiV1DebitMemoDestroy(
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

# **coaApiV1DebitMemoList**
> PaginatedAccountingDebitMemoList coaApiV1DebitMemoList()

         Retrieves a paginated list of accounting debit memos with filtering and sorting capabilities.          Supports filtering by date ranges, status, vendors, entities, and full-text search.         

### Example

```typescript
import {
    AccountsPayableApi,
    Configuration
} from 'campfire-typescript-sdk';

const configuration = new Configuration();
const apiInstance = new AccountsPayableApi(configuration);

let limit: number; //Number of results to return per page. (optional) (default to undefined)
let offset: number; //The initial index from which to return the results. (optional) (default to undefined)
let purchaseOrder: number; //Filter by the ID of the purchase order the debit memo gives back to (optional) (default to undefined)
let skipCount: boolean; //Set to `true` to skip counting every match. `count` is then a lower bound, and `next` is null on the last page. (optional) (default to undefined)

const { status, data } = await apiInstance.coaApiV1DebitMemoList(
    limit,
    offset,
    purchaseOrder,
    skipCount
);
```

### Parameters

|Name | Type | Description  | Notes|
|------------- | ------------- | ------------- | -------------|
| **limit** | [**number**] | Number of results to return per page. | (optional) defaults to undefined|
| **offset** | [**number**] | The initial index from which to return the results. | (optional) defaults to undefined|
| **purchaseOrder** | [**number**] | Filter by the ID of the purchase order the debit memo gives back to | (optional) defaults to undefined|
| **skipCount** | [**boolean**] | Set to &#x60;true&#x60; to skip counting every match. &#x60;count&#x60; is then a lower bound, and &#x60;next&#x60; is null on the last page. | (optional) defaults to undefined|


### Return type

**PaginatedAccountingDebitMemoList**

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

# **coaApiV1DebitMemoMarkUsedCreate**
> object coaApiV1DebitMemoMarkUsedCreate(markDebitMemoUsedRequest)

Mark a debit memo as used by linking to an existing credit-side transaction.          The transaction\'s credit amount will be recategorized to A/P to clear the debit memo.         The debit memo\'s status will be updated to \"used\" or \"partially_used\" based on         the amount applied vs the total amount.

### Example

```typescript
import {
    AccountsPayableApi,
    Configuration,
    MarkDebitMemoUsedRequest
} from 'campfire-typescript-sdk';

const configuration = new Configuration();
const apiInstance = new AccountsPayableApi(configuration);

let debitMemoId: number; //ID of the debit memo to mark as used (default to undefined)
let markDebitMemoUsedRequest: MarkDebitMemoUsedRequest; //

const { status, data } = await apiInstance.coaApiV1DebitMemoMarkUsedCreate(
    debitMemoId,
    markDebitMemoUsedRequest
);
```

### Parameters

|Name | Type | Description  | Notes|
|------------- | ------------- | ------------- | -------------|
| **markDebitMemoUsedRequest** | **MarkDebitMemoUsedRequest**|  | |
| **debitMemoId** | [**number**] | ID of the debit memo to mark as used | defaults to undefined|


### Return type

**object**

### Authorization

[oauthApp](../README.md#oauthApp), [apiKey](../README.md#apiKey)

### HTTP request headers

 - **Content-Type**: application/json, application/x-www-form-urlencoded, multipart/form-data
 - **Accept**: application/json


### HTTP response details
| Status code | Description | Response headers |
|-------------|-------------|------------------|
|**200** | Debit memo marked as used successfully |  -  |
|**202** | Accepted |  -  |

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to Model list]](../README.md#documentation-for-models) [[Back to README]](../README.md)

# **coaApiV1DebitMemoNextDebitMemoNumberRetrieve**
> NextDebitMemoNumberResponse coaApiV1DebitMemoNextDebitMemoNumberRetrieve()


### Example

```typescript
import {
    AccountsPayableApi,
    Configuration
} from 'campfire-typescript-sdk';

const configuration = new Configuration();
const apiInstance = new AccountsPayableApi(configuration);

const { status, data } = await apiInstance.coaApiV1DebitMemoNextDebitMemoNumberRetrieve();
```

### Parameters
This endpoint does not have any parameters.


### Return type

**NextDebitMemoNumberResponse**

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

# **coaApiV1DebitMemoPartialUpdate**
> AccountingDebitMemo coaApiV1DebitMemoPartialUpdate()

         Performs a partial update of an existing accounting debit memo using PATCH semantics.          This endpoint allows selective modification of debit memo fields without requiring         a complete replacement.         

### Example

```typescript
import {
    AccountsPayableApi,
    Configuration,
    PatchedAccountingDebitMemoRequest
} from 'campfire-typescript-sdk';

const configuration = new Configuration();
const apiInstance = new AccountsPayableApi(configuration);

let id: number; // (default to undefined)
let patchedAccountingDebitMemoRequest: PatchedAccountingDebitMemoRequest; // (optional)

const { status, data } = await apiInstance.coaApiV1DebitMemoPartialUpdate(
    id,
    patchedAccountingDebitMemoRequest
);
```

### Parameters

|Name | Type | Description  | Notes|
|------------- | ------------- | ------------- | -------------|
| **patchedAccountingDebitMemoRequest** | **PatchedAccountingDebitMemoRequest**|  | |
| **id** | [**number**] |  | defaults to undefined|


### Return type

**AccountingDebitMemo**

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

# **coaApiV1DebitMemoPaymentVoidCreate**
> AccountingDebitMemoPayment coaApiV1DebitMemoPaymentVoidCreate()

Void a debit memo \'mark used\' payment by creating a reversing journal entry.          This creates a reversing JE that credits the A/P account and debits Uncategorized,         then marks the payment as voided.

### Example

```typescript
import {
    AccountsPayableApi,
    Configuration,
    VoidPaymentRequest
} from 'campfire-typescript-sdk';

const configuration = new Configuration();
const apiInstance = new AccountsPayableApi(configuration);

let debitMemoId: number; //ID of the debit memo (default to undefined)
let paymentId: number; //ID of the payment to void (default to undefined)
let voidPaymentRequest: VoidPaymentRequest; // (optional)

const { status, data } = await apiInstance.coaApiV1DebitMemoPaymentVoidCreate(
    debitMemoId,
    paymentId,
    voidPaymentRequest
);
```

### Parameters

|Name | Type | Description  | Notes|
|------------- | ------------- | ------------- | -------------|
| **voidPaymentRequest** | **VoidPaymentRequest**|  | |
| **debitMemoId** | [**number**] | ID of the debit memo | defaults to undefined|
| **paymentId** | [**number**] | ID of the payment to void | defaults to undefined|


### Return type

**AccountingDebitMemoPayment**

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

# **coaApiV1DebitMemoPaymentVoidDestroy**
> DraftQueue coaApiV1DebitMemoPaymentVoidDestroy()

Remove a debit memo \'mark used\' payment application.          An application to a bill is removed from both the debit memo and the bill, along with its         journal entry, so the bill reopens. Any other application recategorizes the transaction         back to Uncategorized and deletes the payment record.

### Example

```typescript
import {
    AccountsPayableApi,
    Configuration
} from 'campfire-typescript-sdk';

const configuration = new Configuration();
const apiInstance = new AccountsPayableApi(configuration);

let debitMemoId: number; //ID of the debit memo (default to undefined)
let paymentId: number; //ID of the payment to delete (default to undefined)

const { status, data } = await apiInstance.coaApiV1DebitMemoPaymentVoidDestroy(
    debitMemoId,
    paymentId
);
```

### Parameters

|Name | Type | Description  | Notes|
|------------- | ------------- | ------------- | -------------|
| **debitMemoId** | [**number**] | ID of the debit memo | defaults to undefined|
| **paymentId** | [**number**] | ID of the payment to delete | defaults to undefined|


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

# **coaApiV1DebitMemoReopenCreate**
> AccountingDebitMemo coaApiV1DebitMemoReopenCreate()

Reopen a voided debit memo.          This removes the void date and void journal entry, and sets the debit memo status back to open.         The voiding journal entry will be deleted to reverse the void operation.

### Example

```typescript
import {
    AccountsPayableApi,
    Configuration
} from 'campfire-typescript-sdk';

const configuration = new Configuration();
const apiInstance = new AccountsPayableApi(configuration);

let debitMemoId: number; //ID of the voided debit memo to reopen (default to undefined)

const { status, data } = await apiInstance.coaApiV1DebitMemoReopenCreate(
    debitMemoId
);
```

### Parameters

|Name | Type | Description  | Notes|
|------------- | ------------- | ------------- | -------------|
| **debitMemoId** | [**number**] | ID of the voided debit memo to reopen | defaults to undefined|


### Return type

**AccountingDebitMemo**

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

# **coaApiV1DebitMemoRetrieve**
> AccountingDebitMemo coaApiV1DebitMemoRetrieve()

         Retrieves a single accounting debit memo with complete details including line items,         payments, and accounting relationships.         

### Example

```typescript
import {
    AccountsPayableApi,
    Configuration
} from 'campfire-typescript-sdk';

const configuration = new Configuration();
const apiInstance = new AccountsPayableApi(configuration);

let id: number; // (default to undefined)

const { status, data } = await apiInstance.coaApiV1DebitMemoRetrieve(
    id
);
```

### Parameters

|Name | Type | Description  | Notes|
|------------- | ------------- | ------------- | -------------|
| **id** | [**number**] |  | defaults to undefined|


### Return type

**AccountingDebitMemo**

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

# **coaApiV1DebitMemoUpdate**
> AccountingDebitMemo coaApiV1DebitMemoUpdate(accountingDebitMemoRequest)

         Performs a complete update of an existing accounting debit memo using PUT semantics.          This endpoint allows full replacement of debit memo data including line items         and journal entry recalculation.         

### Example

```typescript
import {
    AccountsPayableApi,
    Configuration,
    AccountingDebitMemoRequest
} from 'campfire-typescript-sdk';

const configuration = new Configuration();
const apiInstance = new AccountsPayableApi(configuration);

let id: number; // (default to undefined)
let accountingDebitMemoRequest: AccountingDebitMemoRequest; //

const { status, data } = await apiInstance.coaApiV1DebitMemoUpdate(
    id,
    accountingDebitMemoRequest
);
```

### Parameters

|Name | Type | Description  | Notes|
|------------- | ------------- | ------------- | -------------|
| **accountingDebitMemoRequest** | **AccountingDebitMemoRequest**|  | |
| **id** | [**number**] |  | defaults to undefined|


### Return type

**AccountingDebitMemo**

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

# **coaApiV1DebitMemoVoidCreate**
> AccountingDebitMemo coaApiV1DebitMemoVoidCreate(voidDebitMemoRequestRequest)

Void an existing debit memo.          This creates a reversing journal entry to void the debit memo by reversing all debit and credit amounts.         The debit memo status will be updated to reflect the void.

### Example

```typescript
import {
    AccountsPayableApi,
    Configuration,
    VoidDebitMemoRequestRequest
} from 'campfire-typescript-sdk';

const configuration = new Configuration();
const apiInstance = new AccountsPayableApi(configuration);

let debitMemoId: number; //ID of the debit memo to void (default to undefined)
let voidDebitMemoRequestRequest: VoidDebitMemoRequestRequest; //

const { status, data } = await apiInstance.coaApiV1DebitMemoVoidCreate(
    debitMemoId,
    voidDebitMemoRequestRequest
);
```

### Parameters

|Name | Type | Description  | Notes|
|------------- | ------------- | ------------- | -------------|
| **voidDebitMemoRequestRequest** | **VoidDebitMemoRequestRequest**|  | |
| **debitMemoId** | [**number**] | ID of the debit memo to void | defaults to undefined|


### Return type

**AccountingDebitMemo**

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

# **createBillDraft**
> BillDraftCreate createBillDraft(billDraftCreateRequest)

GET list (customer-scoped, AG Grid server-side: paginate / sort / filter) + POST UI upload.

### Example

```typescript
import {
    AccountsPayableApi,
    Configuration,
    BillDraftCreateRequest
} from 'campfire-typescript-sdk';

const configuration = new Configuration();
const apiInstance = new AccountsPayableApi(configuration);

let billDraftCreateRequest: BillDraftCreateRequest; //

const { status, data } = await apiInstance.createBillDraft(
    billDraftCreateRequest
);
```

### Parameters

|Name | Type | Description  | Notes|
|------------- | ------------- | ------------- | -------------|
| **billDraftCreateRequest** | **BillDraftCreateRequest**|  | |


### Return type

**BillDraftCreate**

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

# **discardBillDraft**
> BillDraftRead discardBillDraft()

POST /bill-draft/<pk>/discard — terminal state with a required reason.

### Example

```typescript
import {
    AccountsPayableApi,
    Configuration
} from 'campfire-typescript-sdk';

const configuration = new Configuration();
const apiInstance = new AccountsPayableApi(configuration);

let id: number; // (default to undefined)

const { status, data } = await apiInstance.discardBillDraft(
    id
);
```

### Parameters

|Name | Type | Description  | Notes|
|------------- | ------------- | ------------- | -------------|
| **id** | [**number**] |  | defaults to undefined|


### Return type

**BillDraftRead**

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

# **generateBillAmortizationSchedule**
> AmortizationScheduleGenerateResponse generateBillAmortizationSchedule()


### Example

```typescript
import {
    AccountsPayableApi,
    Configuration
} from 'campfire-typescript-sdk';

const configuration = new Configuration();
const apiInstance = new AccountsPayableApi(configuration);

const { status, data } = await apiInstance.generateBillAmortizationSchedule();
```

### Parameters
This endpoint does not have any parameters.


### Return type

**AmortizationScheduleGenerateResponse**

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

# **getBillDraft**
> BillDraftDetail getBillDraft()

GET detail + PATCH update on a single BillDraft.

### Example

```typescript
import {
    AccountsPayableApi,
    Configuration
} from 'campfire-typescript-sdk';

const configuration = new Configuration();
const apiInstance = new AccountsPayableApi(configuration);

let id: number; // (default to undefined)

const { status, data } = await apiInstance.getBillDraft(
    id
);
```

### Parameters

|Name | Type | Description  | Notes|
|------------- | ------------- | ------------- | -------------|
| **id** | [**number**] |  | defaults to undefined|


### Return type

**BillDraftDetail**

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

# **listBillDrafts**
> PaginatedBillDraftReadList listBillDrafts()

GET list (customer-scoped, AG Grid server-side: paginate / sort / filter) + POST UI upload.

### Example

```typescript
import {
    AccountsPayableApi,
    Configuration
} from 'campfire-typescript-sdk';

const configuration = new Configuration();
const apiInstance = new AccountsPayableApi(configuration);

let limit: number; //Number of results to return per page. (optional) (default to undefined)
let offset: number; //The initial index from which to return the results. (optional) (default to undefined)
let skipCount: boolean; //Set to `true` to skip counting every match. `count` is then a lower bound, and `next` is null on the last page. (optional) (default to undefined)

const { status, data } = await apiInstance.listBillDrafts(
    limit,
    offset,
    skipCount
);
```

### Parameters

|Name | Type | Description  | Notes|
|------------- | ------------- | ------------- | -------------|
| **limit** | [**number**] | Number of results to return per page. | (optional) defaults to undefined|
| **offset** | [**number**] | The initial index from which to return the results. | (optional) defaults to undefined|
| **skipCount** | [**boolean**] | Set to &#x60;true&#x60; to skip counting every match. &#x60;count&#x60; is then a lower bound, and &#x60;next&#x60; is null on the last page. | (optional) defaults to undefined|


### Return type

**PaginatedBillDraftReadList**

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

# **partialUpdateBillDraft**
> BillDraftWrite partialUpdateBillDraft()

GET detail + PATCH update on a single BillDraft.

### Example

```typescript
import {
    AccountsPayableApi,
    Configuration,
    PatchedBillDraftWriteRequest
} from 'campfire-typescript-sdk';

const configuration = new Configuration();
const apiInstance = new AccountsPayableApi(configuration);

let id: number; // (default to undefined)
let patchedBillDraftWriteRequest: PatchedBillDraftWriteRequest; // (optional)

const { status, data } = await apiInstance.partialUpdateBillDraft(
    id,
    patchedBillDraftWriteRequest
);
```

### Parameters

|Name | Type | Description  | Notes|
|------------- | ------------- | ------------- | -------------|
| **patchedBillDraftWriteRequest** | **PatchedBillDraftWriteRequest**|  | |
| **id** | [**number**] |  | defaults to undefined|


### Return type

**BillDraftWrite**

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

# **promoteBillDraft**
> BillDraftPromoted promoteBillDraft()

POST /bill-draft/<pk>/promote — routes through the promote service.

### Example

```typescript
import {
    AccountsPayableApi,
    Configuration
} from 'campfire-typescript-sdk';

const configuration = new Configuration();
const apiInstance = new AccountsPayableApi(configuration);

let id: number; // (default to undefined)

const { status, data } = await apiInstance.promoteBillDraft(
    id
);
```

### Parameters

|Name | Type | Description  | Notes|
|------------- | ------------- | ------------- | -------------|
| **id** | [**number**] |  | defaults to undefined|


### Return type

**BillDraftPromoted**

### Authorization

[oauthApp](../README.md#oauthApp), [apiKey](../README.md#apiKey)

### HTTP request headers

 - **Content-Type**: Not defined
 - **Accept**: application/json


### HTTP response details
| Status code | Description | Response headers |
|-------------|-------------|------------------|
|**201** | Created |  -  |
|**202** | Accepted |  -  |

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to Model list]](../README.md#documentation-for-models) [[Back to README]](../README.md)

# **saveBillAmortizationSchedule**
> saveBillAmortizationSchedule()


### Example

```typescript
import {
    AccountsPayableApi,
    Configuration
} from 'campfire-typescript-sdk';

const configuration = new Configuration();
const apiInstance = new AccountsPayableApi(configuration);

const { status, data } = await apiInstance.saveBillAmortizationSchedule();
```

### Parameters
This endpoint does not have any parameters.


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
|**200** | No response body |  -  |

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to Model list]](../README.md#documentation-for-models) [[Back to README]](../README.md)

# **updateBillDraft**
> BillDraftWrite updateBillDraft()

GET detail + PATCH update on a single BillDraft.

### Example

```typescript
import {
    AccountsPayableApi,
    Configuration,
    BillDraftWriteRequest
} from 'campfire-typescript-sdk';

const configuration = new Configuration();
const apiInstance = new AccountsPayableApi(configuration);

let id: number; // (default to undefined)
let billDraftWriteRequest: BillDraftWriteRequest; // (optional)

const { status, data } = await apiInstance.updateBillDraft(
    id,
    billDraftWriteRequest
);
```

### Parameters

|Name | Type | Description  | Notes|
|------------- | ------------- | ------------- | -------------|
| **billDraftWriteRequest** | **BillDraftWriteRequest**|  | |
| **id** | [**number**] |  | defaults to undefined|


### Return type

**BillDraftWrite**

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

